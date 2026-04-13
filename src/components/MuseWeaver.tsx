import { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Loader2, Palette, Image as ImageIcon, Quote } from "lucide-react";

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your secrets.");
  }
  return new GoogleGenAI({ apiKey });
};

interface MuseResponse {
  poem: string;
  colors: string[];
  mjPrompt: string;
}

export default function MuseWeaver() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MuseResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateInspiration = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate inspiration based on the word: "${input}"`,
        config: {
          systemInstruction: "You are 'Muse Weaver', an AI inspiration assistant. For any given word, provide a poetic text, a suggested color palette (3-5 hex codes), and a Midjourney prompt. Return the response in JSON format.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              poem: { type: Type.STRING, description: "A short, poetic text in Traditional Chinese." },
              colors: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "3-5 Hex color codes."
              },
              mjPrompt: { type: Type.STRING, description: "A detailed Midjourney prompt in English." }
            },
            required: ["poem", "colors", "mjPrompt"]
          }
        }
      });

      const text = response.text || '{}';
      try {
        const data = JSON.parse(text);
        setResult(data);
      } catch (parseError) {
        console.error("JSON Parse Error:", parseError, text);
        setError("無法解析 AI 回傳的內容，請再試一次。");
      }
    } catch (err: any) {
      console.error("Muse Weaver Error:", err);
      setError(err.message || "發生未知錯誤");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-3xl p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-aurora-cyan/20 rounded-lg">
          <Sparkles className="w-6 h-6 text-aurora-cyan" />
        </div>
        <h3 className="text-2xl font-serif italic">靈感編織助手 (Muse Weaver)</h3>
      </div>

      <div className="relative mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && generateInspiration()}
          placeholder="輸入一個詞，如：寂寞、速度、未來..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 pr-16 focus:outline-none focus:border-aurora-cyan/50 transition-colors"
        />
        <button
          onClick={generateInspiration}
          disabled={loading || !input.trim()}
          className="absolute right-2 top-2 bottom-2 px-4 bg-aurora-cyan text-aurora-purple rounded-xl font-medium hover:bg-aurora-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm">
          {error}
        </div>
      )}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-aurora-cyan text-sm font-mono uppercase tracking-wider">
                <Quote className="w-4 h-4" />
                <span>詩意文案</span>
              </div>
              <p className="text-xl leading-relaxed font-serif italic text-white/90">
                {result.poem}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-aurora-cyan text-sm font-mono uppercase tracking-wider">
                <Palette className="w-4 h-4" />
                <span>配色方案</span>
              </div>
              <div className="flex gap-3">
                {result.colors.map((color, i) => (
                  <div key={i} className="group relative">
                    <div
                      className="w-12 h-12 rounded-full border border-white/10 shadow-lg transition-transform group-hover:scale-110"
                      style={{ backgroundColor: color }}
                    />
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                      {color}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-aurora-cyan text-sm font-mono uppercase tracking-wider">
                <ImageIcon className="w-4 h-4" />
                <span>Midjourney 指令</span>
              </div>
              <div className="bg-black/20 rounded-xl p-4 font-mono text-sm text-aurora-green/80 border border-aurora-green/10">
                {result.mjPrompt}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
