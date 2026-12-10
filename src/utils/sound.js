let sfxEnabled = true;
let audioCtx = null;
let lastHoverTime = 0;

export function setSfxEnabled(val) {
  sfxEnabled = val;
}

export function isSfxEnabled() {
  return sfxEnabled;
}

export function playClickSfx(type = 'tap') {
  if (!sfxEnabled) return;

  // Prevent rapid hover spam on About skill pills (80ms cooldown)
  if (type === 'hover') {
    const nowMs = Date.now();
    if (nowMs - lastHoverTime < 80) return;
    lastHoverTime = nowMs;
  }

  try {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()?.catch(() => {});
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    const isHover = type === 'hover';
    const startFreq = isHover ? 780 : type === 'open' ? 540 : 660;
    const peakGain = isHover ? 0.1 : 0.18; // Crisp tactile click without harshness

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(130, now + 0.036);

    gain.gain.setValueAtTime(peakGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);

    osc.start(now);
    osc.stop(now + 0.045);
  } catch (err) {
    // Fail silently if blocked by browser/device policy
  }
}
