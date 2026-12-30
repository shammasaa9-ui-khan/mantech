"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, RotateCcw, Send, Phone, MessageSquare } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "Hello! 👋 Welcome to MANTECH. How can I help you today?",
    time: "Just now",
  },
];

const CATEGORY_PILLS = [
  "HDD Drilling",
  "Trenchless Tech",
  "Major Assets & Rigs",
  "Pipeline Installations",
  "Projects in Oman",
  "Where are your branches?",
];

const QUICK_QUESTIONS = [
  "What services do you offer?",
  "I need a quotation",
  "Where are your branches in Oman?",
  "What HDD machinery do you have?",
];

// Knowledge base responses for Mantech
function getBotResponse(query: string): string {
  const lower = query.toLowerCase();

  if (lower.includes("quote") || lower.includes("price") || lower.includes("cost") || lower.includes("rate") || lower.includes("quotation")) {
    return "We provide customized, cost-effective trenchless quotations! Please reach out directly to our engineering estimators at +968 7265 7373, email info@mantechoman.com, or tap the WhatsApp button below to send us your borehole drawings and crossing requirements.";
  }

  if (lower.includes("service") || lower.includes("hdd") || lower.includes("drilling") || lower.includes("offer") || lower.includes("trenchless")) {
    return "MANTECH specializes in high-tonnage Horizontal Directional Drilling (HDD), microtunneling support, pipe ramming, closed-loop bentonite recycling, and turnkey pipeline crossings for oil & gas, electricity, water, and telecom networks with zero surface disruption.";
  }

  if (lower.includes("branch") || lower.includes("where") || lower.includes("location") || lower.includes("address") || lower.includes("office") || lower.includes("oman")) {
    return "MANTECH operates chapters across the Sultanate of Oman, with our primary headquarters and yard facility located in Al Maabela, Seeb, Muscat, Sultanate of Oman. We mobilize drilling rigs to all governorates across Oman.";
  }

  if (lower.includes("machin") || lower.includes("rig") || lower.includes("fleet") || lower.includes("asset") || lower.includes("equipment") || lower.includes("ditch witch")) {
    return "Our state-of-the-art fleet includes Ditch Witch JT 4020, Ditch Witch 4020 All-Terrain (AT), Ditch Witch 3020 AT, HDD40 Hard Rock Drilling Systems, HDPE Butt Fusion Welding units, and high-capacity drilling fluid mixing systems.";
  }

  if (lower.includes("pipe") || lower.includes("hdpe") || lower.includes("diameter") || lower.includes("size")) {
    return "We install both High-Density Polyethylene (HDPE) and Carbon Steel (CS) pipes ranging from small utility ducts up to 1600mm heavy diameter crossings for pipelines and utility mains.";
  }

  if (lower.includes("project") || lower.includes("pdo") || lower.includes("client") || lower.includes("track record")) {
    return "Our proven projects include critical flow lines for Petroleum Development Oman (PDO) in Fahud & Marmul, major utility road crossings along the Batinah Expressway, and power distribution infrastructure for Nama Electricity.";
  }

  if (lower.includes("contact") || lower.includes("phone") || lower.includes("email") || lower.includes("call") || lower.includes("number")) {
    return "You can reach MANTECH at:\n📞 Phone: +968 7265 7373\n✉️ Email: info@mantechoman.com\n📍 Office: Al Maabela, Seeb, Muscat, Oman\nOr click the WhatsApp button below to chat immediately!";
  }

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey") || lower.includes("salam")) {
    return "Hello! Great to connect with you. Are you looking for HDD trenchless drilling, heavy rig assets, or a quote for a project in Oman?";
  }

  return "Thank you for your inquiry! Our specialized HDD engineering team in Oman is available to assist you. You can give us a quick call at +968 7265 7373 or click WhatsApp below for immediate assistance.";
}

export default function ChatBot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  // Auto scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText.trim();
    if (!query) return;

    msgCounterRef.current += 1;
    const userMsg: Message = {
      id: `user-${msgCounterRef.current}`,
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsTyping(true);

    // Simulate intelligent response delay
    setTimeout(() => {
      const botReplyText = getBotResponse(query);
      msgCounterRef.current += 1;
      const botMsg: Message = {
        id: `bot-${msgCounterRef.current}`,
        sender: "bot",
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setIsTyping(false);
  };

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* ========================================================= */}
      {/* 1. FLOATING CHATBOT LAUNCHER BUTTON (Uses msg1.webp)      */}
      {/* Positioned right above WhatsApp button                     */}
      {/* ========================================================= */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open MANTECH AI Assistant"
        className="fixed bottom-24 right-5 sm:bottom-28 sm:right-7 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)] group focus:outline-hidden"
      >
        <span className="relative w-full h-full block">
          <Image
            src="/images/msg1.webp"
            alt="MANTECH Chat Assistant"
            fill
            sizes="(max-width: 640px) 56px, 70px"
            priority
            className="object-contain select-none pointer-events-none group-hover:brightness-105 transition-all"
          />
        </span>
        {/* Subtle Online Pulse Ring */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-emerald-500 border-2 border-white rounded-full animate-pulse pointer-events-none" />
      </button>

      {/* ========================================================= */}
      {/* 2. CHATBOT POPUP WINDOW (Strictly matches requested design)*/}
      {/* ========================================================= */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="MANTECH Assistant"
          className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-[60] w-[calc(100vw-24px)] sm:w-[380px] md:w-[410px] h-[580px] max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-[#083C2F]/20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300 text-left font-sans select-none"
        >
          {/* Header Bar */}
          <div className="bg-[#083C2F] text-[#FAF3DF] px-4 py-3.5 flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              {/* Avatar Icon */}
              <div className="w-10 h-10 rounded-full bg-[#FAF3DF]/15 border border-[#FAF3DF]/30 flex items-center justify-center relative overflow-hidden">
                <Image
                  src="/images/msg1.webp"
                  alt="MANTECH"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>

              {/* Title & Online Status */}
              <div>
                <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-[#FAF3DF] leading-snug">
                  MANTECH Assistant
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-medium text-[#FAF3DF]/80">Online</span>
                </div>
              </div>
            </div>

            {/* Actions: Refresh & Close */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart chat"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-[#FAF3DF]/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-[#FAF3DF]/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAF3DF]/15">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-[#083C2F] flex items-center justify-center text-[#FAF3DF] shrink-0 mt-1 shadow-xs">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-xs whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-[#083C2F] text-[#FAF3DF] rounded-br-xs"
                      : "bg-white text-[#083C2F] border border-[#083C2F]/10 rounded-bl-xs"
                  }`}
                >
                  <p className="font-normal">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 justify-start">
                <div className="w-7 h-7 rounded-full bg-[#083C2F] flex items-center justify-center text-[#FAF3DF] shrink-0 shadow-xs">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-[#083C2F]/10 px-3.5 py-2 rounded-2xl rounded-bl-xs flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#083C2F] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#083C2F] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#083C2F] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Category Quick Pills (Horizontally Scrollable) */}
          <div className="px-3 py-2 bg-white border-t border-[#083C2F]/10 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
            {CATEGORY_PILLS.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => handleSend(pill)}
                className="px-3 py-1.5 rounded-full border border-[#083C2F]/20 hover:border-[#083C2F] bg-[#FAF3DF]/50 hover:bg-[#FAF3DF] text-[#083C2F] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shadow-2xs"
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Quick Questions Section */}
          <div className="px-3.5 pt-2 pb-2.5 bg-white border-t border-[#083C2F]/10 shrink-0">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#083C2F]/60 mb-1.5">
              Quick Questions
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="p-2 rounded-xl border border-[#083C2F]/12 hover:border-[#083C2F]/40 bg-[#FAF3DF]/30 hover:bg-[#FAF3DF]/70 text-[#083C2F] text-[11px] font-medium text-left leading-snug line-clamp-2 transition-all cursor-pointer shadow-2xs"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input & Send Bar */}
          <div className="px-3 py-2.5 bg-white border-t border-[#083C2F]/10 flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              placeholder="Ask about products, HDD, quotes..."
              className="flex-1 bg-[#FAF3DF]/30 border border-[#083C2F]/20 rounded-xl px-3 py-2 text-xs text-[#083C2F] placeholder-[#083C2F]/50 focus:outline-hidden focus:border-[#083C2F] transition-all"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              aria-label="Send message"
              disabled={!inputText.trim()}
              className="w-9 h-9 rounded-xl bg-[#083C2F] hover:bg-[#062F25] disabled:opacity-40 text-[#FAF3DF] flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-xs active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Action Footer (Call MANTECH & WhatsApp) */}
          <div className="grid grid-cols-2 gap-2 p-2.5 bg-[#FAF3DF]/25 border-t border-[#083C2F]/10 shrink-0">
            <a
              href="tel:+96872657373"
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-white hover:bg-zinc-50 border border-[#083C2F]/20 text-[#083C2F] font-bold text-xs transition-all shadow-xs active:scale-98 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#083C2F]" />
              <span className="truncate">Call MANTECH</span>
            </a>
            <a
              href="https://wa.me/96872657373"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#25D366] hover:bg-[#20BA5C] text-white font-bold text-xs transition-all shadow-xs active:scale-98 cursor-pointer"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
                </svg>
              </span>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
