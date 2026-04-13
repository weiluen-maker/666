import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { 
  ArrowRight, 
  Cpu, 
  Palette, 
  Zap, 
  Sparkles, 
  Github, 
  Instagram, 
  Mail,
  ExternalLink
} from "lucide-react";
import MuseWeaver from "./components/MuseWeaver";

const ProjectCard = ({ title, problem, solution, result, image, tags }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="glass rounded-3xl overflow-hidden group"
  >
    <div className="aspect-video overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-aurora-purple/80 to-transparent opacity-60" />
      <div className="absolute bottom-4 left-4 flex gap-2">
        {tags.map((tag: string) => (
          <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-mono border border-white/10">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <div className="p-8 space-y-6">
      <h3 className="text-3xl font-serif italic text-gradient">{title}</h3>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <h4 className="text-aurora-cyan text-xs font-mono uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-3 h-3" /> Problem
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">{problem}</p>
        </div>
        <div className="space-y-2">
          <h4 className="text-aurora-green text-xs font-mono uppercase tracking-wider flex items-center gap-2">
            <Palette className="w-3 h-3" /> Solution
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">{solution}</p>
        </div>
        <div className="space-y-2">
          <h4 className="text-aurora-cyan text-xs font-mono uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-3 h-3" /> Result
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">{result}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={containerRef} className="relative">
      <div className="aurora-glow" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference">
        <span className="font-serif text-2xl italic tracking-tighter">魏稑恩</span>
        <div className="flex gap-8 text-xs font-mono uppercase tracking-widest">
          <a href="#about" className="hover:text-aurora-cyan transition-colors">About</a>
          <a href="#projects" className="hover:text-aurora-cyan transition-colors">Projects</a>
          <a href="#muse" className="hover:text-aurora-cyan transition-colors">Muse</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-8 md:px-24 overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-aurora-cyan font-mono text-sm tracking-[0.3em] uppercase block">
              AI Creative Director / Digital Storytelling Engineer
            </span>
            <h1 className="text-7xl md:text-9xl font-serif italic leading-none tracking-tighter">
              魏稑恩
            </h1>
            <p className="text-2xl md:text-4xl font-serif text-white/60 italic max-w-3xl">
              「用 AI 解放想像力，在算法中編織未來的敘事。」
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-col md:flex-row gap-8 items-start md:items-center"
          >
            <div className="glass px-6 py-4 rounded-2xl max-w-md">
              <p className="text-sm leading-relaxed text-white/80 italic">
                「我不只是使用工具，我是在定義人機協作的新美學。我能為公司提供 『極速的原型視覺化』 與 『具有情緒共鳴的 AI 行銷方案』。」
              </p>
            </div>
            <a href="#projects" className="group flex items-center gap-4 text-aurora-cyan font-mono text-sm uppercase tracking-widest">
              Explore Work <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Visual */}
        <div className="absolute right-0 top-0 h-full w-1/2 -z-10 opacity-40 md:opacity-100">
          <div className="relative h-full w-full">
            <img 
              src="https://picsum.photos/seed/digital-art/1000/1500" 
              alt="AI Collaboration" 
              className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-aurora-purple via-aurora-purple/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-8 md:px-24">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4">
            <span className="text-aurora-cyan font-mono text-xs tracking-widest uppercase">01 / Storytelling</span>
            <h2 className="text-5xl md:text-7xl font-serif italic">從畫筆到提示詞，<br />我的創意進化論</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 text-lg leading-relaxed text-white/70 font-light">
            <div className="space-y-6">
              <p>
                我原本對創作充滿熱愛，無論是繪畫、寫作還是攝影，都是我表達世界的方式。然而，過去我常受限於「技術門檻」或「產出速度」，好點子往往在繁瑣的執行過程中消磨殆盡。
              </p>
              <p>
                直到遇見了生成式 AI，我發現這不是取代，而是一場「創意大爆炸」。它讓我能跨越技術的鴻溝，直接與靈魂深處的意象對話。
              </p>
            </div>
            <div className="space-y-6">
              <p>
                我致力於解決「創意枯竭」與「執行效率」的矛盾。利用 Vibe Coding 的思維，我讓原本需要數週的流程，在幾小時內就躍然紙上。
              </p>
              <p className="text-white font-serif italic text-xl">
                「我想成為連結『人類靈感』與『機器算力』的橋樑，開發出能讓創作者更直覺表達情感的 AI 工作流。」
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-8 md:px-24 bg-white/5">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="flex justify-between items-end">
            <div className="space-y-4">
              <span className="text-aurora-cyan font-mono text-xs tracking-widest uppercase">02 / Capabilities</span>
              <h2 className="text-5xl md:text-7xl font-serif italic">能力展示</h2>
            </div>
            <div className="hidden md:block text-right text-white/40 font-mono text-xs uppercase tracking-widest">
              Selected Works<br />2024 - 2025
            </div>
          </div>

          <div className="grid gap-12">
            <ProjectCard 
              title="【虛擬品牌重塑計畫】"
              problem="一家傳統在地茶飲品牌想轉型，但缺乏預算拍攝高品質廣告。"
              solution="利用 Midjourney 生成品牌視覺大片，透過 Luma/Runway 賦予動態效果，最後由 Claude 生成 Z 世代社群文案。"
              result="僅用 3 天完成原本需要 1 個月的工作流，產出一套完整的品牌視覺提案。"
              image="https://picsum.photos/seed/tea-brand/1200/800"
              tags={["Midjourney", "Runway", "Claude", "Branding"]}
            />
            <ProjectCard 
              title="【情緒生成實驗：AI 詩意空間】"
              problem="數位內容往往缺乏「情緒溫度」，讀起來很冰冷。"
              solution="結合古典文學底蘊與 AI 圖像生成。輸入唐詩，讓 AI 解構其意象並生成對應的沉浸式場景。"
              result="創作出一系列「現代詩意」數位畫作，在社群獲得高互動，證明 AI 能精準捕捉人類細膩的情感。"
              image="https://picsum.photos/seed/poetry/1200/800"
              tags={["NLP", "Stable Diffusion", "Literature", "Art"]}
            />
          </div>
        </div>
      </section>

      {/* AI Chatbot Section */}
      <section id="muse" className="py-32 px-8 md:px-24">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <span className="text-aurora-cyan font-mono text-xs tracking-widest uppercase">03 / Interactive AI</span>
            <h2 className="text-5xl md:text-7xl font-serif italic">靈感編織</h2>
            <p className="text-white/60 max-w-xl mx-auto italic">
              輸入一個詞彙，讓 Muse Weaver 為你編織專屬的創意種子。
            </p>
          </div>
          <MuseWeaver />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-serif text-2xl italic">魏稑恩</span>
            <p className="text-white/40 text-xs font-mono uppercase tracking-widest">
              AI Creative Director & Digital Storytelling Engineer
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="p-3 glass rounded-full hover:text-aurora-cyan transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-3 glass rounded-full hover:text-aurora-cyan transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="p-3 glass rounded-full hover:text-aurora-cyan transition-colors"><Mail className="w-5 h-5" /></a>
          </div>

          <div className="text-white/40 text-[10px] font-mono uppercase tracking-widest">
            © 2026 Wei Lu-en. Built with AI & Vibe.
          </div>
        </div>
      </footer>
    </div>
  );
}
