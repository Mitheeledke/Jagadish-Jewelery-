import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Volume2, Bot, User, RefreshCw } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { api } from "../../lib/axios";

interface Message {
  sender: "user" | "bot";
  text: string;
  time: string;
}

interface AiJewelleryConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiJewelleryConciergeModal: React.FC<AiJewelleryConciergeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Namaste & Welcome to Jagadish Jewellers. I am Saraswati, your Royal Jewellery Stylist & Concierge. How may I assist your jewellery discovery today? You may ask about bridal pairings, custom orders, or daily gold calculations.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      sender: "user",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await api.post("/ai/chat", {
        messages: [...messages, userMsg].map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        })),
      });

      const botReply: Message = {
        sender: "bot",
        text: res.data.reply || "It is my honor to assist you.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botReply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Forgive me, our concierge server is temporarily taking a moment. Please feel free to ask again or call our showroom directly at +91 22 2847 9000.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const playVoiceResponse = async (text: string) => {
    try {
      setIsPlayingAudio(true);
      const res = await api.post("/ai/tts", { text });
      if (res.data.audioBase64) {
        const audio = new Audio(`data:audio/mp3;base64,${res.data.audioBase64}`);
        audio.play();
        audio.onended = () => setIsPlayingAudio(false);
      } else {
        setIsPlayingAudio(false);
      }
    } catch {
      setIsPlayingAudio(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Royal AI Jewellery Concierge"
      subtitle="Powered by Gemini AI — Ask about bridal recommendations, gold rates, and styling"
      maxWidth="xl"
    >
      <div className="flex flex-col h-[500px]">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F6] border border-gray-200 custom-scrollbar">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                msg.sender === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.sender === "user"
                    ? "bg-[#1E1E1E] text-white"
                    : "bg-[#D4AF37] text-white shadow-md shadow-[#D4AF37]/30"
                }`}
              >
                {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] p-4 text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#1E1E1E] text-white rounded-l-xl rounded-tr-xl"
                    : "bg-white border border-[#D4AF37]/40 text-[#1E1E1E] rounded-r-xl rounded-tl-xl shadow-sm"
                }`}
              >
                <div className="whitespace-pre-line font-sans">{msg.text}</div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100 text-[10px] opacity-70">
                  <span>{msg.time}</span>
                  {msg.sender === "bot" && (
                    <button
                      onClick={() => playVoiceResponse(msg.text)}
                      className="flex items-center gap-1 text-[#997508] hover:underline"
                      disabled={isPlayingAudio}
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{isPlayingAudio ? "Speaking..." : "Listen Voice"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-[#997508] p-3 bg-white border border-[#D4AF37]/30">
              <RefreshCw className="w-4 h-4 animate-spin text-[#D4AF37]" />
              <span>Saraswati is crafting bespoke advice...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="flex gap-2 overflow-x-auto py-2.5 px-1 text-[11px] custom-scrollbar border-x border-gray-200 bg-white">
          <button
            onClick={() => setInput("What jewellery pairs best with a red Kanjeevaram bridal saree?")}
            className="shrink-0 bg-[#F9F5E8] border border-[#D4AF37]/40 text-[#997508] px-2.5 py-1 hover:bg-[#D4AF37] hover:text-white transition-colors"
          >
            ✨ Red Saree Bridal Pairing
          </button>
          <button
            onClick={() => setInput("How is the making charge calculated on 22K antique gold harams?")}
            className="shrink-0 bg-[#F9F5E8] border border-[#D4AF37]/40 text-[#997508] px-2.5 py-1 hover:bg-[#D4AF37] hover:text-white transition-colors"
          >
            💰 Making Charge Advice
          </button>
          <button
            onClick={() => setInput("What is the difference between Polki, Kundan, and Solitaire Diamonds?")}
            className="shrink-0 bg-[#F9F5E8] border border-[#D4AF37]/40 text-[#997508] px-2.5 py-1 hover:bg-[#D4AF37] hover:text-white transition-colors"
          >
            💎 Polki vs Kundan Guide
          </button>
        </div>

        {/* Input Bar */}
        <div className="pt-3 flex gap-2">
          <input
            type="text"
            placeholder="Ask Saraswati anything about gold, diamonds, or bridal styling..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 bg-[#FAF9F6] border border-gray-300 text-xs px-3.5 py-2.5 focus:outline-none focus:border-[#D4AF37] focus:bg-white"
          />
          <Button
            variant="gold"
            onClick={handleSend}
            isLoading={isLoading}
            rightIcon={<Send className="w-3.5 h-3.5" />}
          >
            Consult
          </Button>
        </div>
      </div>
    </Modal>
  );
};
