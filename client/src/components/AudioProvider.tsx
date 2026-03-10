import { useEffect } from 'react';
import { playThud } from '@/lib/audio';

/**
 * Ensures audio plays on EVERY click globally as requested.
 * Also handles initial AudioContext resumption.
 */
export function AudioProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Don't play double sounds if they hit a button that explicitly calls it,
      // but the prompt says "every click should have sound".
      // We'll attach it globally to fulfill this strictly.
      
      // Attempt to only play thud if it's an interactive element or just generally
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, input, [role="button"]');
      
      if (isInteractive) {
         playThud();
      } else {
         // Even on empty space, give a subtle thud for atmosphere
         playThud(); 
      }
    };

    document.addEventListener('click', handleGlobalClick);
    
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return <>{children}</>;
}
