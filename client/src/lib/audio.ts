class AudioSystem {
  private ctx: AudioContext | null = null;

  public init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playThud() {
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    
    // Low frequency oscillator for the thud
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'sine';
    
    // Frequency drops rapidly from 150Hz to 40Hz
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.1);

    // Gain (volume) envelope: immediate attack, quick decay
    gainNode.gain.setValueAtTime(0, t);
    gainNode.gain.linearRampToValueAtTime(0.8, t + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.3);
  }

  public playScream() {
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const duration = 2.5;

    // Carrier oscillator
    const osc = this.ctx.createOscillator();
    const mod = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const mainGain = this.ctx.createGain();

    osc.type = 'sawtooth';
    
    // Base frequency sweeping up then down
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.linearRampToValueAtTime(1200, t + 0.3);
    osc.frequency.exponentialRampToValueAtTime(300, t + duration);

    // Modulator for the harsh/screaming timbre
    mod.type = 'square';
    mod.frequency.setValueAtTime(50, t);
    mod.frequency.linearRampToValueAtTime(120, t + duration);

    modGain.gain.setValueAtTime(300, t);
    modGain.gain.linearRampToValueAtTime(50, t + duration);

    mod.connect(modGain);
    modGain.connect(osc.frequency);

    // Volume envelope
    mainGain.gain.setValueAtTime(0, t);
    mainGain.gain.linearRampToValueAtTime(0.7, t + 0.1); // Fast attack
    mainGain.gain.linearRampToValueAtTime(0.5, t + 0.5); // Sustain
    mainGain.gain.exponentialRampToValueAtTime(0.001, t + duration); // Fade out

    osc.connect(mainGain);
    mainGain.connect(this.ctx.destination);

    osc.start(t);
    mod.start(t);
    osc.stop(t + duration);
    mod.stop(t + duration);
  }
}

export const audioSystem = new AudioSystem();
