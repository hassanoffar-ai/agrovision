import { useState } from "react";
import { 
  Compass, 
  MapPin, 
  Layers, 
  FlaskConical, 
  Droplet, 
  Sparkles, 
  CheckCircle2, 
  Info,
  TrendingUp,
  AlertCircle
} from "lucide-react";

interface RegionSoilProfile {
  name: string;
  defaultSoilType: string;
  defaultPh: number;
  defaultMoisture: number;
  score: number;
  crops: string[];
}

const AZ_REGIONS: RegionSoilProfile[] = [
  { name: "Quba-Xaçmaz", defaultSoilType: "Alüvial-meşə", defaultPh: 6.8, defaultMoisture: 65, score: 88, crops: ["Alma", "Gilas", "Kartof", "Fındıq"] },
  { name: "Gəncə-Qazax", defaultSoilType: "Qəhvəyi-dağ-meşə", defaultPh: 7.2, defaultMoisture: 50, score: 84, crops: ["Üzüm", "Buğda", "Kartof", "Reyhan"] },
  { name: "Lənkəran-Astara", defaultSoilType: "Sarı-podzol", defaultPh: 5.8, defaultMoisture: 85, score: 91, crops: ["Siyahi Çay", "Limon", "Mandalin", "Çəltik"] },
  { name: "Şəki-Zaqatala", defaultSoilType: "Qara torpaq", defaultPh: 6.5, defaultMoisture: 70, score: 89, crops: ["Tütün", "Fındıq", "Qarğıdalı", "Sarımsaq"] },
  { name: "Aran (Mil-Muğan)", defaultSoilType: "Boz-çəmən / Şorlaşmış", defaultPh: 7.9, defaultMoisture: 35, score: 62, crops: ["Pambıq", "Yonca", "Nar", "Arpa"] },
];

export default function SoilAnalysisView() {
  const [selectedRegion, setSelectedRegion] = useState(AZ_REGIONS[0].name);
  const [soilType, setSoilType] = useState("Qara torpaq");
  const [ph, setPh] = useState(6.5);
  const [moisture, setMoisture] = useState(60);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(true); // Default show preloaded first region analytics
  
  // Computed results state
  const [healthScore, setHealthScore] = useState(88);
  const [npk, setNpk] = useState({ n: 72, p: 65, k: 80 });
  const [suitableCrops, setSuitableCrops] = useState<string[]>(["Alma", "Gilas", "Kartof", "Fındıq"]);
  const [fertilizerAdvice, setFertilizerAdvice] = useState("Torpağın pH səviyyəsi yüngül asidli olduğundan kalsium-ammonium-nitrat gübrəsi tövsiyə olunur. Fosfor qəbulunu yaxşılaşdırmaq üçün üzvi kompost tətbiq edin.");
  const [improvementAdvice, setImprovementAdvice] = useState("Torpaq nəmini optimal saxlamaq üçün malçlama üsulundan istifadə edin. Mikro-orqanizmlərin fəaliyyətini artırmaq üçün humik turşu əlavə edilməsi tövsiyə olunur.");

  const handleRegionChange = (regionName: string) => {
    setSelectedRegion(regionName);
    const profile = AZ_REGIONS.find(r => r.name === regionName);
    if (profile) {
      setSoilType(profile.defaultSoilType);
      setPh(profile.defaultPh);
      setMoisture(profile.defaultMoisture);
    }
  };

  const handleRunAnalysis = () => {
    setLoading(true);
    setAnalyzed(false);

    setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);

      // Compute interesting soil score and NPK based on inputs
      let baseScore = 80;
      // pH penalties
      if (ph < 5.5 || ph > 8.0) baseScore -= 15;
      else if (ph >= 6.0 && ph <= 7.2) baseScore += 10;

      // Moisture penalties
      if (moisture < 30 || moisture > 85) baseScore -= 10;
      else if (moisture >= 50 && moisture <= 70) baseScore += 8;

      // Soil type adjustments
      if (soilType.includes("Şorlaşmış")) baseScore -= 20;

      const score = Math.max(10, Math.min(100, baseScore));
      setHealthScore(score);

      // NPK variations
      const n = Math.floor(Math.max(15, score * 0.9 + (ph * 2) - 10));
      const p = Math.floor(Math.max(20, score * 0.8 + (moisture / 4)));
      const k = Math.floor(Math.max(30, score * 0.95 - (ph * 3)));
      setNpk({ n, p, k });

      // Calculate crops
      let crops = ["Buğda", "Arpa", "Yonca"];
      if (ph < 6.0) {
        crops = ["Çay tənəyi", "Gilas", "Kartof", "Meyvə kolları"];
      } else if (ph > 7.5) {
        crops = ["Pambıq", "Nar", "Zeytun", "Arpa"];
      } else {
        crops = ["Pomidor", "Xiyar", "Alma", "Qarğıdalı", "Sarımsaq"];
      }
      setSuitableCrops(crops);

      // Fertilizer & improvement texts
      if (ph < 6.0) {
        setFertilizerAdvice("Asidliyi azaltmaq üçün torpağa əhəng (kalsium karbonat) əlavə edin. Fosfor çatışmazlığı üçün superfosfat tətbiq olunmalıdır.");
        setImprovementAdvice("Torpağın strukturunu yaxşılaşdırmaq üçün heyvan gübrəsi və yaşıl gübrə (siderat) əkilməsi tövsiyə edilir.");
      } else if (ph > 7.5) {
        setFertilizerAdvice("Alkaliliyi tənzimləmək üçün gips və ya elementar kükürd tətbiq edin. Ammonium sulfat kimi asidləşdirici azot gübrələrinə üstünlük verin.");
        setImprovementAdvice("Şorlaşmanın qarşısını almaq üçün sahəni təmiz şirin su ilə yuyun və drenaj kanallarını təmizləyin.");
      } else {
        setFertilizerAdvice("Torpağın NPK balansı yaxşıdır. Hər mövsüm əvvəli kompleks mineral gübrələr (məsələn, 15-15-15) tətbiq etmək kifayətdir.");
        setImprovementAdvice("Torpaq səmərəliliyini bu səviyyədə saxlamaq üçün növbəli əkin (rotasiya) qaydalarına əməl edin.");
      }

    }, 1500);
  };

  return (
    <div id="soil-analysis-view" className="space-y-10">
      {/* View Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Ağıllı Torpaq Analizi</h1>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Torpağınızın pH dərəcəsini, nəmliyini və struktur tipini daxil edərək torpaq sağlamlıq göstəricisini (NPK balansı) 
          və bitki əkilməsi üçün yararlılıq səviyyəsini anında təyin edin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form Parameters */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
              <FlaskConical className="h-5 w-5 text-emerald-400" /> Analiz Parametrləri
            </h3>

            {/* Region select (quick sync) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> Region (Sürətli Tənzimləmə)
              </label>
              <select
                id="soil-region-select"
                value={selectedRegion}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                {AZ_REGIONS.map((r, idx) => (
                  <option key={idx} value={r.name}>{r.name} İqtisadi Rayonu</option>
                ))}
              </select>
            </div>

            {/* Soil type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" /> Torpaq Struktur Tipi
              </label>
              <select
                id="soil-type-select"
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value="Qara torpaq">Qara torpaq (Çernozyom)</option>
                <option value="Gilli">Gilli (Ağır Struktur)</option>
                <option value="Qumlu">Qumlu (Yüngül Struktur)</option>
                <option value="Alüvial-meşə">Alüvial / Meşə torpağı</option>
                <option value="Sarı-podzol">Sarı-podzol (Rütubətli Subtropik)</option>
                <option value="Boz-çəmən / Şorlaşmış">Boz-çəmən / Şorlaşmış (Quru Aran)</option>
              </select>
            </div>

            {/* pH level slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-semibold text-slate-400 flex items-center gap-1">
                  🧪 Torpaq Reaksiyası (pH): <span className="text-emerald-400 font-mono font-bold">{ph}</span>
                </label>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  ph < 6.0 
                    ? "bg-amber-500/10 text-amber-400" 
                    : ph > 7.5 
                    ? "bg-blue-500/10 text-blue-400" 
                    : "bg-emerald-500/10 text-emerald-400"
                }`}>
                  {ph < 6.0 ? "Asidli" : ph > 7.5 ? "Alkali/Qələvi" : "Neytral (Optimal)"}
                </span>
              </div>
              <input
                id="soil-ph-slider"
                type="range"
                min="4.0"
                max="9.0"
                step="0.1"
                value={ph}
                onChange={(e) => setPh(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>4.0 (Çox Asidli)</span>
                <span>7.0 (Neytral)</span>
                <span>9.0 (Çox Alkali)</span>
              </div>
            </div>

            {/* Moisture level slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-semibold text-slate-400 flex items-center gap-1">
                  <Droplet className="h-3.5 w-3.5 text-blue-400" /> Torpaq Nəmliyi: <span className="text-blue-400 font-mono font-bold">{moisture}%</span>
                </label>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  moisture < 30 
                    ? "bg-red-500/10 text-red-400" 
                    : moisture > 80 
                    ? "bg-cyan-500/10 text-cyan-400" 
                    : "bg-emerald-500/10 text-emerald-400"
                }`}>
                  {moisture < 30 ? "Quru" : moisture > 80 ? "Həddindən Nəm" : "Optimal"}
                </span>
              </div>
              <input
                id="soil-moisture-slider"
                type="range"
                min="10"
                max="100"
                step="1"
                value={moisture}
                onChange={(e) => setMoisture(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10% (Quraq)</span>
                <span>60% (Optimal)</span>
                <span>100% (Doymuş)</span>
              </div>
            </div>

            {/* Action button */}
            <button
              id="soil-analyze-btn"
              disabled={loading}
              onClick={handleRunAnalysis}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 focus:outline-none"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Torpaq Laboratoriyası İşləyir...
                </>
              ) : (
                <>
                  <Compass className="h-5 w-5" /> Torpağı Analiz Et
                </>
              )}
            </button>
          </div>

          {/* Map quick interaction panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Region Profil Xəritəsi</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Azərbaycanın kənd təsərrüfatı bölgələrinə klikləyərək torpaq profilini avtomatik tənzimləyin.
            </p>
            <div className="space-y-1.5 pt-1">
              {AZ_REGIONS.map((region) => (
                <button
                  key={region.name}
                  id={`region-btn-${region.name}`}
                  onClick={() => handleRegionChange(region.name)}
                  className={`w-full flex justify-between items-center p-3 rounded-xl border text-left transition-all text-xs font-semibold focus:outline-none ${
                    selectedRegion === region.name
                      ? "bg-emerald-600/15 border-emerald-500/30 text-emerald-400"
                      : "bg-slate-950/40 border-slate-850 text-slate-300 hover:bg-slate-800/40"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {region.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Sağlamlıq: {region.score}/100</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Output Results and gauges */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center h-[580px] space-y-4">
              <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 animate-spin">
                <Compass className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-200">Torpaq Analizi Aparılır...</h3>
                <p className="text-sm text-slate-400 max-w-sm">
                  Regionun iqlim və torpaq tipləri, pH turşuluq balansı və NPK səviyyələri riyazi analiz edilir.
                </p>
              </div>
            </div>
          ) : analyzed ? (
            /* Analysis Results Panel */
            <div className="space-y-6 animate-[fadeIn_0.3s_ease]">
              {/* Circular Gauge and NPK Card */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Circular Soil Health Score Gauge */}
                <div className="md:col-span-5 flex flex-col items-center text-center space-y-3">
                  <span className="text-xs text-slate-500 font-mono font-bold">TORPAQ SAĞLAMLIĞI</span>
                  
                  {/* Gauge Ring */}
                  <div className="relative h-32 w-32 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="52"
                        className="stroke-slate-800 fill-none"
                        strokeWidth="8"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="52"
                        className="stroke-emerald-500 fill-none transition-all duration-1000"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 52}`}
                        strokeDashoffset={`${2 * Math.PI * 52 * (1 - healthScore / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-slate-100">{healthScore}</span>
                      <span className="text-[10px] text-slate-500 font-mono">/ 100 xal</span>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold uppercase">
                    {healthScore >= 80 ? "Çox Məhsuldar" : healthScore >= 60 ? "Orta Səmərəli" : "Zəif / Müdaxilə Lazım"}
                  </span>
                </div>

                {/* NPK parameters bars */}
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs text-slate-500 font-mono font-bold block mb-1">MİN扑ERALLAR (NPK LEVEL)</span>
                  
                  {/* N - Azot */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">N - Azot (Yarpaq İnkişafı)</span>
                      <span className="text-emerald-400 font-mono font-bold">{npk.n}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${npk.n}%` }} />
                    </div>
                  </div>

                  {/* P - Fosfor */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">P - Fosfor (Kök & Çiçək)</span>
                      <span className="text-blue-400 font-mono font-bold">{npk.p}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${npk.p}%` }} />
                    </div>
                  </div>

                  {/* K - Kalium */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">K - Kalium (Xəstəlik Müqaviməti)</span>
                      <span className="text-amber-400 font-mono font-bold">{npk.k}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${npk.k}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Suitable Crops Section */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Əkilməsi Münasib Bitkilər
                </h4>
                <p className="text-xs text-slate-400">Cari torpaq reaksiyası (pH) və strukturunda optimal inkişaf edən əkinlər.</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {suitableCrops.map((crop, idx) => (
                    <span 
                      key={idx} 
                      className="px-3.5 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                    >
                      🌱 {crop}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Soil recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Gübrə tövsiyəsi */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
                    <FlaskConical className="h-4.5 w-4.5 text-emerald-400" /> Kimyəvi & Gübrələmə Planı
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{fertilizerAdvice}</p>
                </div>

                {/* Torpaq yaxşılaşdırma */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
                    <Sparkles className="h-4.5 w-4.5 text-emerald-400" /> Torpaq Strukturu İslahatı
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{improvementAdvice}</p>
                </div>
              </div>

              {/* Agro Info Box */}
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-emerald-400 flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Aqronom Məsləhəti:</strong> Torpağın pH səviyyəsinin kəskin dəyişməsi bitkinin qidalanma qabiliyyətinə mane ola bilər. 
                  Bu səbəbdən hər əkindən ən azı 3 həftə əvvəl torpağın təkrar nəzarəti vacibdir.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center h-[580px] space-y-4">
              <div className="h-16 w-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500">
                <Layers className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-300">Göstəricilər Gözlənilir</h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Sol tərəfdən lazımi pH, nəmlik və torpaq strukturunu seçdikdən sonra analiz düyməsini klikləyin.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
