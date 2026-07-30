import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardView from "./components/DashboardView";
import PlantAnalysisView from "./components/PlantAnalysisView";
import YieldAnalyticsView from "./components/YieldAnalyticsView";
import SoilAnalysisView from "./components/SoilAnalysisView";
import IrrigationCalculatorView from "./components/IrrigationCalculatorView";
import WeatherView from "./components/WeatherView";
import BlogView from "./components/BlogView";
import ChatAssistantView from "./components/ChatAssistantView";
import ProfileView from "./components/ProfileView";
import { 
  Bell, 
  HelpCircle, 
  Globe, 
  Sparkles 
} from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [notifCount, setNotifCount] = useState<number>(1);
  const [showNotificationPopup, setShowNotificationPopup] = useState<boolean>(false);

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <DashboardView onNavigate={handleNavigate} />;
      case "plant-analysis":
        return <PlantAnalysisView />;
      case "yield-analytics":
        return <YieldAnalyticsView />;
      case "soil-analysis":
        return <SoilAnalysisView />;
      case "irrigation":
        return <IrrigationCalculatorView />;
      case "weather":
        return <WeatherView />;
      case "blog":
        return <BlogView />;
      case "chat":
        return <ChatAssistantView />;
      case "profile":
        return <ProfileView />;
      default:
        return <DashboardView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Navigation Sidebar */}
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onToggle={handleToggleSidebar}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Main Content Header Bar */}
        <header id="app-header" className="sticky top-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 z-30 px-6 py-4 flex items-center justify-between">
          <div className="pl-12 md:pl-0">
            {/* Display breadcrumbs based on view */}
            <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Platforma • AgriAI</p>
            <h2 className="text-base font-bold text-slate-200 mt-0.5 capitalize">
              {currentView === "dashboard" ? "Əsas Panel (Dashboard)" : currentView.replace("-", " ")}
            </h2>
          </div>

          {/* Quick Header Widgets */}
          <div className="flex items-center gap-3.5 relative">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
              SİSTEM AKTİVDİR • AZ
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                id="header-notif-bell"
                onClick={() => {
                  setShowNotificationPopup(!showNotificationPopup);
                  setNotifCount(0); // Mark read
                }}
                className="p-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-slate-100 border border-slate-800 rounded-xl transition-all focus:outline-none"
                title="Bildirişlər"
              >
                <Bell className="h-4 w-4" />
                {notifCount > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-950 animate-pulse" />
                )}
              </button>

              {/* Notification Popup Modal/Box */}
              {showNotificationPopup && (
                <div 
                  id="notif-popup-box"
                  className="absolute right-0 mt-3 w-80 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl z-50 space-y-3 animate-[fadeIn_0.2s_ease]"
                >
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-slate-200">Aqrar Bildirişlər</span>
                    <button 
                      onClick={() => setShowNotificationPopup(false)}
                      className="text-slate-500 hover:text-slate-300 text-xs"
                    >
                      Bağla
                    </button>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2 bg-red-500/5 border border-red-500/10 rounded-lg space-y-1">
                      <p className="font-bold text-red-400">🚨 Şaxta Xəbərdarlığı!</p>
                      <p className="text-slate-400 leading-relaxed">Bu həftənin Cümə gecəsi dağlıq rayonlarda şaxta riski var. Gilas ağaclarını yoxlayın.</p>
                    </div>
                    <div className="p-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg space-y-1">
                      <p className="font-bold text-emerald-400">✅ Yeni Diaqnostika</p>
                      <p className="text-slate-400 leading-relaxed">Son yarpaq saniyələr ərzində skan edildi. Nəticələri tarixçədə nəzərdən keçirin.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick documentation help */}
            <button
              id="header-help-btn"
              onClick={() => alert("AgriAI-a Xoş gəlmisiniz! Səsli idarəetmə və Süni İntellekt analizləri haqqında məlumat üçün AI Köməkçi bölməsinə müraciət edin.")}
              className="p-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-slate-100 border border-slate-800 rounded-xl transition-all focus:outline-none"
              title="Kömək və Təlimat"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* View Content Port */}
        <main id="app-main-content" className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto overflow-y-auto">
          {renderView()}
        </main>

        {/* Footer info line */}
        <footer className="px-10 py-6 border-t border-slate-900/60 text-center text-xs text-slate-600 font-mono flex flex-col sm:flex-row justify-between gap-4">
          <p>© 2026 AgriAI - Ağıllı Kənd Təsərrüfatı Analiz Platforması. Bütün hüquqlar qorunur.</p>
          <p className="flex items-center justify-center gap-1">
            Made with <Sparkles className="h-3 w-3 text-emerald-400" /> in Azerbaijan
          </p>
        </footer>
      </div>
    </div>
  );
}
