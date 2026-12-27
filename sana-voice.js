
(() => {
  'use strict';

  const clips = window.SaNaVoiceClips;
  const silence = './voice-audio/silence-v1.mp3';
  const bytesPerSecond = 3000;
  const keyFor = text => String(text || '').trim().replace(/\s+/g,' ');
  function clipFor(key, locale) {
    const cue = locale && locale !== 'en-US' ? locale + '|' + key : key;
    return clips && Object.hasOwn(clips, cue) ? clips[cue] : null;
  }

  function duration(text, locale) {
    const key = keyFor(text);
    return clipFor(key,locale)?.[2] ?? Math.max(1100,key.split(' ').length*405+220);
  }

  function mount({audioContext,audible}) {
    const decoded = new Map();
    const packs = new Map();
    let source, media, mediaPlaying = false, mediaReady = false, mediaTimer, mediaAbort, native = false, sequence = 0;

    function load(name) {
      if(!packs.has(name)){
        packs.set(name,fetch('./voice-audio/'+name+'-v1.mp3').then(response=>{
          if(!response.ok)throw new Error('Voice audio unavailable');
          return response.arrayBuffer();
        }).catch(()=>{
          packs.delete(name);
          return null;
        }));
      }
      return packs.get(name);
    }

    function prime(name='feedback') {
      if(!audible())return;
      audioContext();
      if(!mediaReady&&!mediaPlaying&&typeof Audio==='function'){
        media ??= new Audio();
        media.src = silence;
        // A trusted tap prepares this element for devices without Web Audio.
        media.play().then(()=>{mediaReady=true;}).catch(()=>{});
      }
      if(clips)void load(name);
    }

    function stop() {
      sequence++;
      if(source){
        const current = source;
        source = null;
        try{current.stop();}catch{/* The cue may have already ended. */}
        current.disconnect();
      }
      mediaAbort?.abort();
      clearInterval(mediaTimer);
      if(mediaPlaying){media.pause();mediaPlaying=false;}
      if(native){
        native = false;
        try{window.speechSynthesis?.cancel();}catch{/* Speech is optional. */}
      }
    }

    function speakNative(text, locale) {
      try{
        const engine = window.speechSynthesis;
        if(!engine||!window.SpeechSynthesisUtterance)return;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = locale;
        utterance.rate = .86;
        utterance.volume = 1;
        const available = engine.getVoices();
        const local = available.find(voice=>voice.localService&&voice.lang.replace('_','-').toLowerCase()===locale.toLowerCase())
          || (locale==='en-US' ? available.find(voice=>voice.localService&&/^en[-_]/i.test(voice.lang)) : null);
        if(local)utterance.voice = local;
        engine.speak(utterance);
        native = true;
      }catch{/* Unavailable speech never blocks play. */}
    }

    function bytesFor([offset,size,,name]) {
      return load(name).then(bytes=>{
        if(!bytes||offset+size>bytes.byteLength)throw new Error('Voice clip unavailable');
        return bytes.slice(offset,offset+size);
      });
    }

    function waitForMedia(type,signal,ready) {
      if(ready())return Promise.resolve(true);
      return new Promise(resolve=>{
        const finish = ok=>{
          clearTimeout(timeout);
          media.removeEventListener(type,onReady);
          media.removeEventListener('error',cancel);
          signal.removeEventListener('abort',cancel);
          resolve(ok);
        };
        const onReady = ()=>{if(ready())finish(true);};
        const cancel = ()=>finish(false);
        const timeout = setTimeout(cancel,3600);
        signal.addEventListener('abort',cancel,{once:true});
        media.addEventListener('error',cancel,{once:true});
        media.addEventListener(type,onReady);
      });
    }

    async function speakMedia(key,[offset,size,,name],ticket,locale) {
      if(!media){speakNative(key,locale);return;}
      const url = new URL('./voice-audio/'+name+'-v1.mp3',location.href).href;
      const startAt = offset/bytesPerSecond, endAt = (offset+size)/bytesPerSecond-.055;
      mediaAbort = new AbortController();
      const {signal} = mediaAbort;
      mediaPlaying = true;
      try{
        if(media.src!==url){
          media.src = url;
          media.preload = 'auto';
          media.load();
        }
        if(!await waitForMedia('canplay',signal,()=>media.readyState>=3))throw new Error('Voice audio unavailable');
        // Wait for the media engine to finish its initial load before seeking a cue.
        let reached = false;
        for(let attempt=0;attempt<2&&!reached;attempt++){
          if(signal.aborted)return;
          media.currentTime = startAt;
          if(!await waitForMedia('seeked',signal,()=>!media.seeking))break;
          reached = Math.abs(media.currentTime-startAt)<.12;
        }
        if(!reached)throw new Error('Voice cue unavailable');
        if(signal.aborted||ticket!==sequence||!audible())return;
        await media.play();
        if(signal.aborted||ticket!==sequence)return;
        mediaTimer = setInterval(()=>{
          if(media.ended||media.currentTime>=endAt){
            clearInterval(mediaTimer);
            media.pause();
            mediaPlaying = false;
          }
        },25);
      }catch{
        if(ticket!==sequence||!audible())return;
        mediaPlaying = false;
        speakNative(key,locale);
      }
    }

    function speak(words, locale = 'en-US') {
      const key = keyFor(words);
      if(!key||!audible())return false;
      stop();
      const clip = clipFor(key,locale);
      if(!clip){speakNative(key,locale);return true;}
      const audio = audioContext();
      const ticket = sequence;
      if(!audio){speakMedia(key,clip,ticket,locale);return true;}
      const decodedKey = locale + '|' + key;
      if(!decoded.has(decodedKey)){
        decoded.set(decodedKey,bytesFor(clip).then(bytes=>audio.decodeAudioData(bytes)).catch(()=>{
          decoded.delete(decodedKey);
          return null;
        }));
        // Keep recent cues decoded for repeated games.
        if(decoded.size>24)decoded.delete(decoded.keys().next().value);
      }
      void decoded.get(decodedKey).then(buffer=>{
        if(ticket!==sequence||!audible())return;
        if(!buffer||audio.state!=='running'){speakMedia(key,clip,ticket,locale);return;}
        const node = audio.createBufferSource();
        const gain = audio.createGain();
        node.buffer = buffer;
        gain.gain.value = window.SaNaAudio.voiceGain(buffer);
        node.connect(gain);
        gain.connect(window.SaNaAudio.input());
        node.onended = ()=>{
          if(source===node)source = null;
          node.disconnect();
          gain.disconnect();
        };
        node.start();
        source = node;
      }).catch(()=>{
        if(ticket===sequence&&audible())speakMedia(key,clip,ticket,locale);
      });
      return true;
    }

    return {prime,speak,stop};
  }

  window.SaNaVoice = {mount,duration};
})();
