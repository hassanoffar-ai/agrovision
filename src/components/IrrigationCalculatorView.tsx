import { useState } from "react";
import { 
  Droplet, 
  Layers, 
  Sprout, 
  CheckCircle2, 
  Info, 
  Calendar,
  Waves,
  Zap,
  HelpCircle
} from "lucide-react";
import { IrrigationResult } from "../types";

const CROP_WATER_FACTORS: Record<string, number> = {
  "Pomidor": 5.5, // liters per m2 per day factor
  "Gilas": 7.0,
  "Alma": 6.5,
  "Xiyar": 6.0,
  "Kartof": 4.5,
  "Üzüm": 3.8,
};

export default function IrrigationCalculatorView() {
  const [crop, setCrop] = useState("Pomidor");
  const [area, setArea] = useState(1000);
  const [soil, setSoil] = useState("Qara torpaq");
  const [stage, setStage] = useState("Çiçəkləmə dövrü");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IrrigationResult | null>({
    weeklySchedule: [
      { day: "Bazar ertəsi", liters: 4500 },
      { day: "Çərşənbə axşamı", liters: 0 },
      { day: "Çərşənbə", liters: 4800 },
      { day: "Cümə axşamı", liters: 0 },
      { day: "Cümə", liters: 4500 },
      { day: "Şənbə", liters: 0 },
      { day: "Bazar", liters: 5000 },
    ],
    totalLiters: 18800,
    tips: [
      "Suvarmanı səhər saat 06:00 - 08:00 aralığında etmək buxarlanma itkisini 40% azaldır.",
      "Çiçəkləmə dövründə su çatışmazlığı pomidorlarda tumurcuq tökülməsinə səbəb ola bilər.",
      "Damla suvarma borularının təmizliyinə nəzarət edin və tıxanmaları dərhal aradan qaldırın."
    ]
  });

  const handleCalculate = () => {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      
      // Calculate realistic water needs
      const baseFactor = CROP_WATER_FACTORS[crop] || 5.0;
      let soilMultiplier = 1.0;
      if (soil === "Qumlu") soilMultiplier = 1.25; // sandy soil drains quickly, needs more water
      else if (soil === "Gilli") soilMultiplier = 0.85; // clay retains water, needs less frequent

      let stageMultiplier = 1.0;
      if (stage === "Cücərmə/Yeni əkin") stageMultiplier = 0.7;
      else if (stage === "Çiçəkləmə dövrü") stageMultiplier = 1.2;
      else if (stage === "Meyvəvermə dövrü") stageMultiplier = 1.35;
      else if (stage === "Məhsul yığımı ərəfəsi") stageMultiplier = 0.6;

      const dailyAverage = area * baseFactor * soilMultiplier * stageMultiplier;
      const total = Math.round(dailyAverage * 4); // 4 irrigation days in our schedule pattern

      const schedule = [
        { day: "Bazar ertəsi", liters: Math.round(dailyAverage * 0.95) },
        { day: "Çərşənbə axşamı", liters: 0 },
        { day: "Çərşənbə", liters: Math.round(dailyAverage * 1.0) },
        { day: "Cümə axşamı", liters: 0 },
        { day: "Cümə", liters: Math.round(dailyAverage * 0.95) },
        { day: "Şənbə", liters: 0 },
        { day: "Bazar", liters: Math.round(dailyAverage * 1.1) },
      ];

      const tips = [
        `Günün pik günəşli saatlarında (11:00 - 16:00) suvarma aparmaq yarpaqların yanmasına səbəb ola bilər.`,
        `${crop} bitkisinin hazırkı "${stage}" mərhələsi rütubət dəyişikliklərinə xüsusilə həssasdır.`,
        `${soil} tipli torpaqlar üçün damlama sürəti optimal tənzimlənməlidir ki, gölməçələr yaranmasın.`
      ];

      setResult({
        weeklySchedule: schedule,
        totalLiters: total,
        tips
      });
    }, 1200);
  };

  return (
    <div id="irrigation-calculator-view" className="space-y-10">
      {/* View Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Suvarma Kalkulyatoru</h1>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Bitki növünə, əkilən sahənin ölçüsünə, inkişaf mərhələsinə və torpaq strukturuna əsasən 
          həftəlik optimal suvarma cədvəlini və su sərfi büdcəsini hesablayın.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Droplet className="h-5 w-5 text-blue-400" /> Suvarma Parametrləri
            </h3>

            {/* Crop selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                <Sprout className="h-3.5 w-3.5" /> Əkilən Bitki Növü
              </label>
              <select
                id="irrigation-crop-select"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="Pomidor">Pomidor Sahəsi</option>
                <option value="Gilas">Gilas Bağı</option>
                <option value="Alma">Alma Bağı</option>
                <option value="Xiyar">Xiyar Sahəsi</option>
                <option value="Kartof">Kartof Sahəsi</option>
                <option value="Üzüm">Üzüm Tənəkləri</option>
              </select>
            </div>

            {/* Field Area size input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">
                📐 Sahə Ölçüsü (kvadrat metr ilə - m²)
              </label>
              <input
                id="irrigation-area-input"
                type="number"
                min="10"
                max="100000"
                value={area}
                onChange={(e) => setArea(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors font-mono"
              />
            </div>

            {/* Soil Type Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" /> Torpaq Tipi
              </label>
              <select
                id="irrigation-soil-select"
                value={soil}
                onChange={(e) => setSoil(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="Qara torpaq">Qara torpaq (Kafi drenaj)</option>
                <option value="Gilli">Gilli (Su saxlayan)</option>
                <option value="Qumlu">Qumlu (Tez quruyan)</option>
              </select>
            </div>

            {/* Growth stage selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">
                🌱 Bitki İnkişaf Mərhələsi
              </label>
              <select
                id="irrigation-stage-select"
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="Cücərmə/Yeni əkin">Cücərmə / Yeni əkin dövrü</option>
                <option value="Çiçəkləmə dövrü">Çiçəkləmə dövrü</option>
                <option value="Meyvəvermə dövrü">Meyvəvermə / Aktiv böyümə</option>
                <option value="Məhsul yığımı ərəfəsi">Məhsul yığımı ərəfəsi (Minimal su)</option>
              </select>
            </div>

            {/* Calculate Button */}
            <button
              id="irrigation-calc-btn"
              disabled={loading}
              onClick={handleCalculate}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md shadow-blue-950/20 transition-all flex items-center justify-center gap-2 focus:outline-none"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Optimal Cədvəl Hesablanır...
                </>
              ) : (
                <>
                  <Waves className="h-5 w-5" /> Su Ehtiyacını Hesabla
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output results Panel */}
        <div className="lg:col-span-7">
          {loading ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center h-[520px] space-y-4">
              <div className="h-16 w-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 animate-spin">
                <Droplet className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-200">Suvarma Cədvəli Çıxarılır...</h3>
                <p className="text-sm text-slate-400 max-w-sm">
                  Seçilmiş bitkinin transpiration (buxarlanma) faktoru və torpaq nəmlik saxlama səviyyəsi həftəlik günlərə bölünür.
                </p>
              </div>
            </div>
          ) : result ? (
            /* Results Presentation */
            <div className="space-y-6 animate-[fadeIn_0.3s_ease]">
              {/* Total volume card */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500 font-mono font-bold uppercase">HƏFTƏLİK CƏM SU EHTİYACI</span>
                  <h3 className="text-3xl font-extrabold text-blue-400 font-mono">
                    {result.totalLiters.toLocaleString("az-AZ")} Litr
                  </h3>
                  <p className="text-xs text-slate-400">
                    Seçilmiş {area} m² sahə üçün tövsiyə edilən həftəlik cəm suvarma həcmi.
                  </p>
                </div>
                <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl text-xs font-bold font-mono">
                  {(result.totalLiters / 1000).toFixed(1)} m³ Su Sərfi
                </div>
              </div>

              {/* Weekly calendar schedule list */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-blue-400" /> Həftəlik Suvarma Paylanması
                </h4>

                <div className="space-y-2.5">
                  {result.weeklySchedule.map((sched, idx) => (
                    <div 
                      key={idx} 
                      className={`p-3.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                        sched.liters > 0 
                          ? "bg-slate-950/60 border-blue-900/30 text-slate-100" 
                          : "bg-slate-950/25 border-slate-850 text-slate-500"
                      }`}
                    >
                      <span className="font-semibold">{sched.day}</span>
                      
                      {sched.liters > 0 ? (
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-blue-400">
                            {sched.liters.toLocaleString("az-AZ")} Litr
                          </span>
                          <span className="p-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400">
                            <Droplet className="h-3.5 w-3.5 fill-blue-400" />
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono text-[10px] text-slate-500 tracking-wider">SUVARMA YOXDUR</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Irrigation tips */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Zap className="h-4.5 w-4.5 text-blue-400" /> Ağıllı Suvarma Məsləhətləri
                </h4>
                <div className="space-y-3">
                  {result.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                      <span className="h-5 w-5 rounded-lg bg-slate-950 flex items-center justify-center text-blue-400 font-mono font-bold text-[10px] shrink-0">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center h-[520px] space-y-4">
              <div className="h-16 w-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500">
                <Waves className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-300">Göstəricilər Gözlənilir</h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Sol tərəfdən lazımi suvarma parametrlərini seçdikdən sonra "Su Ehtiyacını Hesabla" düyməsini klikləyin.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
