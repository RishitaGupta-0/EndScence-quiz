import { useEffect } from 'react';
import { audioSystem } from '@/lib/audio';

// This component silently attaches global click listeners to synthesize audio
export function AudioListener() {
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      audioSystem.playThud();
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return null;
}
