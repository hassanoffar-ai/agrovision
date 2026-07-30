import { useState, FormEvent } from "react";
import { 
  BookOpen, 
  Search, 
  Mail, 
  User, 
  Clock, 
  ArrowRight, 
  X, 
  Heart, 
  Share2,
  CheckCircle,
  MessageSquare
} from "lucide-react";
import { BlogArticle } from "../types";

const INITIAL_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: "Düzgün Suvarma Texnikası ilə 40% Su Qənaəti",
    excerpt: "Günün hansı saatlarında suvarma aparılmalı və niyə damla suvarma tənəklərin gələcəyini xilas edir? Ətraflı analiz edin.",
    content: `Kənd təsərrüfatında su ehtiyatlarından səmərəli istifadə həm fermerlərin xərclərini azaldır, həm də təbii ekosistemi qoruyur. Son illər aparılan araşdırmalar göstərir ki, ənənəvi suvarma üsulları (şırımlarla suvarma, suyun sahəyə buraxılması) suyun təxminən 50-60%-nin buxarlanmasına və israfına gətirib çıxarır.\n\nDamla suvarma sistemlərinin tətbiqi isə suyu birbaşa bitkinin kök zonasına çatdırır. Bununla da:\n1. Buxarlanma minimal səviyyəyə enir.\n2. Alaq otlarının inkişafının qarşısı alınır, çünki yalnız məhsuldar bitkilərin kökü suvarılır.\n3. Gübrələr maye halında su ilə birlikdə verilə bilir, bu isə gübrənin səmərəliliyini 30% artırır.\n\nSuvarma vaxtı da çox vacibdir. Ən optimal vaxt səhər tezdən (saat 05:00 - 08:00) və ya axşam gün batdıqdan sonradır. Günorta saatlarında suvarma etmək su damcılarının böyüdücü şüşə effekti yaradaraq yarpaqları yandırmasına və sürətli buxarlanmaya səbəb olur.`,
    category: "Suvarma",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80",
    readTime: "5 dəq oxu",
    date: "18.07.2026",
    author: "Dr. Aqil Qasımov (Aqronom)"
  },
  {
    id: "art-2",
    title: "Quba Almasının Payız Gübrələmə Təqvimi",
    excerpt: "Növbəti ilin bol məhsulu üçün alma ağaclarına payızda veriləcək ən əhəmiyyətli minerallar və tətbiq qaydaları.",
    content: `Alma bağlarının inkişafı və növbəti mövsümdə keyfiyyətli tumurcuq verməsi payızda edilən düzgün aqrotexniki qulluqdan asılıdır. Bir çox fermerlər yalnız yaz aylarında gübrə verirlər, lakin payız gübrələməsi ağacların qış şaxtalarına müqavimətini təmin edən əsas amildir.\n\nPayızda alma ağaclarına hansı gübrələr verilməlidir?\n- Kalium və Fosfor: Bu iki element ağacın gövdə və kök sistemini möhkəmləndirir, hüceyrə şirəsinin qatılığını artıraraq dona dözümlülük yaradır.\n- Üzvi Gübrələr (Peyin, Kompost): Torpağın strukturunu yumşaldır, qış boyu torpaq mikroorqanizmlərinin fəaliyyətini saxlayır.\n\nDiqqət! Payızda yüksək azot tərkibli gübrələr vermək qətiyyən olmaz. Azot yeni zoğların inkişafını stimullaşdırır. Bu zoğlar isə qış şaxtalarında donaraq ağacın xəstələnməsinə, hətta qurumasına səbəb olacaq. Gübrələr ağacın tac proyeksiyasına (gövdədən 1-1.5 metr kənara) verilməli və torpaqla qarışdırılmalıdır.`,
    category: "Torpaq",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    readTime: "4 dəq oxu",
    date: "16.07.2026",
    author: "Natiq Əliyev (Torpaqşünas)"
  },
  {
    id: "art-3",
    title: "Süni İntellekt Kənd Təsərrüfatında: Gələcək Sərhədlər",
    excerpt: "Satelit görüntüləri və neyron şəbəkələr bitki xəstəliklərini necə anında təyin edir? Texnoloji inkişafın təhlili.",
    content: `Müasir texnologiyalar kənd təsərrüfatını daha proqnozlaşdırıla bilən və səmərəli sənayeyə çevirir. Süni İntellekt (AI) əsaslı proqram təminatları və dronlar artıq sahələrdə insan gözünün görə bilmədiyi detalları analiz edir.\n\nAI necə kömək edir?\n1. Anlıq Diaqnostika: Mobil tətbiqlər (məsələn, AgriAI) yarpaqdakı ləkələri və rəng dəyişmələrini milyonlarla xəstəlik datası ilə saniyələr ərzində müqayisə edərək dəqiq diaqnoz qoyur.\n2. Məhsuldarlıq Proqnozlaşdırılması: Peyk və hava dataları əsasında sahənin hansı hissəsinin daha az, hansı hissəsinin daha çox məhsul verəcəyini əvvəlcədən görmək mümkündür.\n3. Resursların İdarə Edilməsi: Ağıllı sensorlar torpağın nəm səviyyəsini ölçərək avtomatik suvarma klapanlarını idarə edir. Bu isə həm su, həm də elektrik qənaəti təmin edir.\n\nGələcəkdə robotlaşdırılmış aqro-traktorlar alaq otlarını fərdi şəkildə tanıyıb dərhal məhv edəcək, bununla da pestisid istifadəsi 90% azalacaq.`,
    category: "Texnologiya",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80",
    readTime: "6 dəq oxu",
    date: "12.07.2026",
    author: "Elşən Məmmədov (AI Mütəxəssis)"
  },
  {
    id: "art-4",
    title: "İntensiv Gilas Bağlarında Doğru Budama Metodları",
    excerpt: "Gilas ağaclarının inkişaf dövründə havalandırılması və günəş şüasının budaqlara bərabər paylanması üçün budama sirləri.",
    content: `İntensiv gilas bağçılığında budama işləri meyvənin ölçüsünü, rəngini və şirinliyini təyin edən ən əsas amildir. Budanmayan gilas ağacları sürətlə sıxlaşır, daxili budaqlar günəş görmədiyi üçün quruyur və xəstəliklərə (məsələn, monilioz) yoluxur.\n\nGilas budamasının əsas qaydaları:\n1. 'Lider Gövdə' sistemi: Ağacın mərkəzində bir əsas güclü budaq saxlanılır və digər budaqlar ondan 60-70 dərəcə bucaq altında kənara yönləndirilir.\n2. Havalandırma: Tacın daxilinə doğru böyüyən və ya çarpazlaşan bütün budaqlar kəsilməlidir. Quşların və havanın ağacın içindən sərbəst keçə bilməsi vacibdir.\n3. Sanitar Budama: Quru, qırıq və xəstəliyə yoluxmuş budaqlar dərhal kəsilməli və sahədən kənarlaşdırılıb yandırılmalıdır.\n\nBudama zamanı istifadə olunan alətlər (qayçı, mişar) hər ağacdan sonra mütləq dezinfeksiya edilməlidir ki, göbələk və viruslar sağlam ağaclara yoluxmasın.`,
    category: "Bitkiçilik",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80",
    readTime: "5 dəq oxu",
    date: "09.07.2026",
    author: "Kənan Rzayev (Bağçılıq Eksperti)"
  }
];

export default function BlogView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Hamısı");
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const categories = ["Hamısı", "Bitkiçilik", "Torpaq", "Suvarma", "Texnologiya"];

  const filteredArticles = INITIAL_ARTICLES.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Hamısı" || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <div id="blog-view" className="space-y-10 relative">
      {/* View Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Aqrar Bloq</h1>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Kənd təsərrüfatında məhsuldarlığı artırmaq üçün ekspert aqronomlarımızın hazırladığı 
          məqalələr, elmi məlumatlar və texnoloji yenilikləri oxuyun.
        </p>
      </div>

      {/* Toolbar: Search & Category Pills */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          <input
            id="blog-search-input"
            type="text"
            placeholder="Məqalələrdə axtarın..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`blog-cat-pill-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all shrink-0 focus:outline-none ${
                selectedCategory === cat
                  ? "bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-900/10"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-750"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Articles Grid Feed */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((art) => (
              <div
                key={art.id}
                id={`blog-card-${art.id}`}
                onClick={() => setSelectedArticle(art)}
                className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden cursor-pointer hover:border-slate-700 hover:scale-[1.01] transition-all flex flex-col justify-between h-[420px]"
              >
                <div className="relative h-48 w-full">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-mono font-bold uppercase shadow">
                    {art.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
                      <span className="flex items-center gap-1"><User className="h-3 w-3" /> {art.author.split(" ")[0]}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 pt-3 border-t border-slate-950/60 mt-4">
                    <span>Məqaləni Oxu</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-20 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <BookOpen className="h-12 w-12 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-400">Heç bir məqalə tapılmadı</p>
              <p className="text-xs text-slate-500">Axtarış sorğusunu dəyişməyi və ya fərqli kateqoriya seçməyi sınaqdan keçirin.</p>
            </div>
          )}
        </div>

        {/* Right Side: Newsletters & Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Newsletter subscription widget */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="h-11 w-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Mail className="h-5.5 w-5.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-200">Aqrar Yeniliklərə Abunə Ol</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hər həftə yeni bitki müalicə planları, suvarma tövsiyələri və bazarda ən son texnoloji xəbərlər birbaşa e-poçtunuza gəlsin.
              </p>
            </div>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-semibold flex items-center gap-1.5 animate-[fadeIn_0.3s_ease]">
                <CheckCircle className="h-4 w-4 shrink-0" /> Təbrik edirik! Uğurla abunə oldunuz.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5 pt-2">
                <input
                  id="newsletter-email-input"
                  type="email"
                  required
                  placeholder="E-poçt ünvanınızı yazın"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs shadow transition-all focus:outline-none"
                >
                  Abunəliyi Təsdiqlə
                </button>
              </form>
            )}
          </div>

          {/* Quick contact widget */}
          <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-200">Suallarınız var?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bitkinizdə qeyri-adi simptomlar görürsünüz, yoxsa torpaq analizini anlamaqda çətinlik çəkirsiniz? Aqronomumuzla birbaşa əlaqə saxlayın.
            </p>
            <div className="space-y-2.5 font-mono text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-slate-800 border border-slate-700 text-emerald-400">📞</span>
                <span>+994 (50) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-slate-800 border border-slate-700 text-emerald-400">✉️</span>
                <span>support@agriai.az</span>
              </div>
            </div>
            <button
              id="blog-contact-support-btn"
              onClick={() => {
                alert("Bizimlə əlaqə bölməsi tezliklə tam aktiv olacaq. AI Köməkçi vasitəsilə 24/7 sual verə bilərsiniz.");
              }}
              className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 font-semibold rounded-xl text-xs transition-all focus:outline-none"
            >
              Əlaqə Formunu Aç
            </button>
          </div>
        </div>
      </div>

      {/* Article Detail Overlay Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            id="blog-article-modal"
            className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl animate-[fadeIn_0.25s_ease] scrollbar-thin scrollbar-thumb-slate-800"
          >
            {/* Modal Hero Image */}
            <div className="relative h-64 md:h-80 w-full">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                id="close-article-modal"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-slate-950/80 hover:bg-slate-900 text-slate-300 rounded-full border border-slate-800 shadow transition-colors focus:outline-none"
                aria-label="Bağla"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-mono font-bold shadow-lg">
                {selectedArticle.category}
              </span>
            </div>

            {/* Modal Contents */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-emerald-400" /> {selectedArticle.author}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-emerald-400" /> {selectedArticle.readTime}</span>
                  <span>Tarix: {selectedArticle.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight leading-snug">
                  {selectedArticle.title}
                </h2>
              </div>

              {/* Body Text */}
              <div className="text-sm text-slate-300 leading-relaxed space-y-4 whitespace-pre-line border-t border-slate-800/80 pt-6">
                {selectedArticle.content}
              </div>

              {/* Article Footer Toolbar */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-800/80 text-xs">
                <button
                  onClick={() => alert("Məqalə bəyənildi! Təşəkkür edirik.")}
                  className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 hover:text-red-400 hover:border-red-500/20 transition-all flex items-center gap-2 focus:outline-none"
                >
                  <Heart className="h-4 w-4" /> Faydalı Məqalə
                </button>
                <button
                  onClick={() => alert("Keçid kopyalandı! Dostlarınızla paylaşa bilərsiniz.")}
                  className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition-all flex items-center gap-2 focus:outline-none"
                >
                  <Share2 className="h-4 w-4" /> Paylaş
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
