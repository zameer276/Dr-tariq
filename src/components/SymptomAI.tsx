/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, HeartPulse, User, Sparkles, AlertTriangle, Phone, ExternalLink } from "lucide-react";
import { ChatMessage } from "../types";

export default function SymptomAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      text: "Hello! I am Dr. Tariq Rashid's CardiacCare AI assistant.\n\nDescribe your symptoms (e.g., chest tightness, heart palpitations) or ask about our interventional procedures (e.g., Angioplasty status, Pacemaker specs) to learn more. How can I assist you?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "Angioplasty vs Angiogram", query: "Can you explain what a Coronary Angiogram and Angioplasty do and what the recovery is like?" },
    { label: "Symptom Check", query: "I have been experiencing a fluttering sensation in my chest with lightheadedness. What could that indicate?" },
    { label: "Dr. Tariq Credentials", query: "Tell me about Dr. Tariq Rashid's credentials, gold medal, and experience." },
    { label: "Urgent Chest Pain Sign", query: "What are the warning signs of a heart attack versus general acid reflux?" }
  ];

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Check for severe chest pain queries to trigger immediate visual emergency popup
  const precheckEmergency = (text: string) => {
    const t = text.toLowerCase();
    if (
      (t.includes("chest pain") && (t.includes("severe") || t.includes("crushing") || t.includes("tightness") || t.includes("left arm"))) ||
      t.includes("heart attack") ||
      t.includes("cardiac arrest") ||
      t.includes("sudden shortness of breath")
    ) {
      setShowEmergencyAlert(true);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    precheckEmergency(textToSend);

    const userMessage: ChatMessage = {
      id: "MSG-" + Date.now() + "-U",
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map all current messages for Express backend
      const payloadMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to communicate with our server gateway.");
      }

      const assistantMessage: ChatMessage = {
        id: "MSG-" + Date.now() + "-A",
        role: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      
      // Fallback message explaining mock key configuration or real issues
      const isKeyMissing = err.message?.includes("GEMINI_API_KEY") || err.message?.includes("key");
      const fallbackText = isKeyMissing
        ? "⚠️ **DEMO MODE NOTICE**\n\nThe server-side Gemini AI system requires a valid API Key to analyze symptoms. To activate this, please add your `GEMINI_API_KEY` in **Settings > Secrets**.\n\n*General Clinical Guidance: Please do not ignore chest discomfort, palpitations, or shortness of breath. You can schedule an appointment using our Reception Portal above or contact Dr. Tariq Rashid's personal clinical desk immediately at +91 7051022389.*"
        : `An error occurred: ${err.message || "Failed to connect to telemedicine server."} Please try again or reach our emergency clinics directly.`;

      const assistantMessage: ChatMessage = {
        id: "MSG-" + Date.now() + "-E",
        role: "assistant",
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Inline formatting helper for bold / bullet points / headings
  const renderFormattedText = (rawText: string) => {
    return rawText.split("\n").map((line, lineIdx) => {
      let content: React.ReactNode = line;

      // Handle bullet points
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const bulletText = line.trim().substring(2);
        content = (
          <span className="flex items-start gap-1 p-0.5">
            <span className="text-rose-500 shrink-0 select-none">•</span>
            <span className="font-normal text-xs lg:text-sm">{parseBoldTags(bulletText)}</span>
          </span>
        );
      } else {
        content = parseBoldTags(line);
      }

      // Handle headers / warnings
      if (line.startsWith("### ")) {
        content = <h4 className="font-extrabold text-slate-900 text-sm mt-3 mb-1.5">{line.substring(4)}</h4>;
      } else if (line.startsWith("## ")) {
        content = <h3 className="font-black text-slate-900 text-base mt-4 mb-2">{line.substring(3)}</h3>;
      } else if (line.startsWith("⚠️")) {
        content = <div className="bg-rose-50 border-l-4 border-rose-600 p-3 rounded-r-lg my-3 font-semibold text-xs text-rose-900 leading-relaxed">{parseBoldTags(line)}</div>;
      }

      return (
        <p key={lineIdx} className="text-xs lg:text-sm mb-1 leading-relaxed font-normal min-h-[4px]">
          {content}
        </p>
      );
    });
  };

  const parseBoldTags = (text: string) => {
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    if (parts.length === 1) return text;
    return parts.map((part, i) => (i % 2 === 1 ? <strong key={i} className="font-bold text-slate-950">{part}</strong> : part));
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed bottom-6 right-6 z-40 select-none">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-rose-600 hover:bg-rose-700 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer relative"
          aria-label="Toggle Heart Health AI Assistant"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          
          {/* Pulsing state */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 text-[10px] font-black text-white items-center justify-center">AI</span>
            </span>
          )}
        </button>
      </div>

      {/* Primary chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[92vw] sm:w-[420px] h-[550px] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col z-50 animate-scale-up">
          
          {/* Header */}
          <div className="bg-slate-950 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-rose-500 flex items-center justify-center shadow-md">
                <HeartPulse className="w-5.5 h-5.5 text-white animate-pulse" />
              </div>
              <div>
                <h3 className="text-xs lg:text-sm font-extrabold flex items-center gap-1">
                  CardiacCare Assistant
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                </h3>
                <p className="text-[10px] text-slate-400 font-medium">Virtual Screening | Powered by Gemini</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Emergency Alert Banner */}
          {showEmergencyAlert && (
            <div className="bg-red-600 p-3 text-white text-xs font-bold leading-relaxed border-b border-red-700 animate-slide-down">
              <div className="flex gap-2.5 items-start">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p>POTENTIAL CARDIAC EMERGENCY DETECTED</p>
                  <p className="font-normal text-[10px] text-red-100 mt-0.5">
                    If you are having heavy, crushing chest pain radiating to your left arm/jaw or sudden shortness of breath, go immediately to your nearest hospital or call <strong className="font-black">+91 7051022389</strong>. Do not wait for message replies.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEmergencyAlert(false)}
                  className="text-red-200 hover:text-white font-extrabold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {/* Profile Icon for machine */}
                {m.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <HeartPulse className="w-4 h-4 text-rose-500" />
                  </div>
                )}

                {/* Bubble */}
                <div className="max-w-[82%]">
                  <div
                    className={`p-3.5 rounded-2xl ${
                      m.role === "user"
                        ? "bg-slate-900 text-white rounded-tr-none shadow-sm"
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-200 shadow-xs"
                    }`}
                  >
                    {renderFormattedText(m.text)}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 block px-1 text-right">
                    {m.timestamp}
                  </span>
                </div>

                {/* Profile icon for user */}
                {m.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 shrink-0 shadow-xs border border-rose-200">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-white shrink-0">
                  <HeartPulse className="w-4 h-4 text-rose-500 animate-pulse" />
                </div>
                <div className="bg-white border border-slate-200 shadow-xs p-4 rounded-2xl rounded-tl-none">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-bounce delay-100"></span>
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-bounce delay-200"></span>
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick recommendations drawer */}
          {messages.length === 1 && (
            <div className="bg-white border-t border-slate-150 p-2.5 space-y-1.5 select-none">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">Common Patient Questions</p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(p.query)}
                    className="text-[11px] font-semibold text-slate-700 hover:text-rose-600 bg-slate-100 border border-slate-200 hover:bg-rose-50 hover:border-rose-150 px-3 py-1.5 rounded-lg transition-all text-left cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input control tray */}
          <div className="p-3 bg-white border-t border-slate-150 flex gap-2.5 items-center">
            <input
              type="text"
              placeholder="Describe your symptoms..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage(inputValue);
              }}
              className="flex-1 bg-slate-100 text-slate-800 text-xs lg:text-sm py-2.5 px-3.5 rounded-xl border border-transparent focus:outline-hidden focus:border-rose-500 focus:bg-white"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => handleSendMessage(inputValue)}
              className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all cursor-pointer shrink-0 disabled:opacity-40"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Send Message"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>
      )}
    </>
  );
}
