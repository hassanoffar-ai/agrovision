import { useState, useRef, useEffect, ChangeEvent, MouseEvent } from "react";
import { 
  MessageSquareText, 
  Send, 
  Paperclip, 
  Camera, 
  Mic, 
  Sparkles,
  RefreshCw,
  Plus,
  HelpCircle,
  TrendingUp,
  Droplet
} from "lucide-react";
import { ChatMessage, ChatSession } from "../types";

const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: "sess-1",
    title: "Gilas Xəstəliyi Haqqında",
    messages: [
      { id: "msg-1", sender: "user", text: "Gilas ağaclarında yarpaqlar saralır və tökülür. Nə edə bilərəm?", timestamp: "18.07.2026, 14:10" },
      { id: "msg-2", sender: "assistant", text: "Gilas ağaclarında yarpaq saralması və vaxtından əvvəl tökülməsi əsasən Kokkomikoz (Coccomyces hiemalis) göbələk xəstəliyindən və ya azot çatışmazlığından qaynaqlanır.\n\nƏgər yarpaqların üzərində xırda qırmızı-qəhvəyi ləkələr varsa, bu Kokkomikozdur. Müalicə üçün mis tərkibli preparatlar və ya funqisidlərlə çiləmə edin. Əgər ləkə yoxdursa və bərabər saralma varsa, torpağın azot ehtiyacını ammonium-nitrat gübrəsi ilə qarşılayın.", timestamp: "18.07.2026, 14:11" },
    ]
  },
  {
    id: "sess-2",
    title: "Pomidor Suvarma Cədvəli",
    messages: [
      { id: "msg-3", sender: "user", text: "Pomidorları hər gün suvarmaq doğrudurmu?", timestamp: "17.07.2026, 09:30" },
      { id: "msg-4", sender: "assistant", text: "Xeyr, pomidorları hər gün az-az suvarmaq tövsiyə edilmir. Bu, köklərin səthdə qalmasına və göbələk xəstəliklərinin (məsələn, kök çürüməsi) yaranmasına səbəb olur.\n\nƏn yaxşısı həftədə 2-3 dəfə, lakin dərindən suvarmaqdır (damlama sistemi ilə). Torpağın üst 3-4 sm-lik qatının quruduğundan əmin olduqdan sonra bol suvarma edin.", timestamp: "17.07.2026, 09:32" },
    ]
  }
];

const PROMPT_PILLS = [
  { text: "Gübrə tövsiyəsi istəyirəm", icon: Sparkles },
  { text: "Suvarma cədvəli tərtib et", icon: Droplet },
  { text: "Bitki xəstəlik simptomları", icon: HelpCircle },
  { text: "Məhsuldarlığı necə artırım?", icon: TrendingUp }
];

export default function ChatAssistantView() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("sess-1");
  const [inputValue, setInputValue] = useState("");
  const [sending, setSending] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize sessions
  useEffect(() => {
    const saved = localStorage.getItem("agriai_chat_sessions");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSessions(parsed);
        if (parsed.length > 0) {
          setCurrentSessionId(parsed[0].id);
        }
      } catch (e) {
        setSessions(INITIAL_SESSIONS);
        setCurrentSessionId("sess-1");
      }
    } else {
      setSessions(INITIAL_SESSIONS);
      setCurrentSessionId("sess-1");
      localStorage.setItem("agriai_chat_sessions", JSON.stringify(INITIAL_SESSIONS));
    }
  }, []);

  const saveSessions = (updatedSessions: ChatSession[]) => {
    setSessions(updatedSessions);
    localStorage.setItem("agriai_chat_sessions", JSON.stringify(updatedSessions));
  };

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sessions, currentSessionId, sending]);

  const currentSession = sessions.find(s => s.id === currentSessionId);

  const handleCreateSession = () => {
    const newSession: ChatSession = {
      id: `sess-${Date.now()}`,
      title: "Yeni Söhbət",
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "assistant",
          text: "Salam! Mən Sizin virtual aqronom köməkçinizəm. Kənd təsərrüfatı, bitkilər, gübrələr və ya suvarma ilə bağlı hər hansı sualınız var?",
          timestamp: new Date().toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" })
        }
      ]
    };
    const updated = [newSession, ...sessions];
    saveSessions(updated);
    setCurrentSessionId(newSession.id);
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text && !attachedImage) return;

    setInputValue("");
    setSending(true);

    // Create user message object
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text,
      imageUrl: attachedImage || undefined,
      timestamp: new Date().toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" })
    };

    setAttachedImage(null);

    // Append to current session
    let updatedSessions = sessions.map(session => {
      if (session.id === currentSessionId) {
        const title = session.title === "Yeni Söhbət" ? (text.length > 20 ? text.substring(0, 20) + "..." : text) : session.title;
        return {
          ...session,
          title,
          messages: [...session.messages, userMsg]
        };
      }
      return session;
    });

    saveSessions(updatedSessions);

    try {
      // Call server side Gemini endpoint
      const currentMessages = updatedSessions.find(s => s.id === currentSessionId)?.messages || [];
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          history: currentMessages.slice(0, -1) // pass historical messages (except the current one)
        }),
      });

      if (!response.ok) {
        throw new Error("Server xətası baş verdi.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "assistant",
        text: data.text || "Sualınızı tam anlaya bilmədim. Zəhmət olmasa bir daha fərqli şəkildə yazın.",
        timestamp: new Date().toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" })
      };

      updatedSessions = updatedSessions.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, assistantMsg]
          };
        }
        return session;
      });
      saveSessions(updatedSessions);

    } catch (err) {
      console.warn("Real Gemini Chat failed, falling back to smart simulation:", err);
      
      // Simulation delay for realistic feel
      setTimeout(() => {
        let responseText = "Suallarınızı cavablandırmaq üçün hər zaman hazıram. Kənd təsərrüfatı texnologiyalarımız və analiz vasitələrimizlə məhsuldarlığı artırmağa davam edə bilərsiniz.";
        
        const lowerText = text.toLowerCase();
        if (lowerText.includes("gübrə") || lowerText.includes("gubre")) {
          responseText = "Bitkilər üçün əsas üç qida elementi lazımdır: Azot (N) yarpaq inkişafı üçün, Fosfor (P) kök möhkəmliyi və çiçəklənmə üçün, Kalium (K) isə xəstəliklərə müqavimət və meyvə dolğunluğu üçün. Torpaq analizi səhifəmizdən torpağınızın NPK faizini hesablayıb ona uyğun dəqiq gübrələmə siyahısı çıxara bilərsiniz.";
        } else if (lowerText.includes("suvarma") || lowerText.includes("su")) {
          responseText = "Düzgün suvarma bitkinin növündən, onun böyümə mərhələsindən və torpağın tipindən asılıdır. Məsələn, pomidor çiçəkləmə mərhələsində daha çox suya ehtiyac duyur, lakin məhsul yığımı ərəfəsində suvarmanı azaltmaq meyvənin dadını və şirinliyini artırır. Bizim Suvarma Kalkulyatoru səhifəmizdən öz sahəniz üçün fərdi cədvəl çıxarmağınız tövsiyə olunur.";
        } else if (lowerText.includes("xəstəlik") || lowerText.includes("yarpaq") || lowerText.includes("simptom")) {
          responseText = "Bitki xəstəliklərini təyin etməyin ən asan və dəqiq yolu Bitki Analizi səhifəmizdən yarpağın şəklini yükləməkdir. Bizim Süni İntellekt modelimiz ləkə rənglərini və hüceyrə büzüşmələrini yoxlayaraq müalicə planı hazırlayacaqdır.";
        } else if (lowerText.includes("məhsuldarlıq") || lowerText.includes("proqnoz")) {
          responseText = "Məhsuldarlığı artırmaq üçün səmərəli suvarma, torpağın pH balansının qorunması və zərərvericilərə qarşı vaxtında bioloji mübarizə vacibdir. Məhsuldarlıq proqnozlaşdırılması səhifəmizdəki süni intellekt məsləhətlərini incələyərək ətraflı hesabatları nəzərdən keçirə bilərsiniz.";
        }

        const assistantMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: "assistant",
          text: responseText,
          timestamp: new Date().toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" })
        };

        updatedSessions = updatedSessions.map(session => {
          if (session.id === currentSessionId) {
            return {
              ...session,
              messages: [...session.messages, assistantMsg]
            };
          }
          return session;
        });
        saveSessions(updatedSessions);
      }, 1200);
    } finally {
      setSending(false);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageAttached = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAttachedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteSession = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const updated = sessions.filter(s => s.id !== id);
    saveSessions(updated);
    if (updated.length > 0) {
      setCurrentSessionId(updated[0].id);
    } else {
      handleCreateSession();
    }
  };

  return (
    <div id="chat-assistant-view" className="h-[calc(100vh-140px)] flex border border-slate-800 bg-slate-900 rounded-2xl overflow-hidden">
      {/* Sessions Left Sidebar */}
      <div className="w-64 border-r border-slate-800 flex flex-col justify-between shrink-0 bg-slate-950/40 hidden md:flex">
        <div className="p-4 space-y-4 flex-1 overflow-y-auto">
          <button
            id="chat-new-chat-btn"
            onClick={handleCreateSession}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow transition-all focus:outline-none"
          >
            <Plus className="h-4 w-4" /> Yeni Söhbət Başlat
          </button>

          <div className="space-y-1.5 pt-2">
            <span className="text-[10px] text-slate-500 font-mono font-bold block px-2">SÖHBƏT TARİXÇƏSİ</span>
            {sessions.map((sess) => (
              <div
                key={sess.id}
                id={`chat-session-${sess.id}`}
                onClick={() => setCurrentSessionId(sess.id)}
                className={`group w-full flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  currentSessionId === sess.id
                    ? "bg-emerald-600/10 border-emerald-500/20 text-emerald-400"
                    : "border-transparent text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquareText className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold truncate leading-none">{sess.title}</span>
                </div>
                <button
                  onClick={(e) => handleDeleteSession(sess.id, e)}
                  className="p-1 opacity-0 group-hover:opacity-100 hover:bg-slate-800 text-slate-500 hover:text-red-400 rounded transition-all focus:outline-none"
                  title="Söhbəti Sil"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area Right Side */}
      <div className="flex-1 flex flex-col justify-between bg-slate-900">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-950/20 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100">{currentSession?.title}</h3>
            <p className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" /> 24/7 Virtual Aqronom Köməkçisi
            </p>
          </div>
          
          {/* Quick Clear history or New Chat on Mobile */}
          <button
            onClick={handleCreateSession}
            className="md:hidden p-2 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-bold"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Chat message balloons area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
          {currentSession?.messages.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div 
                key={msg.id} 
                className={`flex ${isUser ? "justify-end" : "justify-start"} animate-[fadeIn_0.2s_ease]`}
              >
                <div className={`max-w-md rounded-2xl p-4 space-y-2 text-xs leading-relaxed border ${
                  isUser 
                    ? "bg-emerald-600 border-emerald-500 text-white rounded-tr-none shadow-sm shadow-emerald-950/15" 
                    : "bg-slate-950/60 border-slate-850 text-slate-300 rounded-tl-none"
                }`}>
                  {/* Attached Image if any */}
                  {msg.imageUrl && (
                    <div className="rounded-xl overflow-hidden border border-slate-800 mb-2 h-36">
                      <img src={msg.imageUrl} alt="Attached" className="w-full h-full object-cover" />
                    </div>
                  )}
                  
                  {/* Balloon text */}
                  <p className="whitespace-pre-line">{msg.text}</p>
                  
                  <span className={`block text-[9px] font-mono text-right ${isUser ? "text-emerald-200" : "text-slate-500"}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Thinking loader */}
          {sending && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-slate-950/60 border border-slate-850 rounded-2xl rounded-tl-none p-4 flex items-center gap-2 text-xs text-slate-400 font-semibold">
                <RefreshCw className="h-4 w-4 text-emerald-400 animate-spin" />
                <span>AI Aqronom cavab hazırlayır...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Pills row */}
        {currentSession?.messages.length === 1 && (
          <div className="px-6 py-2 flex flex-wrap gap-2 overflow-x-auto scrollbar-none">
            {PROMPT_PILLS.map((pill, idx) => {
              const Icon = pill.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSend(pill.text)}
                  className="px-3 py-1.5 rounded-full bg-slate-950 border border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-[11px] font-medium transition-colors flex items-center gap-1 shrink-0 focus:outline-none"
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-400" /> {pill.text}
                </button>
              );
            })}
          </div>
        )}

        {/* Message Input Box footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/20">
          {/* Image attachment indicator if any */}
          {attachedImage && (
            <div className="mb-3 p-2 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={attachedImage} alt="Attach preview" className="h-10 w-10 object-cover rounded-lg border border-slate-800" />
                <span className="text-xs text-slate-400">Şəkil göndərilməyə hazırdır</span>
              </div>
              <button 
                onClick={() => setAttachedImage(null)}
                className="p-1 hover:bg-slate-800 text-slate-500 hover:text-slate-200 rounded"
              >
                &times;
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageAttached}
              accept="image/*"
              className="hidden"
            />
            
            {/* Attachment Button */}
            <button
              id="chat-attach-btn"
              onClick={handleAttachClick}
              className="p-3 bg-slate-950 border border-slate-850 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-all focus:outline-none shrink-0"
              title="Şəkil Əlavə Et"
            >
              <Paperclip className="h-4.5 w-4.5" />
            </button>

            {/* Prompt text Input */}
            <input
              id="chat-message-input"
              type="text"
              placeholder="Virtual aqronomdan soruşun... (məs: Gilas budama vaxtı)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors"
            />

            {/* Send Button */}
            <button
              id="chat-send-btn"
              onClick={() => handleSend()}
              disabled={sending || (!inputValue.trim() && !attachedImage)}
              className="p-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl shadow-md shadow-emerald-950/20 transition-all focus:outline-none shrink-0"
              title="Göndər"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
