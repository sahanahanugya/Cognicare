import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles, Star, MapPin, IndianRupee, Calendar } from "lucide-react";
import { useLocation } from "wouter";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  qualifications: string;
  experience: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  city: string;
  clinic: string;
  address?: string;
  imageUrl?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  doctors?: Doctor[];
}

const QUICK_CHIPS = [
  "I have a headache",
  "I have chest pain",
  "Find a specialist",
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi there! I'm your Cognicare health assistant. Tell me what's bothering you and I'll help find the right doctor for you.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
      setHasNewMessage(false);
    }
  }, [isOpen, messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const base = import.meta.env.BASE_URL.replace(/\/$/, "");
      const conversationHistory = messages.map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(`${base}/api/chatbot/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          message: text.trim(),
          conversationHistory,
        }),
      });

      const data = await res.json();
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply || "I'm here to help. Could you tell me more about what you're experiencing?",
        timestamp: new Date(),
        doctors: data.doctors?.length ? data.doctors : undefined,
      };
      setMessages((prev) => [...prev, aiMsg]);
      if (!isOpen) setHasNewMessage(true);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden"
          style={{ width: "380px", maxWidth: "calc(100vw - 2rem)", height: "560px", background: "white", border: "1px solid #d1fae5" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #16a34a 0%, #14532d 100%)" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Medical Triage AI</p>
                <p className="text-xs" style={{ color: "#86efac" }}>Symptom assessment &amp; doctor finder</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ background: "#f9fafb" }}>
            {messages.map((msg) => (
              <div key={msg.id}>
                {/* Bubble */}
                <div className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: "#16a34a" }}>
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 bg-gray-200">
                      <User className="w-3.5 h-3.5 text-gray-600" />
                    </div>
                  )}
                  <div className={`max-w-[75%] flex flex-col gap-1 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className="px-3 py-2 rounded-2xl text-sm leading-relaxed"
                      style={
                        msg.role === "user"
                          ? { background: "#14532d", color: "white", borderBottomRightRadius: "4px" }
                          : { background: "white", color: "#1a1a1a", border: "1px solid #e5e7eb", borderBottomLeftRadius: "4px" }
                      }
                    >
                      {msg.content}
                    </div>
                    <span className="text-xs px-1" style={{ color: "#9ca3af" }}>{formatTime(msg.timestamp)}</span>
                  </div>
                </div>

                {/* Doctor Cards */}
                {msg.doctors && msg.doctors.length > 0 && (
                  <div className="mt-3 space-y-2 ml-9">
                    <p className="text-xs font-semibold mb-2" style={{ color: "#16a34a" }}>
                      Available doctors near you:
                    </p>
                    {msg.doctors.map((doc) => (
                      <div
                        key={doc.id}
                        className="bg-white rounded-xl border p-3 shadow-sm"
                        style={{ border: "1px solid #d1fae5" }}
                      >
                        <div className="flex gap-3 items-start">
                          {/* Avatar */}
                          <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden bg-green-50 flex items-center justify-center">
                            {doc.imageUrl ? (
                              <img src={doc.imageUrl} alt={doc.name} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-sm font-bold" style={{ color: "#16a34a" }}>
                                {doc.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-xs leading-tight" style={{ color: "#111827" }}>{doc.name}</p>
                            <p className="text-xs mb-1" style={{ color: "#16a34a" }}>{doc.specialty}</p>
                            <p className="text-xs truncate" style={{ color: "#6b7280" }}>{doc.qualifications} · {doc.experience}y exp</p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <span className="flex items-center gap-0.5 text-xs font-medium" style={{ color: "#f59e0b" }}>
                                <Star className="w-3 h-3 fill-current" /> {doc.rating}
                              </span>
                              <span className="flex items-center gap-0.5 text-xs" style={{ color: "#6b7280" }}>
                                <MapPin className="w-3 h-3" /> {doc.city}
                              </span>
                              <span className="flex items-center gap-0.5 text-xs font-medium" style={{ color: "#111827" }}>
                                <IndianRupee className="w-3 h-3" /> {doc.consultationFee}
                              </span>
                            </div>
                            <p className="text-xs mt-1 truncate" style={{ color: "#9ca3af" }}>{doc.clinic}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => { setIsOpen(false); setLocation(`/doctors/${doc.id}`); }}
                          className="w-full mt-2.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                          style={{ background: "#16a34a" }}
                        >
                          Book Appointment
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => { setIsOpen(false); setLocation("/doctors"); }}
                      className="w-full py-1.5 rounded-lg text-xs font-medium border transition-colors hover:bg-green-50"
                      style={{ borderColor: "#16a34a", color: "#16a34a" }}
                    >
                      View all doctors →
                    </button>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 items-center">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#16a34a" }}>
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
                  <Loader2 className="w-4 h-4 animate-spin text-green-600" />
                  <span className="text-sm text-gray-500 ml-1">Finding help for you...</span>
                </div>
              </div>
            )}

            {/* Quick chips — only at start */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1">
                <p className="text-xs font-medium mb-2" style={{ color: "#9ca3af" }}>Quick start:</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => sendMessage(chip)}
                      className="text-xs px-3 py-1.5 rounded-full border font-medium transition-all"
                      style={{ borderColor: "#16a34a", color: "#16a34a", background: "#f0fdf4" }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.background = "#16a34a";
                        (e.target as HTMLElement).style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.background = "#f0fdf4";
                        (e.target as HTMLElement).style.color = "#16a34a";
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-gray-100 p-3 flex gap-2 bg-white flex-shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your symptoms..."
              disabled={isLoading}
              className="flex-1 text-sm px-4 py-2.5 rounded-full border border-gray-200 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all disabled:opacity-50 bg-gray-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all disabled:opacity-40 flex-shrink-0"
              style={{ background: "#16a34a" }}
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        style={{ background: isOpen ? "#14532d" : "#16a34a" }}
        aria-label={isOpen ? "Close chat" : "Open AI Health Chat"}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
        {!isOpen && hasNewMessage && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white" />
        )}
        {!isOpen && (
          <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-yellow-400 border-2 border-white flex items-center justify-center">
            <Sparkles className="w-2.5 h-2.5 text-yellow-800" />
          </span>
        )}
      </button>
    </>
  );
}
