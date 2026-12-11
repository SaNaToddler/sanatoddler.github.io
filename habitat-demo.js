(() => {
  'use strict';

  const hand = new Path2D('M 0 0 C 2 -2 6 -1 6 3 L 6 13 L 9 12 Q 12 11 13 14 Q 17 13 18 17 Q 22 16 23 21 L 23 26 Q 23 30 19 35 L 9 35 L 1 25 Q -4 19 -1 17 Q 1 15 6 20 L 0 5 Q -1 2 0 0 Z');

  function mount({room,ctx,speak,stopSpeaking,onState,ready,capture,practice,restore}) {
    const canvas = ctx.canvas;
    const caption = document.createElement('div');
    caption.className = 'habitat-demo-caption';
    caption.hidden = true;
    caption.setAttribute('role','status');
    room.append(caption);
    let current;

    function beginStep() {
      const step = current.steps[current.index];
      step.start?.();
      caption.textContent = step.text;
      current.captionEnds=performance.now()+(speak?.(step.text)??0)+160;
    }

    function stop() {
      if (!current) return false;
      const {snapshot} = current;
      current = null;
      restore(snapshot);
      caption.hidden = true;
      onState?.(false);
      stopSpeaking?.();
      return true;
    }

    function toggle(steps) {
      if (stop() || !ready()) return;
      const snapshot = capture();
      current = {steps,index:0,age:0,snapshot};
      practice();
      onState?.(true);
      caption.hidden = false;
      beginStep();
    }

    function tick(dt,world,elapsed=dt) {
      if (!current) {
        world(dt);
        return;
      }
      if(current.complete)return;
      const step = current.steps[current.index];
      const frameTime=Math.min(elapsed,.18);
      current.age += frameTime;
      step.move?.(Math.min(1,current.age/(step.length??2)));
      const demoTime=frameTime*(step.speed??2.61);
      const slices=Math.max(3,Math.ceil(demoTime/.027));
      for (let i=0;i<slices;i++) world(demoTime/slices);
      const minimum = current.age>=(step.length??2);
      if (minimum && performance.now()>=current.captionEnds && (!step.after || step.after() || current.age>=(step.limit??10))) {
        current.index++;
        current.age = 0;
        if (current.index>=current.steps.length) {
          current.complete=true;
          caption.textContent='Your turn! Tap anywhere to go back to your game.';
          speak?.(caption.textContent);
        } else beginStep();
      }
    }

    function draw() {
      const spot = current?.steps[current.index]?.point?.();
      if (!spot) return;
      // Keep the pointing finger in view near an edge.
      const {a,d} = ctx.getTransform(), width = canvas.width/a, height = canvas.height/d;
      ctx.save();
      ctx.translate(spot.x,spot.y);
      ctx.beginPath();
      ctx.arc(0,0,9+Math.sin(current.age*7)*2,0,Math.PI*2);
      ctx.strokeStyle = '#fff5be';
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.translate(spot.x>width-32?-5:4,spot.y>height-44?-2:4);
      ctx.scale(spot.x>width-32?-0.8:.8,spot.y>height-44?-.8:.8);
      ctx.shadowColor = '#17393b88';
      ctx.shadowBlur = 3;
      ctx.fillStyle = '#fff9de';
      ctx.fill(hand);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#246354';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 2;
      ctx.stroke(hand);
      ctx.restore();
    }

    function handOff(event) {
      if (!stop()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      canvas.focus({preventScroll:true});
    }

    canvas.addEventListener('pointerdown',handOff,true);
    document.addEventListener('click',event=>{if(event.isTrusted)handOff(event);},true);
    document.addEventListener('keydown',event=>{if(event.key==='Escape')handOff(event);},true);
    canvas.addEventListener('keydown',event => {
      if (!['Tab','Shift','Control','Alt','Meta'].includes(event.key)) handOff(event);
    },true);
    return {toggle,tick,draw,stop,get active(){return Boolean(current);}};
  }

  function slide(from,to,t) {
    return {x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t};
  }

  window.SaNaHabitatDemo = {mount,slide};
})();
