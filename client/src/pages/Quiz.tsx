import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getRandomQuestions, type Question, type Category } from "@/data/quiz";

export default function Quiz() {
  const [_, setLocation] = useLocation();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Category[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Pick 7 random questions on mount
    setQuestions(getRandomQuestions(7));
  }, []);

  const handleAnswer = (category: Category) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    const newAnswers = [...answers, category];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentIndex < 6) {
        setCurrentIndex(prev => prev + 1);
        setIsTransitioning(false);
      } else {
        // Quiz complete, pass answers via localStorage (simple state passing)
        sessionStorage.setItem('quizAnswers', JSON.stringify(newAnswers));
        setLocation("/result");
      }
    }, 600); // Wait briefly to show click effect
  };

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];
  const progressPercent = Math.round((currentIndex / 7) * 100);

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-24 pb-12 px-4 scanlines">
      <FogBackground />
      
      <div className="w-full max-w-3xl z-10 space-y-12">
        {/* Progress Header */}
        <div className="space-y-4 text-center">
          <h2 className="text-xl font-mono tracking-widest text-muted-foreground uppercase">
            Question {currentIndex + 1} of 7
          </h2>
          <div className="relative h-2 w-full bg-secondary overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
          <p className="text-sm text-muted-foreground font-mono">{progressPercent}% complete</p>
        </div>

        {/* Question Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center space-y-12"
          >
            <h3 className="text-3xl md:text-5xl font-display text-center leading-tight">
              {currentQuestion.text}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {currentQuestion.answers.map((answer, idx) => (
                <Button
                  key={idx}
                  onClick={() => handleAnswer(answer.category)}
                  disabled={isTransitioning}
                  className="glow-effect h-auto min-h-[80px] p-6 text-lg whitespace-normal text-left justify-start items-center bg-card border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 rounded-none group"
                  variant="outline"
                >
                  <span className="text-primary mr-4 font-display font-bold text-xl group-hover:scale-125 transition-transform">
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span className="text-foreground/90 font-sans leading-snug">
                    {answer.text}
                  </span>
                </Button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
