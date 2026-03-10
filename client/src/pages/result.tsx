import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { useQuizStore } from "@/lib/store";
import { Share2, RefreshCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function TypedText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, index + 1));
        index++;
        if (index > text.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayedText}</span>;
}

export default function Result() {
  const [_, setLocation] = useLocation();
  const result = useQuizStore(state => state.result);
  const reset = useQuizStore(state => state.reset);
  const { toast } = useToast();

  useEffect(() => {
    if (!result) {
      setLocation("/");
    }
  }, [result, setLocation]);

  if (!result) return null;

  const handleRestart = () => {
    reset();
    setLocation("/");
  };

  const handleShare = async () => {
    const text = `I got "${result.title}" on the Horror Movie Survival Quiz! Would you survive?`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Horror Survival Quiz',
          text: text,
          url: window.location.origin,
        });
      } catch (err) {
        // user cancelled or not supported
      }
    } else {
      await navigator.clipboard.writeText(text + " " + window.location.origin);
      toast({
        title: "Copied to clipboard!",
        description: "Share your fate with your friends.",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fog-container opacity-50"></div>
      <div className="vignette"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="max-w-3xl w-full z-10 bg-card/60 backdrop-blur-xl border border-primary/20 p-8 md:p-12 rounded-3xl shadow-[0_0_50px_hsl(var(--primary)/0.15)] text-center relative"
      >
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1 }}
           className="text-sm md:text-lg font-bold text-muted-foreground uppercase tracking-widest mb-4"
        >
          Your Fate:
        </motion.div>

        <motion.h1 
          className="text-4xl md:text-6xl font-black text-primary text-glow mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2, type: "spring" }}
        >
          {result.title}
        </motion.h1>

        <motion.div 
          className="space-y-6 mb-10 text-left md:text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <div>
            <h3 className="text-lg text-muted-foreground font-semibold mb-3 uppercase tracking-wide">Your Story:</h3>
            <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed italic">
              "<TypedText text={result.storyDescription || result.description || ""} delay={2200} />"
            </p>
          </div>
          
          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
            <h3 className="text-lg text-primary font-bold mb-2">Cause of Death:</h3>
            <p className="text-base text-muted-foreground font-medium">
              <TypedText text={result.causeOfDeath || ""} delay={2200 + ((result.storyDescription || result.description || "").length * 30)} />
            </p>
          </div>

          <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/10">
            <h3 className="text-lg text-secondary font-bold mb-1">Final Advice:</h3>
            <p className="text-lg text-muted-foreground italic">
              "{result.advice}"
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.2 }}
        >
          <button
            onClick={handleShare}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground font-bold transition-all duration-300"
          >
            <Share2 size={20} />
            Share Result
          </button>
          <button
            onClick={handleRestart}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold transition-all duration-300 box-glow"
          >
            <RefreshCcw size={20} />
            Restart Quiz
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
