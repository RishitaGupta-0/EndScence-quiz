import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [_, setLocation] = useLocation();

  const handleStart = () => {
    setLocation("/quiz");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden scanlines">
      <FogBackground />
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center max-w-4xl text-center space-y-12"
      >
        <div className="space-y-6">
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-primary tracking-tighter drop-shadow-[0_0_15px_rgba(200,0,0,0.5)]"
          >
            HOW WOULD YOU DIE<br/>
            <span className="text-foreground">IN A HORROR MOVIE?</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto italic"
          >
            "Every horror movie has victims. Answer the questions and discover your fate."
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <Button 
            onClick={handleStart}
            size="lg"
            className="glow-effect group relative text-xl px-12 py-8 rounded-none border border-primary/50 bg-background hover:bg-primary/10 text-primary hover:text-primary shadow-2xl transition-all duration-300"
          >
            <span className="relative z-10 font-bold tracking-widest">START THE QUIZ</span>
            <div className="absolute inset-0 border border-primary opacity-0 scale-110 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500"></div>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
