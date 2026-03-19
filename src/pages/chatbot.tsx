import { useState, useRef, useEffect } from "react";
import { useSendChatMessage } from "@workspace/api-client-react";
import type { ChatHistoryItem } from "@workspace/api-client-react/src/generated/api.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, AlertCircle, AlertTriangle, AlertOctagon, Info, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatHistoryItem[]>([{
    role: "assistant",
    content: "Hi there. I'm the Cognicare AI Assistant. Please describe your symptoms in detail, and I'll help assess your condition and recommend the right specialist."
  }]);
  const [input, setInput] = useState("");
  
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { mutate: sendMessage, isPending, data: lastResponse } = useSendChatMessage({
    mutation: {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
      }
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages, isPending]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: ChatHistoryItem = { role: "user", content: input.trim() };
    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setInput("");

    sendMessage({
      data: {
        message: userMessage.content,
        conversationHistory: newHistory.slice(0, -1) // Send context without the current message
      }
    });
  };

  const getUrgencyConfig = (level?: string) => {
    switch(level) {
      case "low": return { color: "bg-green-500/10 text-green-700 border-green-500/20", icon: <Info className="w-4 h-4 mr-1" />, label: "Low Urgency" };
      case "medium": return { color: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20", icon: <AlertCircle className="w-4 h-4 mr-1" />, label: "Medium Urgency" };
      case "high": return { color: "bg-orange-500/10 text-orange-700 border-orange-500/20", icon: <AlertTriangle className="w-4 h-4 mr-1" />, label: "High Urgency" };
      case "emergency": return { color: "bg-red-500/10 text-red-700 border-red-500/20", icon: <AlertOctagon className="w-4 h-4 mr-1" />, label: "Emergency" };
      default: return null;
    }
  };

  const urgencyConfig = lastResponse ? getUrgencyConfig(lastResponse.urgencyLevel) : null;

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-muted/30">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col p-4 md:p-6 h-full">
        
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-3">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <Bot className="w-6 h-6" />
              </div>
              AI Symptom Triage
            </h1>
            <p className="text-muted-foreground mt-1">Get instant analysis and specialist recommendations.</p>
          </div>
          
          {urgencyConfig && (
            <Badge variant="outline" className={`px-3 py-1.5 text-sm font-medium rounded-full ${urgencyConfig.color}`}>
              {urgencyConfig.icon} {urgencyConfig.label}
            </Badge>
          )}
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden border-border/50 shadow-xl shadow-black/5 rounded-2xl bg-white">
          <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollRef}>
            <div className="space-y-6 flex flex-col pb-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                  <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center shadow-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border border-border'}`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-primary" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-muted/50 border border-border/50 text-foreground rounded-tl-sm'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isPending && (
                <div className="flex gap-4 max-w-[85%] self-start">
                  <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center bg-muted border border-border shadow-sm">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div className="p-5 rounded-2xl bg-muted/50 border border-border/50 text-foreground rounded-tl-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {lastResponse?.suggestedSpecialties && lastResponse.suggestedSpecialties.length > 0 && messages[messages.length - 1].role === 'assistant' && (
            <div className="px-6 py-4 bg-primary/5 border-t border-primary/10">
              <p className="text-sm font-semibold text-primary mb-3">Recommended Specialists:</p>
              <div className="flex flex-wrap gap-2">
                {lastResponse.suggestedSpecialties.map(spec => (
                  <Link key={spec} href={`/doctors?specialty=${encodeURIComponent(spec)}`}>
                    <Badge variant="secondary" className="hover:bg-primary hover:text-white cursor-pointer transition-colors px-3 py-1.5">
                      {spec} <ArrowRight className="w-3 h-3 ml-1 inline" />
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 bg-white border-t border-border/50">
            <form onSubmit={handleSend} className="flex gap-3 relative">
              <Input 
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your symptoms here..."
                className="flex-1 h-14 rounded-xl pr-14 bg-muted/30 border-border/50 focus-visible:ring-primary/20 text-base"
                disabled={isPending}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="absolute right-2 top-2 h-10 w-10 rounded-lg shadow-md hover-elevate"
                disabled={!input.trim() || isPending}
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
            <p className="text-xs text-center text-muted-foreground mt-3">
              AI responses are for informational purposes and not a substitute for professional medical advice.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
