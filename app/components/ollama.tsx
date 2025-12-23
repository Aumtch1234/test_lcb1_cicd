import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { OllamaServices } from "~/reqAPI/OllamaServices";
import { Loader2, Send, Trash2, Bot, LogOut } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function OllamaChat() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePrompt = async (e: React.FormEvent) => {
    e.preventDefault();

    setApiError("");

    if (!prompt.trim()) {
      setApiError("กรุณากรอกคำสั่ง");
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: prompt,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsLoading(true);

    try {
      const data = await OllamaServices(prompt);
      console.log("▶ Data:", data);

      // Add AI response
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || "ไม่มีคำตอบ",
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error("Ollama Error:", err);
      setApiError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setApiError("");
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6
                bg-gradient-to-br from-purple-500 via-fuchsia-500 to-violet-600">
      <div className="w-full max-w-4xl h-[85vh] bg-white/20 backdrop-blur-lg 
                  rounded-2xl shadow-2xl border border-white/30 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600/40 to-fuchsia-600/40 px-6 py-4 border-b border-white/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Ollama AI Chat</h2>
              <p className="text-white/70 text-xs">Powered by qwen 2.5</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearChat}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="ล้างแชทการสนทนา"
            >
              <Trash2 className="w-5 h-5 text-white/80" />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="ออกจากระบบ"
            >
              <LogOut className="w-5 h-5 text-white/80" />
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-white/60">
                <Bot className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">เริ่มต้นการสนทนากับ QWEN 2.5</p>
                <p className="text-sm mt-2">พิมพ์คำถามของคุณด้านล่าง</p>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                  message.isUser
                    ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
                    : "bg-white/90 text-gray-800"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.text}
                </p>
                <p className="text-xs mt-2 opacity-60">
                  {message.timestamp.toLocaleTimeString("th-TH", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white/90 rounded-2xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                <span className="text-sm text-gray-600">กำลังคิด...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Error Message */}
        {apiError && (
          <div className="px-6 py-2">
            <p className="text-red-200 text-sm font-bold text-center bg-red-500/30 p-2 rounded-lg">
              {apiError}
            </p>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-white/10 border-t border-white/20">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="พิมพ์ข้อความของคุณ..."
              className="flex-1 p-3 rounded-xl bg-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && prompt.trim()) {
                  handlePrompt(e);
                }
              }}
            />
            <button
              onClick={handlePrompt}
              disabled={isLoading || !prompt.trim()}
              className="px-6 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 
                       disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl transition-all font-semibold
                       flex items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}