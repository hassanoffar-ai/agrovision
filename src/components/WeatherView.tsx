import { useState } from "react";
import { 
  CloudSun, 
  Sun, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  Wind, 
  Droplets, 
  Compass,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Clock,
  Info
} from "lucide-react";

export default function WeatherView() {
  const [selectedDay, setSelectedDay] = useState("Bugün");

  const hourlyForecast = [
    { hour: "08:00", temp: "22°C", icon: Sun, rain: "0%" },
    { hour: "11:00", temp: "26°C", icon: Sun, rain: "0%" },
    { hour: "14:00", temp: "28°C", icon: CloudSun, rain: "5%" },
    { hour: "17:00", temp: "27°C", icon: CloudSun, rain: "10%" },
    { hour: "20:00", temp: "24°C", icon: CloudSun, rain: "15%" },
    { hour: "23:00", temp: "21°C", icon: CloudSun, rain: "5%" },
    { hour: "02:00", temp: "19°C", icon: CloudSun, rain: "0%" },
  ];

  const weeklyForecast = [
    { day: "Bugün", label: "B.E.", temp: "28°/19°C", icon: Sun, desc: "Günəşli" },
    { day: "Sabah", label: "Ç.A.", temp: "29°/20°C", icon: Sun, desc: "Günəşli" },
    { day: "Çərşənbə", label: "Ç.", temp: "27°/18°C", icon: CloudSun, desc: "Az buludlu" },
    { day: "Cümə axşamı", label: "C.A.", temp: "25°/17°C", icon: CloudRain, desc: "Yağışlı" },
    { day: "Cümə", label: "C.", temp: "24°/16°C", icon: CloudLightning, desc: "Şimşəkli" },
    { day: "Şənbə", label: "Ş.", temp: "26°/17°C", icon: CloudSun, desc: "Buludlu" },
    { day: "Bazar", label: "B.", temp: "27°/18°C", icon: Sun, desc: "Günəşli" },
  ];

  const alerts = [
    {
      id: "alert-1",
      title: "Şaxta Xəbərdarlığı (Kritik)",
      desc: "Cümə axşamından Cüməyə keçən gecə dağlıq rayonlarda temperaturun 0°C-yə enməsi gözlənilir. Gilas fidanlarını qoruyun.",
      type: "Kritik",
      color: "bg-red-500/10 text-red-400 border-red-500/20"
    },
    {
      id: "alert-2",
      title: "Güclü Yağış (Orta)",
      desc: "Cümə günü günortadan sonra qısamüddətli leysan yağışları və dolu gözlənilir. Drenaj kanallarını təmiz saxlayın.",
      type: "Orta",
      color: "bg-amber-500/10 text-amber-400 border-amber-500/20"
    },
    {
      id: "alert-3",
      title: "Dərmanlama üçün Uyğun Hava (Normal)",
      desc: "Bugün və Sabah küləyin sürəti minimaldır (4-7 km/s). Bitki dərmanlaması aparmaq üçün ideal vaxtdır.",
      type: "Normal",
      color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    },
  ];

  return (
    <div id="weather-view" className="space-y-10">
      {/* View Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Hava Proqnozu</h1>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Kənd təsərrüfatı fəaliyyətlərinə (suvarma, dərmanlama, yığım) birbaşa təsir göstərən meteoroloji göstəricilər, 
          şaxta xəbərdarlıqları və yağıntı proqnozları.
        </p>
      </div>

      {/* Current Weather Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Main Weather Card */}
        <div className="lg:col-span-8 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/60 pb-4">
            <div>
              <p className="text-xs text-slate-500 font-mono">HAZIRKI HAVA DURUMU</p>
              <h3 className="text-xl font-bold text-slate-200 mt-0.5">Bakı / Quba Regionu</h3>
            </div>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-mono font-bold">
              Küləksiz • Səma Aydın
            </span>
          </div>

          <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-6xl font-black text-slate-100 tracking-tight">28°C</p>
              <p className="text-base text-slate-300 font-semibold">Tamamilə Günəşli</p>
              <p className="text-xs text-slate-500">Hiss edilən: 30°C • Son yenilənmə: 10 dəqiqə əvvəl</p>
            </div>
            <Sun className="h-24 w-24 text-amber-400 animate-[spin_20s_linear_infinite]" />
          </div>

          <div className="grid grid-cols-3 gap-4 bg-slate-950/40 rounded-xl p-4 border border-slate-900">
            <div className="flex items-center gap-3">
              <Droplets className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-[10px] text-slate-500 font-mono">RÜTUBƏT</p>
                <p className="text-sm font-bold text-slate-200">42%</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Wind className="h-5 w-5 text-teal-400" />
              <div>
                <p className="text-[10px] text-slate-500 font-mono">KÜLƏK</p>
                <p className="text-sm font-bold text-slate-200">6 km/saat</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-[10px] text-slate-500 font-mono">UV INDEX</p>
                <p className="text-sm font-bold text-slate-200">8 (Yüksək)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Irrigation/Spraying Impact Card */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <Info className="h-4.5 w-4.5 text-emerald-400" /> Suvarmaya və Aqrar Sahəyə Təsiri
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed pt-2">
              Hazırkı yüksək temperatur və aşağı rütubət bitkilərin evapotranspirasiya (su buxarlanması) dərəcəsini artırır.
            </p>
          </div>

          <div className="my-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> Suvarma tövsiyəsi: Axşam saat 19:30-dan sonra.
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> Dərmanlama tövsiyəsi: Uyğundur (külək azdır).
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <AlertTriangle className="h-4 w-4 shrink-0" /> Narahatlıq: Cümə günü üçün şaxta riski mövcuddur!
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-mono text-center">AGRAR METEOROLOGİYA MƏRKƏZİ</p>
        </div>
      </div>

      {/* 24-Hour hourly forecast list */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
          <Clock className="h-4.5 w-4.5 text-emerald-400" /> Günlük Saatlıq Proqnoz
        </h3>

        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
          {hourlyForecast.map((hour, idx) => {
            const Icon = hour.icon;
            return (
              <div 
                key={idx} 
                className="min-w-28 bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-2 hover:border-slate-700 transition-colors"
              >
                <span className="text-xs text-slate-500 font-mono">{hour.hour}</span>
                <Icon className="h-6 w-6 text-amber-400" />
                <span className="text-sm font-bold text-slate-200">{hour.temp}</span>
                <span className="text-[10px] text-blue-400 font-mono">Yağış: {hour.rain}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7-Day weather forecast strip */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
          <Calendar className="h-4.5 w-4.5 text-emerald-400" /> 7 Günlük Aqrar Hava Proqnozu
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weeklyForecast.map((day, idx) => {
            const Icon = day.icon;
            const isToday = day.day === "Bugün";
            return (
              <button
                key={idx}
                onClick={() => setSelectedDay(day.day)}
                className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-3 transition-all focus:outline-none ${
                  selectedDay === day.day
                    ? "bg-emerald-600/15 border-emerald-500/40 text-emerald-400"
                    : "bg-slate-950/60 border-slate-850 text-slate-300 hover:bg-slate-800/40"
                }`}
              >
                <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">{day.day}</span>
                <span className="text-xs text-slate-300">{day.label}</span>
                <Icon className={`h-6 w-6 ${isToday ? "text-amber-400" : "text-slate-400"}`} />
                <span className="text-xs font-bold text-slate-100 font-mono">{day.temp}</span>
                <span className="text-[10px] text-slate-400 leading-none">{day.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Agricultural Weather Alerts List */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
          <AlertTriangle className="h-4.5 w-4.5 text-red-400" /> Aktiv Aqrar Təhlükə Xəbərdarlıqları
        </h3>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`p-4 rounded-xl border flex items-start gap-3 text-xs leading-relaxed transition-all ${alert.color}`}
            >
              <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <span>{alert.title}</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] uppercase font-mono bg-slate-950">
                    {alert.type}
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{alert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rain radar mock section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-200">Radar və Yağıntı Xəritəsi</h3>
          <p className="text-xs text-slate-400">Canlı yağıntı buludlarının hərəkət istiqaməti (Quba və ətraf rayonlar).</p>
        </div>

        <div className="relative h-60 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
          
          {/* Radar Scan Circle */}
          <div className="h-44 w-44 rounded-full border border-emerald-500/20 relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-emerald-500/10 animate-ping" />
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-emerald-500/20 transform origin-center animate-[spin_6s_linear_infinite]" />
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          </div>

          <div className="absolute top-4 left-4 p-2 bg-slate-900/90 rounded border border-slate-800 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" /> LIVE SATELLITE FEED
          </div>

          <span className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-500">MƏNBƏ: AZƏRHAVA SATELLITE</span>
        </div>
      </div>
    </div>
  );
}
