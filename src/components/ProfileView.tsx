import { useState, useEffect, FormEvent } from "react";
import { 
  User, 
  Map, 
  Calendar, 
  Award, 
  Plus, 
  Trash2, 
  Save, 
  Settings, 
  ClipboardList, 
  Sprout,
  CheckCircle2,
  MapPin
} from "lucide-react";
import { FarmerField } from "../types";

const SEED_FIELDS: FarmerField[] = [
  { id: "f-1", name: "Alma Bağı - Şimal", cropType: "Alma", area: 2.5, location: "Quba" },
  { id: "f-2", name: "Gilas Sahəsi - 1", cropType: "Gilas", area: 1.2, location: "Quba" },
  { id: "f-3", name: "Pomidor Sahəsi - B", cropType: "Pomidor", area: 0.8, location: "Quba" },
  { id: "f-4", name: "Yeni Sınaq Sahəsi", cropType: "Xiyar", area: 0.5, location: "Gəncə" },
];

export default function ProfileView() {
  const [activeTab, setActiveTab] = useState<'fields' | 'settings'>('fields');
  const [fields, setFields] = useState<FarmerField[]>([]);
  
  // Field Form State
  const [fieldName, setFieldName] = useState("");
  const [fieldCrop, setFieldCrop] = useState("Pomidor");
  const [fieldArea, setFieldArea] = useState(1.0);
  const [fieldLocation, setFieldLocation] = useState("Quba");

  // User Settings State
  const [farmerName, setFarmerName] = useState("Elvin Əliyev");
  const [farmerTitle, setFarmerTitle] = useState("Baş Fermer");
  const [farmerRegion, setFarmerRegion] = useState("Quba");
  const [farmerPhone, setFarmerPhone] = useState("+994 (50) 123-4567");
  const [farmerEmail, setFarmerEmail] = useState("elvin.aliyev@agri.az");

  const [notifMsg, setNotifMsg] = useState<string | null>(null);

  // Load fields and profile settings
  useEffect(() => {
    const savedFields = localStorage.getItem("agriai_farmer_fields");
    if (savedFields) {
      try { setFields(JSON.parse(savedFields)); } catch (e) { setFields(SEED_FIELDS); }
    } else {
      setFields(SEED_FIELDS);
      localStorage.setItem("agriai_farmer_fields", JSON.stringify(SEED_FIELDS));
    }

    const savedProfile = localStorage.getItem("agriai_farmer_profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setFarmerName(parsed.name || "Elvin Əliyev");
        setFarmerTitle(parsed.title || "Baş Fermer");
        setFarmerRegion(parsed.region || "Quba");
        setFarmerPhone(parsed.phone || "+994 (50) 123-4567");
        setFarmerEmail(parsed.email || "elvin.aliyev@agri.az");
      } catch (e) { }
    }
  }, []);

  const saveFields = (updatedFields: FarmerField[]) => {
    setFields(updatedFields);
    localStorage.setItem("agriai_farmer_fields", JSON.stringify(updatedFields));
  };

  const handleAddField = (e: FormEvent) => {
    e.preventDefault();
    if (!fieldName.trim()) return;

    const newField: FarmerField = {
      id: `f-${Date.now()}`,
      name: fieldName,
      cropType: fieldCrop,
      area: fieldArea,
      location: fieldLocation
    };

    const updated = [...fields, newField];
    saveFields(updated);
    
    // Reset Form
    setFieldName("");
    setFieldArea(1.0);
    triggerNotif("Yeni əkin sahəsi uğurla əlavə edildi.");
  };

  const handleDeleteField = (id: string) => {
    const updated = fields.filter(f => f.id !== id);
    saveFields(updated);
    triggerNotif("Əkin sahəsi siyahıdan silindi.");
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const profile = {
      name: farmerName,
      title: farmerTitle,
      region: farmerRegion,
      phone: farmerPhone,
      email: farmerEmail
    };
    localStorage.setItem("agriai_farmer_profile", JSON.stringify(profile));
    triggerNotif("Profil məlumatları uğurla yadda saxlanıldı.");
  };

  const triggerNotif = (msg: string) => {
    setNotifMsg(msg);
    setTimeout(() => setNotifMsg(null), 4000);
  };

  return (
    <div id="profile-view" className="space-y-10">
      {/* Profile summary card */}
      <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
        
        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Avatar circle */}
          <div className="h-20 w-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-extrabold text-3xl">
            EE
          </div>

          <div className="text-center md:text-left space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h2 className="text-2xl font-extrabold text-slate-100">{farmerName}</h2>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold font-mono">
                {farmerTitle}
              </span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-emerald-400" /> {farmerRegion}, Azərbaycan</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-emerald-400" /> Üzvlük: 2 il</span>
            </div>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-3 gap-4 border-t border-slate-800/80 mt-8 pt-6 text-center">
          <div>
            <p className="text-2xl font-bold text-slate-100">{fields.length}</p>
            <p className="text-[10px] text-slate-500 font-mono font-bold uppercase mt-0.5">Aktiv Sahə</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-100">
              {fields.reduce((acc, f) => acc + f.area, 0).toFixed(1)} ha
            </p>
            <p className="text-[10px] text-slate-500 font-mono font-bold uppercase mt-0.5">Cəm Ərazi</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-100">142</p>
            <p className="text-[10px] text-slate-500 font-mono font-bold uppercase mt-0.5">Ümumi Skan</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-800 flex gap-6">
        <button
          id="profile-tab-fields"
          onClick={() => setActiveTab('fields')}
          className={`pb-4 text-sm font-semibold transition-all relative focus:outline-none ${
            activeTab === 'fields' ? "text-emerald-400" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Sahələrim və Əkinlər
          {activeTab === 'fields' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded" />}
        </button>
        <button
          id="profile-tab-settings"
          onClick={() => setActiveTab('settings')}
          className={`pb-4 text-sm font-semibold transition-all relative focus:outline-none ${
            activeTab === 'settings' ? "text-emerald-400" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Hesab Ayarları
          {activeTab === 'settings' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 rounded" />}
        </button>
      </div>

      {/* Save indicator message if any */}
      {notifMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-[fadeIn_0.3s_ease]">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notifMsg}
        </div>
      )}

      {/* Tab Contents */}
      {activeTab === 'fields' ? (
        /* Fields & Add field layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Fields list */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-1">Qeydiyyatdakı Sahələrim</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div 
                  key={field.id} 
                  id={`field-card-${field.id}`}
                  className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between h-44 hover:border-slate-700 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">
                      {field.cropType} Bitkisi
                    </span>
                    <h4 className="font-bold text-slate-200 text-base pt-1 truncate">{field.name}</h4>
                    <p className="text-xs text-slate-500 font-mono flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-600" /> {field.location} Rayonu
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-950/40">
                    <div className="flex items-center gap-1.5 text-xs text-slate-300">
                      <Sprout className="h-4.5 w-4.5 text-emerald-400" /> 
                      <span className="font-bold font-mono">{field.area}</span> hektar
                    </div>
                    <button
                      onClick={() => handleDeleteField(field.id)}
                      className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-colors focus:outline-none"
                      title="Sil"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Field Form */}
          <div className="lg:col-span-5">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2 border-b border-slate-850 pb-3">
                <Plus className="h-4.5 w-4.5 text-emerald-400" /> Yeni Sahə Əlavə Et
              </h3>

              <form onSubmit={handleAddField} className="space-y-4">
                {/* Field name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Sahənin Adı</label>
                  <input
                    id="add-field-name"
                    type="text"
                    required
                    placeholder="Məs: Cənub Albalı Bağı"
                    value={fieldName}
                    onChange={(e) => setFieldName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                {/* Crop select */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400">Əkilən Bitki</label>
                  <select
                    id="add-field-crop"
                    value={fieldCrop}
                    onChange={(e) => setFieldCrop(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                  >
                    <option value="Alma">Alma Ağacları</option>
                    <option value="Gilas">Gilas Ağacları</option>
                    <option value="Pomidor">Pomidor Sahəsi</option>
                    <option value="Xiyar">Xiyar Sahəsi</option>
                    <option value="Kartof">Kartof Sahəsi</option>
                    <option value="Üzüm">Üzüm Tənəkləri</option>
                  </select>
                </div>

                {/* Grid area and location */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Area */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Ərazi (Hektar)</label>
                    <input
                      id="add-field-area"
                      type="number"
                      required
                      min="0.1"
                      max="500"
                      step="0.1"
                      value={fieldArea}
                      onChange={(e) => setFieldArea(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-400">Region</label>
                    <select
                      id="add-field-location"
                      value={fieldLocation}
                      onChange={(e) => setFieldLocation(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="Quba">Quba</option>
                      <option value="Gəncə">Gəncə</option>
                      <option value="Lənkəran">Lənkəran</option>
                      <option value="Şəki">Şəki</option>
                      <option value="Kürdəmir">Kürdəmir</option>
                    </select>
                  </div>
                </div>

                <button
                  id="add-field-submit"
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs shadow transition-all focus:outline-none"
                >
                  Əlavə Et və Yadda Saxla
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        /* Settings Tab Form */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8">
          <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2 border-b border-slate-800 pb-4 mb-6">
            <Settings className="h-4.5 w-4.5 text-emerald-400" /> Profil və Əlaqə Məlumatları
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-5 max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Adınız Soyadınız</label>
                <input
                  id="profile-setting-name"
                  type="text"
                  required
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Fəaliyyət Vəzifəniz</label>
                <input
                  id="profile-setting-title"
                  type="text"
                  required
                  value={farmerTitle}
                  onChange={(e) => setFarmerTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Region */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Fəaliyyət Bölgəsi</label>
                <input
                  id="profile-setting-region"
                  type="text"
                  required
                  value={farmerRegion}
                  onChange={(e) => setFarmerRegion(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Telefon Nömrəniz</label>
                <input
                  id="profile-setting-phone"
                  type="text"
                  required
                  value={farmerPhone}
                  onChange={(e) => setFarmerPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">E-poçt Ünvanı</label>
              <input
                id="profile-setting-email"
                type="email"
                required
                value={farmerEmail}
                onChange={(e) => setFarmerEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <button
              id="profile-setting-submit"
              type="submit"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs shadow-md shadow-emerald-950/20 transition-all flex items-center gap-1.5 focus:outline-none"
            >
              <Save className="h-4 w-4" /> Ayarları Saxla
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
