(() => {
  'use strict';

  let context = null;
  let master = null;

  function getContext() {
    if (context) return context;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = 1.5;

    // Lift quiet speech and effects, control louder signals, and retain peak headroom.
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -10;
    compressor.knee.value = 10;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.16;

    const limiter = context.createWaveShaper();
    const curve = new Float32Array(4097);
    for (let i = 0; i < curve.length; i++) {
      const sample = 2 * i / (curve.length - 1) - 1;
      const magnitude = Math.abs(sample);
      curve[i] = Math.sign(sample) * (magnitude <= 0.85 ? magnitude : 0.85 + 0.12 * Math.tanh((magnitude - 0.85) / 0.12));
    }
    limiter.curve = curve;
    master.connect(compressor);
    compressor.connect(limiter);
    limiter.connect(context.destination);
    return context;
  }

  function input() {
    return master;
  }

  // Measure speech in 20 ms windows so pauses and leading silence do not inflate gain.
  function voiceGain(buffer) {
    const samples = buffer.getChannelData(0);
    const windowSize = Math.max(1, Math.round(buffer.sampleRate * 0.02));
    const levels = [];
    let loudest = 0;
    let peak = 0;
    for (let start = 0; start < samples.length; start += windowSize) {
      const end = Math.min(start + windowSize, samples.length);
      let energy = 0;
      for (let i = start; i < end; i++) {
        const sample = samples[i];
        energy += sample * sample;
        peak = Math.max(peak, Math.abs(sample));
      }
      const rms = Math.sqrt(energy / (end - start));
      levels.push(rms);
      loudest = Math.max(loudest, rms);
    }
    const active = levels.filter(level => level > Math.max(0.0005, loudest * 0.1));
    if (!active.length || !peak) return 1;
    const rms = Math.sqrt(active.reduce((sum, level) => sum + level * level, 0) / active.length);
    // Float-domain peaks may exceed unity before the shared compressor and limiter.
    return Math.min(2.4, 0.21 / rms, 1.4 / peak);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && context?.state === 'running') context.suspend().catch(() => {});
  });

  window.SaNaAudio = {getContext, input, voiceGain};
})();
