import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useQuizStore } from "@/lib/store";
import { questionsPool, shuffle } from "@/lib/quiz-data";
import { audioSystem } from "@/lib/audio";

export default function Home() {
  const [_, setLocation] = useLocation();
  const reset = useQuizStore(state => state.reset);
  const setQuestions = useQuizStore(state => state.setQuestions);

  const handleStart = () => {
    // Play thud handled by global listener
    audioSystem.init(); // ensure context
    
    reset();
    const shuffled = shuffle(questionsPool);
    setQuestions(shuffled.slice(0, 7)); // Select 7 unique random questions
    
    setTimeout(() => {
      setLocation("/quiz");
    }, 400); // slight delay for animation
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-background via-background to-black z-0"></div>
      <div className="fog-container"></div>
      <div className="vignette"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 text-center max-w-4xl mx-auto"
      >
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-primary mb-6 text-glow tracking-widest"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          HOW WOULD YOU DIE<br/>IN A HORROR MOVIE?
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Every horror movie has victims. <br/>
          Answer the questions and discover your fate.
        </motion.p>

        <motion.button
          onClick={handleStart}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(var(--primary)/0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 text-xl md:text-2xl font-bold rounded-full bg-primary/10 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 backdrop-blur-sm box-glow uppercase tracking-widest"
        >
          Start The Quiz
        </motion.button>
      </motion.div>
    </div>
  );
}
