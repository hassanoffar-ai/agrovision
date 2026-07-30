import { 
  Sprout, 
  Compass, 
  Droplets, 
  CloudSun, 
  TrendingUp, 
  MessageSquareText,
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe
} from "lucide-react";
import { motion } from "motion/react";

interface DashboardViewProps {
  onNavigate: (view: string) => void;
}

export default function DashboardView({ onNavigate }: DashboardViewProps) {
  const quickStats = [
    { label: "Ümumi Analiz", value: "10,240+", desc: "Fermerlər tərəfindən", icon: Sprout, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { label: "AI Dəqiqlik", value: "94.8%", desc: "Dermatoloji diaqnoz", icon: ShieldCheck, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { label: "Tanınan Bitki", value: "50+ Növ", desc: "Tərəvəz və meyvələr", icon: Globe, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { label: "AI Dəstəyi", value: "24/7 Aktiv", desc: "Ağıllı aqronom", icon: MessageSquareText, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
  ];

  const features = [
    {
      id: "plant-analysis",
      title: "Bitki Xəstəliyi Analizi",
      desc: "Bitki yarpaqlarının şəklini yükləyərək xəstəlikləri dərhal təyin edin, müalicə və gübrə tövsiyələri alın.",
      icon: Sprout,
      gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/30 text-emerald-400"
    },
    {
      id: "yield-analytics",
      title: "Məhsuldarlıq Proqnozu",
      desc: "Hava şəraiti, keçmiş göstəricilər və sahə səmərəliliyinə əsasən növbəti mövsümün məhsul həcmini proqnozlaşdırın.",
      icon: TrendingUp,
      gradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/30 text-blue-400"
    },
    {
      id: "soil-analysis",
      title: "Ağıllı Torpaq Analizi",
      desc: "pH, rütubət və region məlumatlarına əsasən torpağın sağlamlıq göstəricisini (NPK) hesablayın və münasib bitkiləri öyrənin.",
      icon: Compass,
      gradient: "from-amber-500/10 to-orange-500/10 border-amber-500/30 text-amber-400"
    },
    {
      id: "irrigation",
      title: "Suvarma Kalkulyatoru",
      desc: "Bitki növünə, əkilən sahənin ölçüsünə və torpağa görə həftəlik su ehtiyacını hesablayın və optimal cədvəl çıxarın.",
      icon: Droplets,
      gradient: "from-cyan-500/10 to-blue-500/10 border-cyan-500/30 text-cyan-400"
    },
    {
      id: "weather",
      title: "Kənd Təsərrüfatı Havası",
      desc: "Güclü külək, şaxta və ya yağış xəbərdarlıqları ilə zənginləşdirilmiş, suvarmaya birbaşa təsir göstərən hava proqnozu.",
      icon: CloudSun,
      gradient: "from-yellow-500/10 to-amber-500/10 border-yellow-500/30 text-yellow-400"
    },
    {
      id: "chat",
      title: "AI Köməkçi Söhbəti",
      desc: "Ağıllı aqronom köməkçimizlə sual-cavab edin, gübrələmə və əkin zamanı qarşılaşdığınız çətinlikləri bölüşün.",
      icon: MessageSquareText,
      gradient: "from-purple-500/10 to-pink-500/10 border-purple-500/30 text-purple-400"
    }
  ];

  return (
    <div id="dashboard-view" className="space-y-10">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden p-8 md:p-12">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <Zap className="h-3.5 w-3.5" /> AGRI-AI PLATFORMU YENİLƏNDİ
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-100 tracking-tight leading-tight">
            Ağıllı Kənd Təsərrüfatı, <br className="hidden md:inline"/>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
              Ağıllı Qərarlar
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Süni intellekt əsaslı AgriAI sistemimizlə məhsulunuzun xəstəliklərini dərhal diaqnoz edin, 
            torpaq və su resurslarınızı səmərəli idarə edərək məhsuldarlığı maksimuma çatdırın.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="dashboard-start-analyze"
              onClick={() => onNavigate("plant-analysis")}
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl transition-all shadow-md shadow-emerald-900/20 flex items-center gap-2 group focus:outline-none"
            >
              Yarpağı Analiz Et 
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              id="dashboard-goto-chat"
              onClick={() => onNavigate("chat")}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-xl border border-slate-700 transition-all flex items-center gap-2 focus:outline-none"
            >
              AI Aqronomla Çat
            </button>
          </div>
        </div>
      </div>

      {/* Quick Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx} 
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4 hover:border-slate-700/60 transition-colors"
            >
              <div className={`h-12 w-12 rounded-xl border flex items-center justify-center ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scanning Graphic Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-100">Ağıllı Yarpaq Diaqnozu Simulyasiyası</h2>
            <p className="text-sm text-slate-400">Şəkli yüklədikdən sonra neyron şəbəkəmiz bitkinin hər bir yarpaq damarını analiz edir.</p>
          </div>
          
          <div className="my-6 relative h-48 bg-slate-950 border border-slate-800/80 rounded-xl overflow-hidden flex items-center justify-center">
            {/* Animated scanning lines */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent animate-[pulse_3s_infinite]" />
            <div className="absolute left-0 right-0 h-0.5 bg-emerald-500/40 shadow-[0_0_15px_#10b981] animate-[bounce_6s_infinite]" />
            
            <div className="z-10 flex flex-col items-center gap-3">
              <Sprout className="h-16 w-16 text-emerald-400 animate-pulse" />
              <div className="text-xs font-mono text-emerald-400 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                NEURAL NET SCANNING: ACTIVE
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate("plant-analysis")}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-sm text-slate-200 border border-slate-700 font-medium rounded-xl transition-all flex items-center justify-center gap-2 focus:outline-none"
          >
            Skaneri Sınaqdan Keçir
          </button>
        </div>

        {/* Quick Weather Widget */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
            <div>
              <p className="text-xs text-slate-500 font-mono">BAKI, AZƏRBAYCAN</p>
              <h3 className="text-lg font-bold text-slate-200">Aqrar Hava Durumu</h3>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-mono font-medium">Optimal Suvarma</span>
          </div>

          <div className="py-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-4xl font-extrabold text-slate-100">28°C</p>
              <p className="text-sm text-slate-300">Tamamilə Günəşli • Yarım-Rütubətli</p>
            </div>
            <CloudSun className="h-16 w-16 text-amber-400" />
          </div>

          <div className="space-y-3 bg-slate-950/50 rounded-xl p-4 border border-slate-800/40">
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-emerald-400">Tövsiyə:</strong> Hava quru və günəşlidir. 
              Gilas və pomidor sahələrini axşam saat 19:00-dan sonra suvarmaq tövsiyə edilir.
            </p>
          </div>

          <button
            onClick={() => onNavigate("weather")}
            className="w-full mt-4 py-3 bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/20 text-sm text-emerald-400 font-semibold rounded-xl transition-all focus:outline-none"
          >
            7 Günlük Aqrar Hava Proqnozu
          </button>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-100">Əsas Funksiyalar</h2>
          <p className="text-slate-400 text-sm">Ağıllı həllərimizdən dərhal istifadə etmək üçün müvafiq karta klikləyin.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <button
                key={feat.id}
                id={`dashboard-feature-card-${feat.id}`}
                onClick={() => onNavigate(feat.id)}
                className={`p-6 rounded-2xl bg-slate-900 border text-left flex flex-col justify-between h-64 hover:scale-[1.01] hover:border-slate-700 transition-all group focus:outline-none`}
              >
                <div className="space-y-4">
                  <div className={`h-12 w-12 rounded-xl bg-slate-950 border flex items-center justify-center ${feat.gradient}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {feat.desc}
                    </p>
                  </div>
                </div>
                
                <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-4">
                  Səhifəyə Keçid <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Systematic Steps Section */}
      <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-8 space-y-6">
        <h2 className="text-xl font-bold text-slate-200 text-center">Sistem Necə İşləyir?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">
              1
            </div>
            <h4 className="font-semibold text-slate-200">Şəkli yükləyin və ya çəkin</h4>
            <p className="text-xs text-slate-400">Mobil telefonunuzla yarpağın aydın görüntüsünü çəkin və ya kompüterdən yükləyin.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">
              2
            </div>
            <h4 className="font-semibold text-slate-200">Süni İntellekt analiz edir</h4>
            <p className="text-xs text-slate-400">AI modelimiz yarpaqdakı xəstəlik əlamətlərini və NPK ehtiyacını anlıq diaqnoz edir.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">
              3
            </div>
            <h4 className="font-semibold text-slate-200">Nəticəni və Planı alın</h4>
            <p className="text-xs text-slate-400">Xəstəlik adı, rütubət, gübrələmə və xüsusi suvarma tövsiyələrini dərhal əldə edin.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
