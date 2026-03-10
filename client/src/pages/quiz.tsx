import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useQuizStore } from "@/lib/store";
import { Answer, calculateResult } from "@/lib/quiz-data";
import { audioSystem } from "@/lib/audio";

const suspensePhrases = [
  "Analyzing your survival chances...",
  "Scanning horror movie survival patterns...",
  "Calculating your fate...",
  "The monster is getting closer..."
];

export default function Quiz() {
  const [_, setLocation] = useLocation();
  const { questions, addAnswer, answers, setResult } = useQuizStore();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [suspenseText, setSuspenseText] = useState(suspensePhrases[0]);

  // Redirect if no questions (e.g., user refreshed page)
  useEffect(() => {
    if (questions.length === 0) {
      setLocation("/");
    }
  }, [questions, setLocation]);

  // Suspense logic
  useEffect(() => {
    if (isCalculating) {
      let step = 0;
      const interval = setInterval(() => {
        step++;
        if (step < suspensePhrases.length) {
          setSuspenseText(suspensePhrases[step]);
        }
      }, 700);

      const timer = setTimeout(() => {
        const finalResult = calculateResult(answers);
        setResult(finalResult);
        audioSystem.playScream();
        setLocation("/result");
      }, 2800);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [isCalculating, answers, setResult, setLocation]);

  if (questions.length === 0) return null;

  const handleAnswer = (answer: Answer) => {
    addAnswer(answer);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsCalculating(true);
    }
  };

  const progressPercentage = Math.round((currentIndex / questions.length) * 100);
  const currentQuestion = questions[currentIndex];

  if (isCalculating) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col px-4 bg-background z-20 relative">
        <div className="vignette"></div>
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin mb-8 shadow-[0_0_15px_hsl(var(--primary))]"
        />
        <motion.h2 
          key={suspenseText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-2xl md:text-3xl text-primary font-bold text-center text-glow"
        >
          {suspenseText}
        </motion.h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <div className="fog-container"></div>
      <div className="vignette"></div>

      <div className="w-full max-w-3xl z-10">
        {/* Progress Header */}
        <div className="mb-8 w-full">
          <div className="flex justify-between items-end mb-4">
            <span className="text-xl text-muted-foreground font-semibold">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="text-xl font-bold text-primary">{progressPercentage}% Complete</span>
          </div>
          <div className="w-full h-3 bg-secondary rounded-full overflow-hidden border border-border/50 shadow-inner">
            <motion.div 
              className="h-full bg-primary box-glow"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Question Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-card/50 backdrop-blur-lg border border-border/50 p-8 md:p-12 rounded-2xl shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10 leading-tight">
              {currentQuestion.text}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.answers.map((answer, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.02, backgroundColor: "hsl(var(--primary)/0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(answer)}
                  className="interactive text-left p-6 rounded-xl border-2 border-border/50 text-foreground hover:border-primary hover:text-primary transition-colors text-lg md:text-xl font-medium shadow-sm hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] bg-background/40"
                >
                  {answer.text}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
