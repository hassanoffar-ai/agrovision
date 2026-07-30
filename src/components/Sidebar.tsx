import { 
  LayoutDashboard, 
  Sprout, 
  TrendingUp, 
  Compass, 
  Droplets, 
  CloudSun, 
  BookOpen, 
  MessageSquareText, 
  User, 
  Menu, 
  X,
  Leaf
} from "lucide-react";

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentView, onNavigate, isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "plant-analysis", label: "Bitki Analizi", icon: Sprout },
    { id: "yield-analytics", label: "Məhsuldarlıq", icon: TrendingUp },
    { id: "soil-analysis", label: "Torpaq Analizi", icon: Compass },
    { id: "irrigation", label: "Suvarma Kalkulyatoru", icon: Droplets },
    { id: "weather", label: "Hava Proqnozu", icon: CloudSun },
    { id: "blog", label: "Aqrar Bloq", icon: BookOpen },
    { id: "chat", label: "AI Köməkçisi", icon: MessageSquareText },
    { id: "profile", label: "Profilim", icon: User },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    if (isOpen) {
      onToggle(); // Close sidebar on mobile after clicking
    }
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          id="mobile-menu-btn"
          onClick={onToggle}
          className="p-3 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 transition-colors focus:outline-none"
          aria-label="Menyunu Aç"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Backdrop for Mobile */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          onClick={onToggle}
          className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-slate-900 border-r border-slate-800 text-slate-100 flex flex-col justify-between z-40 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                AgriAI
              </h1>
              <span className="text-xs text-slate-400 font-mono">SMART AGRO SYSTEM</span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group text-left ${
                  isActive
                    ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-medium shadow-sm"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 border border-transparent"
                }`}
              >
                <Icon
                  className={`h-5 w-5 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Profile Box */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <button
            id="sidebar-profile-box"
            onClick={() => handleItemClick("profile")}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/40 transition-colors text-left"
          >
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-semibold text-sm">
              EE
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">Elvin Əliyev</p>
              <p className="text-xs text-slate-500 font-mono truncate">Baş Fermer • Quba</p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
