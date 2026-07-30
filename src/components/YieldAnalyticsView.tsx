import { useState } from "react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Legend, 
  Cell, 
  PieChart, 
  Pie 
} from "recharts";
import { 
  TrendingUp, 
  Award, 
  ShieldAlert, 
  Calendar,
  Filter,
  ArrowUpRight,
  Sparkles,
  Zap,
  Info
} from "lucide-react";

export default function YieldAnalyticsView() {
  const [timeframe, setTimeframe] = useState<'30' | '90' | '365'>('90');

  // Sample data for charts
  const forecastData = [
    { name: "Aprel", faktiki: 420, proqnoz: 420, minProqnoz: 400, maxProqnoz: 440 },
    { name: "May", faktiki: 580, proqnoz: 580, minProqnoz: 540, maxProqnoz: 620 },
    { name: "İyun", faktiki: 810, proqnoz: 810, minProqnoz: 780, maxProqnoz: 850 },
    { name: "İyul", faktiki: 940, proqnoz: 950, minProqnoz: 900, maxProqnoz: 1000 },
    { name: "Avqust", proqnoz: 1120, minProqnoz: 1040, maxProqnoz: 1200 },
    { name: "Sentyabr", proqnoz: 1240, minProqnoz: 1150, maxProqnoz: 1330 },
    { name: "Oktyabr", proqnoz: 980, minProqnoz: 890, maxProqnoz: 1070 },
  ];

  const fieldComparisonData = [
    { name: "Alma Bağı (Şimal)", faktiki: 45, keçənİl: 38 },
    { name: "Gilas Sahəsi-1", faktiki: 28, keçənİl: 25 },
    { name: "Pomidor Sahəsi-B", faktiki: 72, keçənİl: 65 },
    { name: "Yeni Test Sahəsi", faktiki: 18, keçənİl: 12 },
  ];

  const cropDistributionData = [
    { name: "Pomidor", value: 45, color: "#10b981" },
    { name: "Alma", value: 30, color: "#3b82f6" },
    { name: "Gilas", value: 15, color: "#f59e0b" },
    { name: "Digər", value: 10, color: "#6366f1" },
  ];

  const recommendations = [
    {
      title: "Növbəli Əkin (Məhsul Rotasiyası) Tətbiq Edin",
      desc: "Pomidor Sahəsi-B-də torpağın yorulmaması və mineral zənginliyinin bərpası üçün növbəti mövsüm paxlalı bitkilər əkilməlidir.",
      impact: "Məhsuldarlıq: +12% • Torpaq Aşınması: -20%"
    },
    {
      title: "Gilas Sahəsində Mikro-Damla Drenajının Quraşdırılması",
      desc: "Drenajın yaxşılaşdırılması kök çürüməsinin qarşısını alacaq və səmərəliliyi artıracaq.",
      impact: "Su qənaəti: 35% • Məhsul itkisi: -8%"
    },
    {
      title: "Potassium (Kalium) tərkibli Payız Qidalanması",
      desc: "Alma ağaclarının şaxtaya dözümlülüyünü və növbəti ilin tumurcuq səmərəliliyini artırmaq üçün Oktyabr ayında kalium gübrəsi verin.",
      impact: "Meyvə ölçüsü: +15% • Şaxta müqaviməti: +30%"
    }
  ];

  return (
    <div id="yield-analytics-view" className="space-y-10">
      {/* View Header */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Məhsuldarlıq Proqnozu və Analizi</h1>
          <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
            Keçmiş mövsüm dataları, hava gedişatı və sahə xüsusiyyətlərinə əsaslanan ağıllı məhsul həcmi simulyasiyası və sahə səmərəliliyi analizləri.
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl">
          <button
            id="yield-filter-30"
            onClick={() => setTimeframe('30')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all focus:outline-none ${
              timeframe === '30' ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Son 30 Gün
          </button>
          <button
            id="yield-filter-90"
            onClick={() => setTimeframe('90')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all focus:outline-none ${
              timeframe === '90' ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Rüblük (Bu mövsüm)
          </button>
          <button
            id="yield-filter-365"
            onClick={() => setTimeframe('365')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all focus:outline-none ${
              timeframe === '365' ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            İllik
          </button>
        </div>
      </div>

      {/* Analytics key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] text-slate-500 font-mono font-bold uppercase">Gözlənilən Ümumi Məhsul</span>
              <h3 className="text-3xl font-extrabold text-slate-100">1,240 ton</h3>
            </div>
            <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-emerald-400 font-bold flex items-center gap-0.5">
              <ArrowUpRight className="h-3 w-3" /> +8.4%
            </span>
            <span className="text-slate-500">keçən ilə nisbətən yüksək</span>
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] text-slate-500 font-mono font-bold uppercase">Sahə Səmərəliliyi</span>
              <h3 className="text-3xl font-extrabold text-slate-100">92.4%</h3>
            </div>
            <div className="h-10 w-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-emerald-400 font-bold flex items-center gap-0.5">
              Optimal
            </span>
            <span className="text-slate-500">maksimum hədəfə çox yaxın</span>
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] text-slate-500 font-mono font-bold uppercase">Faktor Riski</span>
              <h3 className="text-3xl font-extrabold text-slate-100">Düşük</h3>
            </div>
            <div className="h-10 w-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-semibold">Təhlükəsiz zona</span>
            <span className="text-slate-500">• Hava şəraiti stabildir</span>
          </div>
        </div>
      </div>

      {/* Seasonal forecast line chart */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-100">Mövsümi Məhsuldarlıq Proqnozu</h3>
            <p className="text-xs text-slate-400">Növbəti aylarda gözlənilən məhsuldarlıq həcmi (tonla) və dəqiqlik intervalı.</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded bg-emerald-500" />
              <span className="text-slate-300">Faktiki Məhsul</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded bg-emerald-500/30" />
              <span className="text-slate-300">Gözlənilən Həcm</span>
            </div>
          </div>
        </div>

        <div className="h-80 w-full font-mono text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFaktiki" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProqnoz" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px", color: "#f8fafc" }} 
              />
              {/* Confidence Band Area */}
              <Area 
                type="monotone" 
                dataKey="maxProqnoz" 
                stroke="none" 
                fill="#10b981" 
                fillOpacity={0.05} 
                name="Üst Sərhəd"
              />
              <Area 
                type="monotone" 
                dataKey="minProqnoz" 
                stroke="none" 
                fill="#10b981" 
                fillOpacity={0.05} 
                name="Alt Sərhəd"
              />
              <Area 
                type="monotone" 
                dataKey="faktiki" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorFaktiki)" 
                name="Faktiki Məhsul (Ton)"
              />
              <Area 
                type="monotone" 
                dataKey="proqnoz" 
                stroke="#059669" 
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1} 
                fill="url(#colorProqnoz)" 
                name="AI Proqnozlaşdırma (Ton)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Bar chart + Pie chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Field comparison bar chart */}
        <div className="lg:col-span-8 p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-100">Sahə Müqayisəli Analizi</h3>
            <p className="text-xs text-slate-400 font-mono">Hər bir sahənin bu ilki məhsuldarlığı (ton/hektar) keçən illə müqayisədə.</p>
          </div>

          <div className="h-64 w-full font-mono text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fieldComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px", color: "#f8fafc" }} 
                />
                <Legend />
                <Bar dataKey="faktiki" name="Bu Mövsüm" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="keçənİl" name="Keçən Mövsüm" fill="#1e293b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Crop distribution donut chart */}
        <div className="lg:col-span-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-100">Məhsul Paylanması</h3>
            <p className="text-xs text-slate-400">Ümumi istehsalda bitkilərin payı.</p>
          </div>

          <div className="h-44 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cropDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {cropDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px", color: "#f8fafc" }} 
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-lg font-bold text-slate-200">AgriAI</span>
              <span className="text-[10px] text-slate-500 font-mono">DİSTRİBUSİYA</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {cropDistributionData.map((crop, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: crop.color }} />
                <span className="text-slate-300 font-mono truncate">{crop.name} {crop.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Yield Improvement Suggestions */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-slate-100">Süni İntellekt Səmərəlilik Tövsiyələri</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.map((rec, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                  <Zap className="h-3.5 w-3.5" /> REKOMENDASİYA #{idx + 1}
                </div>
                <h4 className="font-bold text-slate-200 text-sm leading-snug">{rec.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{rec.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center gap-1 text-[10px] text-emerald-500 font-mono">
                <Info className="h-3.5 w-3.5" /> {rec.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
