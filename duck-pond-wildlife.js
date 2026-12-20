(() => {
  'use strict';

  const artwork = {
    ...Object.fromEntries(['finch-perch','finch-up','finch-down','finch-front','crane-watch','crane-fish','crane-bend','farm-tree']
      .map(name => [name, './duck-pond-art/' + name + '.webp'])),
    'crane-flight-sheet':'./duck-pond-art/crane-flight-v541.png',
    fish:'./game-book-art/v380/jump-and-move/stream-fish.webp',
    bee:'./game-book-art/v376/jump-and-move/honeybee.webp',
    shrub:'./game-book-art/v376/jump-and-move/flowering-shrub.webp',
    coral:'./game-book-art/v375/jump-and-move/flowers-coral.webp',
    gold:'./game-book-art/v375/jump-and-move/flowers-gold.webp',
    orchid:'./game-book-art/v375/jump-and-move/flowers-orchid.webp',
    blue:'./game-book-art/v375/jump-and-move/butterfly-blue.webp',
    amber:'./game-book-art/v375/jump-and-move/butterfly-amber.webp'
  };
  const flowersAt = [
    [.10,.84,'orchid'], [.19,.92,'gold'], [.31,.82,'shrub'], [.37,.94,'coral'],
    [.50,.75,'gold'], [.57,.67,'orchid'], [.65,.87,'coral'], [.78,.76,'shrub'],
    [.90,.91,'orchid'], [.96,.70,'gold'], [.49,.52,'coral'], [.73,.57,'gold'],
    [.84,.46,'coral'], [.25,.55,'gold'], [.98,.48,'orchid']
  ];
  const landscapeHomes = [[.55,.46,false],[.86,.59,true]];
  const portraitHomes = [[.70,.40,true],[.88,.55,true]];
  const treeAnchor = .34, branchX = .49, branchHeight = .525, birdAnchor = .43;
  const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
  const mix = (a,b,t) => a + (b-a)*t;
  const ease = t => t*t*(3-2*t);
  const period = Math.PI*2;

  function mount({ctx,habitat={}}) {
    let art, width, height, shortEdge, waterline, inset, field;
    let flowers = [], trees = [], scenery = [], lanes = [], craneBanks = [];
    let elapsed = 0, flights = [null,null], craneClock = 0, craneFlight = null;
    const hitMasks = {};
    let craneBank = null, craneWalk = null, craneHome = null, craneRestUntil = 0;

    async function load() {
      if (art) return;
      const entries = await Promise.all(Object.entries(artwork).map(async ([name,url]) => {
        const img = new Image();
        img.src = url;
        await img.decode();
        return [name,img];
      }));
      art = Object.fromEntries(entries);
      // The two generated wing poses share the same body anchor and scale.
      const sheet = art['crane-flight-sheet'];
      for (const [index,name] of ['crane-up','crane-down'].entries()) {
        const frame = document.createElement('canvas');
        frame.width = sheet.width / 2;
        frame.height = sheet.height;
        frame.getContext('2d').drawImage(sheet,index*frame.width,0,frame.width,frame.height,0,0,frame.width,frame.height);
        art[name] = frame;
      }
      for (const name of ['crane-watch','crane-bend','crane-fish','finch-perch']) {
        const img = art[name], mask = document.createElement('canvas');
        mask.width = img.width;
        mask.height = img.height;
        const paint = mask.getContext('2d',{willReadFrequently:true});
        paint.drawImage(img,0,0);
        hitMasks[name] = paint.getImageData(0,0,mask.width,mask.height);
      }
    }

    function sprite(name,x,y,w,{flip=false,anchor=.5,base=1,alpha=1,spread=1,angle=0}={}) {
      const img = art[name];
      const h = w * img.height / img.width;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.scale(flip ? -spread : spread,1);
      ctx.globalAlpha *= alpha;
      ctx.drawImage(img,-w*anchor,-h*base,w,h);
      ctx.restore();
    }

    function planting(x,y,minX,maxX,inWater,clearance,fallbackY) {
      for (const offset of [0,.055,.11,.165,.22,-.065,-.13,-.195]) {
        const candidate = clamp(x+width*offset,minX,maxX);
        if (!inWater(candidate,y) && !inWater(candidate-clearance,y)) return {x:candidate,y};
      }
      return {x:clamp(x,minX,maxX),y:Math.max(y,fallbackY)};
    }

    function resize({w,h,pond,projection,inWater,motherWidth,waterRegions}) {
      if (!art) return;
      width = w;
      height = h;
      shortEdge = Math.min(w,h);
      waterline = pond;
      field = projection;
      inset = clamp(shortEdge*.014,5,12);
      flowers = (habitat.flowers??flowersAt).map(([u,v,name],i) => {
        const size = clamp(shortEdge * (.066 + (i%4)*.015),24,78) * (v>.78 ? 1.12 : .88) * (habitat.flowerScale??1);
        const margin = size*.42;
        return {...planting(width*u,height*v,margin,width-margin,inWater,margin*.25,height*.95),name,size};
      });
      const treeWidth = clamp(shortEdge*(habitat.treeScale??.51),habitat.minTree??96,Math.min(410,width*.69));
      const homes = habitat.homes?.(w,h) ?? (width < height*.90 ? portraitHomes : landscapeHomes);
      trees = homes.map(([u,v,flip],i) => {
        const size = treeWidth * (i === 0 ? 1 : .86);
        const treeHeight = size*art['farm-tree'].height/art['farm-tree'].width;
        const birdWidth = motherWidth * (habitat.birdScale??(i === 0 ? 1.25 : 1.20));
        const birdHeight = birdWidth*art['finch-perch'].height/art['finch-perch'].width;
        const branchOffset = (flip ? -1 : 1)*size*branchX;
        const left = flip ? 1-treeAnchor : treeAnchor;
        const birdLeft = flip ? 1-birdAnchor : birdAnchor;
        const minX = inset+Math.max(size*left,birdWidth*birdLeft-branchOffset);
        const maxX = width-inset-Math.max(size*(1-left),birdWidth*(1-birdLeft)+branchOffset);
        const trunkY = Math.max(height*v,treeHeight+inset,treeHeight*branchHeight+birdHeight+inset);
        const {x,y} = planting(width*u,trunkY,minX,maxX,inWater,inset,height*.82);
        const perch = {
          x:x+branchOffset,
          y:y-treeHeight*branchHeight,
          size:birdWidth,
          height:birdHeight
        };
        return {x,y,size,flip,perch};
      });
      scenery = [...flowers,...trees].sort((a,b) => a.y-b.y);

      lanes = [];
      craneBanks = [];
      craneBank = null;
      craneWalk = null;
      craneHome = null;
      if (waterRegions) {
        const banksByRegion = waterRegions.map(()=>[]);
        for (const [index,area] of waterRegions.entries()) {
          for (const offset of [-.45,0,.43]) {
            const halfWidth = area.rx*Math.sqrt(1-offset*offset);
            const margin = Math.min(inset,halfWidth*.14);
            const y = area.y+area.ry*offset;
            lanes.push({left:area.x-halfWidth+margin,right:area.x+halfWidth-margin,y});
            if (area.x+halfWidth<width-shortEdge*.095) banksByRegion[index].push({x:area.x+halfWidth,y});
          }
        }
        const preferred = habitat.cranePond?.(w,h) ?? 0;
        craneBanks = banksByRegion[preferred]?.length ? banksByRegion[preferred] : banksByRegion.find(banks=>banks.length)??[];
        return;
      }
      for (const sourceY of [.40,.45,.50,.535,.57,.60,.63,.66,.70,.74]) {
        const y = field.y + field.h*sourceY;
        if (y < height*.18 || y > height*.90) continue;
        const samples = [];
        for (let x = inset; x < width-inset; x += inset*.65) {
          if (inWater(x,y)) samples.push(x);
        }
        const left = samples[0], right = samples.at(-1);
        if (right - left > inset*4) {
          lanes.push({left:left+inset,right:right-inset,y});
          if (right < width-shortEdge*.095) craneBanks.push({x:right,y});
        }
      }
    }

    function drawFish() {
      if (!lanes.length) return;
      const size = clamp(shortEdge*.077,24,63)*(habitat.fishScale??1);
      ctx.save();
      ctx.clip(waterline);
      for (let i = 0; i < 8; i++) {
        const lane = lanes[Math.floor(i*lanes.length/8)];
        const angle = elapsed*(.57+(i%3)*.17)+i*1.77;
        const x = mix(lane.left,lane.right,.5+Math.sin(angle)*.40);
        const y = lane.y+Math.sin(angle*1.8)*inset*.42;
        const goingLeft = Math.cos(angle)<0;
        ctx.strokeStyle = 'rgba(209,244,252,.29)';
        ctx.lineWidth = Math.max(1,shortEdge*.002);
        ctx.beginPath();
        const tail = goingLeft ? size*.46 : -size*.46;
        ctx.ellipse(x+tail,y,size*.22,size*.072,0,0,period);
        ctx.stroke();
        sprite('fish',x,y,size*(1+(i%3)*.11),{flip:goingLeft,alpha:.69,base:.48,angle:Math.sin(angle*3)*.045});
      }
      ctx.restore();
    }

    function cranePose() {
      if (!craneBanks.length) return null;
      const phase = craneClock % 7.6;
      const size = clamp(shortEdge*.20,58,144)*(habitat.craneScale??1);
      const middle = craneBank ?? Math.floor(craneBanks.length*(width<height*.9 ? .90 : .43));
      const bank = craneBanks[middle];
      const next = craneBanks[Math.min(middle+1,craneBanks.length-1)];
      const step = phase < 2.5 ? ease(phase/2.5) : phase < 5.6 ? 1 : 1-ease((phase-5.6)/2);
      let x = mix(bank.x,next.x,step) + size*.25;
      let y = mix(bank.y,next.y,step);
      if (craneWalk) {
        const t=ease(clamp((elapsed-craneWalk.start)/.85,0,1));
        x=mix(craneWalk.x,x,t);y=mix(craneWalk.y,y,t);
      }
      const strike = phase >= 3.45 && phase < 4.18;
      const watching = phase < 2.5 || phase >= 4.65;
      const name = strike ? 'crane-fish' : watching ? 'crane-watch' : 'crane-bend';
      const h = size*(strike ? .98 : watching ? 1.45 : 1.19);
      const w = h * art[name].width / art[name].height;
      const anchor = strike ? .48 : .5;
      // Bill tips in the original transparent artwork, measured from its top left.
      const beak = {x:x+w*((strike ? .16 : .015)-anchor),y:y-h*(strike ? .055 : .885)};
      const strikeHeight=size*.98,strikeWidth=strikeHeight*art['crane-fish'].width/art['crane-fish'].height;
      const waterBeak={x:x+strikeWidth*(.16-.48),y:y-strikeHeight*.055};
      return {phase,size,x,y,w,h,name,anchor,beak,waterBeak};
    }

    function avoidDucks(ducks) {
      if (craneFlight!==null || craneWalk || elapsed<craneRestUntil) return;
      const pose=cranePose();
      if (!pose || pose.phase>=2.5&&pose.phase<5.6) return;
      const h=pose.size*1.45,w=h*art['crane-watch'].width/art['crane-watch'].height;
      const score=(x,y)=>ducks.reduce((sum,duck)=>{
        const overlapX=Math.max(0,Math.min(x+w/2,duck.x+duck.w/2)-Math.max(x-w/2,duck.x-duck.w/2));
        const overlapY=Math.max(0,Math.min(y,duck.y)-Math.max(y-h,duck.y-duck.h));
        return sum+overlapX*overlapY/(w*h);
      },0);
      const current=score(pose.x,pose.y);
      if (current<.12) return;
      let best=-1,bestScore=current;
      for (const [index,bank] of craneBanks.entries()) {
        const value=score(bank.x+pose.size*.25,bank.y);
        if(value<bestScore-.08){best=index;bestScore=value;}
      }
      if(best<0)return;
      craneWalk={x:pose.x,y:pose.y,start:elapsed};
      craneBank=best;
      craneClock=0;
    }
    function drawCrane() {
      if (craneFlight !== null) return;
      const crane = cranePose();
      if (!crane) return;
      const {phase,size,x,y,w,name,anchor,beak,waterBeak} = crane;
      // A fish actually swims to the bill, then leaves the water in the crane's
      // mouth. The crane raises its head and swallows it before fishing again.
      if (phase >= 2.55 && phase < 3.78) {
        const approach = ease(clamp((phase-2.55)/1.23,0,1));
        const fishX = waterBeak.x-size*.80*(1-approach);
        const fishY = waterBeak.y+Math.sin(phase*14)*inset*.18*(1-approach);
        ctx.save();
        ctx.clip(waterline);
        sprite('fish',fishX,fishY,size*.37,{alpha:.82,base:.5});
        ctx.restore();
      }
      if (phase >= 3.55 && phase < 4.55) {
        const t = phase-3.55;
        ctx.save();
        ctx.clip(waterline);
        ctx.strokeStyle = 'rgba(233,252,255,'+((1-t)*.83)+')';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(waterBeak.x,waterBeak.y,4+t*size*.23,2+t*size*.075,0,0,period);
        ctx.stroke();
        ctx.restore();
      }
      sprite(name,x,y,w,{anchor,angle:phase>=5.6 ? Math.sin(phase*3)*.015 : 0});
      if (phase >= 3.78 && phase < 5.48) {
        const swallowed = ease(clamp((phase-5.02)/.46,0,1));
        const fishWidth = size*.37*(1-swallowed);
        if (fishWidth>1) sprite('fish',beak.x,beak.y+fishWidth*.20,fishWidth,
          {base:.5,angle:Math.PI*.53,alpha:1-swallowed*.45});
      }
    }

    function craneFlightPose() {
      const home = craneHome??cranePose();
      if (!home || craneFlight === null) return null;
      const t = elapsed-craneFlight;
      const size = Math.min(home.size*2.35,width*.68,height*.49);
      const cx = width*.5, cy = clamp(height*.36,size*.55+inset,height-size*.45-inset);
      const rx = Math.max(0,Math.min(width*.30,(width-size)/2-inset));
      const ry = Math.max(0,Math.min(height*.15,cy-size*.55-inset,height-cy-size*.45-inset));
      const startAngle = home.x<cx ? Math.PI : 0;
      const loopStart = {x:cx+rx*Math.cos(startAngle),y:cy};
      const homeY = home.y-home.h*.52;
      const name = Math.floor(t*7)%2 ? 'crane-up' : 'crane-down';
      if (t < 1.1) {
        const p = ease(t/1.1);
        return {name,x:mix(home.x,loopStart.x,p),y:mix(homeY,loopStart.y,p),
          size:mix(home.w*1.35,size,p),flip:loopStart.x>home.x,base:.55};
      }
      if (t < 5.3) {
        const angle = startAngle+(t-1.1)/4.2*period;
        return {name,x:cx+rx*Math.cos(angle),y:cy+ry*Math.sin(angle),size,
          flip:-Math.sin(angle)>0,base:.55,angle:Math.cos(angle)*.09};
      }
      const p = ease(clamp((t-5.3)/1.3,0,1));
      return {name,x:mix(loopStart.x,home.x,p),y:mix(loopStart.y,homeY,p),
        size:mix(size,home.w*1.35,p),flip:home.x>loopStart.x,base:.55};
    }
    function drawTrees() {
      for (const item of trees) sprite('farm-tree',item.x,item.y,item.size,{flip:item.flip,anchor:treeAnchor});
    }

    function drawGround() {
      if (!field) return;
      drawFish();
      for (const item of scenery) {
        if (item.perch) {
          if (!habitat.treesBehind) sprite('farm-tree',item.x,item.y,item.size,{flip:item.flip,anchor:treeAnchor});
        }
        else sprite(item.name,item.x,item.y,item.size);
      }
      drawCrane();
    }

    function drawPollinators() {
      const beeSize = clamp(shortEdge*.036,15,31);
      for (let i = 0; i < 4; i++) {
        const cycle = elapsed/5.6+i*2.4;
        const stop = Math.floor(cycle);
        const a = flowers[(stop*3+i)%flowers.length];
        const b = flowers[((stop+1)*3+i)%flowers.length];
        const transition = clamp((cycle%1-.55)/.45,0,1);
        const t = ease(transition);
        const x = mix(a.x,b.x,t) + Math.sin(elapsed*5.4+i)*a.size*.13;
        const y = mix(a.y-a.size*.68,b.y-b.size*.68,t) + Math.cos(elapsed*4.8+i)*a.size*.13 - Math.sin(Math.PI*t)*shortEdge*.08;
        sprite('bee',x,y,beeSize,{flip:b.x<a.x&&transition>0,base:.5,angle:Math.sin(elapsed*31)*.10});
      }
      for (let i = 0; i < 5; i++) {
        const t = elapsed*(.46+i*.039)+i*1.53;
        const x = width*(.50+Math.sin(t)*.43);
        const y = height*(.55+(i%3-1)*.13+Math.sin(t*.81+i)*.13);
        const size = clamp(shortEdge*.062,21,51);
        const spread = .44+.56*Math.abs(Math.sin(elapsed*21+i));
        sprite(i%2 ? 'amber' : 'blue',x,y,size,{spread,base:.5,angle:Math.cos(t)*.34});
      }
    }

    function flightPosition(tree,i) {
      const home = tree.perch, started = flights[i];
      if (started === null) return {...home,name:'finch-perch',base:1,flip:tree.flip,anchor:birdAnchor};
      const t = elapsed-started;
      const side = i===0 ? 1 : -1;
      const outside = side > 0 ? width+home.size*1.4 : -home.size*1.4;
      const k = (from,to) => ease(clamp((t-from)/(to-from),0,1));
      const wing = Math.floor(t*12)%2 ? 'finch-up' : 'finch-down';
      if (t < .85) {
        const p = k(0,.85);
        return {x:mix(home.x,width*(.5+side*.22),p),y:mix(home.y,height*.22,p)-Math.sin(Math.PI*p)*shortEdge*.075,
          size:home.size*1.23,name:wing,flip:home.x<width*(.5+side*.22),base:.53};
      }
      if (t < 3.6) {
        const p = (t-.85)/2.75*period;
        return {x:width*(.50+side*.22*Math.cos(p)),y:height*(.34+.12*Math.sin(p-Math.PI/2)),
          size:home.size*1.23,name:wing,flip:-side*Math.sin(p)>0,base:.53};
      }
      const front = clamp(Math.max(home.size*1.64,shortEdge*.52),82,Math.min(408,width*.77));
      if (t < 5.1) {
        const p = k(3.6,5.1);
        return {x:mix(width*(.5+side*.22),width*.5,p),y:mix(height*.22,height*.47,p),
          size:mix(home.size*1.23,front,p),name:'finch-front',base:.5,spread:.9+.1*Math.sin(t*21)};
      }
      if (t < 6.85) {
        const p = k(5.1,6.85);
        return {x:mix(width*.5,outside,p),y:mix(height*.47,height*.19,p),
          size:mix(front,home.size*.60,p),name:t<5.27?'finch-front':wing,flip:side>0,base:.5,
          angle:-side*Math.sin(Math.PI*p)*.21};
      }
      if (t < 8.05) return null;
      const p = k(8.05,9.75);
      return {x:mix(outside,home.x,p),y:mix(height*.19,home.y,p)-Math.sin(Math.PI*p)*shortEdge*.10,
        size:mix(home.size*.6,home.size,p),name:wing,flip:side<0,base:mix(.5,1,p),anchor:mix(.5,birdAnchor,p)};
    }

    function drawAir() {
      if (!field) return;
      drawPollinators();
      const crane = craneFlightPose();
      if (crane) sprite(crane.name,crane.x,crane.y,crane.size,crane);
      trees.slice(0,flights.length).forEach((tree,i) => {
        const bird = flightPosition(tree,i);
        if (bird) sprite(bird.name,bird.x,bird.y,bird.size,bird);
      });
    }

    function visibleHit(name,p,x,y,w,h,anchor,flip=false) {
      const mask=hitMasks[name];
      const opaque=(px,py)=>{
        const localX=(px-x)*(flip?-1:1)+w*anchor;
        const u=Math.floor(localX*mask.width/w),v=Math.floor((py-y+h)*mask.height/h);
        return u>=0&&u<mask.width&&v>=0&&v<mask.height&&mask.data[(v*mask.width+u)*4+3]>70;
      };
      return [[0,0],[4,0],[-4,0],[0,4],[0,-4]].some(([dx,dy])=>opaque(p.x+dx,p.y+dy));
    }
    function tap(p,{crane=true,precise=false}={}) {
      const selected = trees.findIndex(({perch,flip},i) => {
        if (i>=flights.length || flights[i] !== null) return false;
        const x = (p.x-perch.x)*(flip ? -1 : 1);
        return x >= -perch.size*birdAnchor-6 && x <= perch.size*(1-birdAnchor)+6 &&
          p.y >= perch.y-perch.height-6 && p.y <= perch.y+7 &&
          (!precise||visibleHit('finch-perch',p,perch.x,perch.y,perch.size,perch.height,birdAnchor,flip));
      });
      if (selected >= 0) {
        flights[selected] = elapsed;
        return 'finch';
      }
      if (!crane || craneFlight !== null) return false;
      const pose = cranePose();
      if (!pose) return false;
      const padding = Math.max(10,(48-pose.w)/2);
      if (p.x<pose.x-pose.w*pose.anchor-padding || p.x>pose.x+pose.w*(1-pose.anchor)+padding ||
          p.y<pose.y-pose.h-padding || p.y>pose.y+padding) return false;
      if (precise&&!visibleHit(pose.name,p,pose.x,pose.y,pose.w,pose.h,pose.anchor)) return false;
      craneHome = pose;
      craneFlight = elapsed;
      return 'crane';
    }

    return {
      load, resize, drawGround, drawAir, drawTrees, tap, avoidDucks,
      branches:()=>trees.slice(flights.length).map(tree=>({...tree.perch})),
      perch:index=>trees[index]?.perch,
      crane:()=>cranePose(),
      snapshot:()=>({elapsed,flights:[...flights],craneClock,craneFlight,craneBank,craneWalk,craneHome,craneRestUntil}),
      restore(state){({elapsed,flights,craneClock,craneFlight,craneBank,craneWalk,craneHome,craneRestUntil}=state);},
      start() {
        elapsed = 0;
        flights = [null,null];
        craneClock = 0;
        craneFlight = null;
        craneBank = null;
        craneWalk = null;
        craneHome = null;
        craneRestUntil = 0;
      },
      tick(dt) {
        elapsed += dt;
        if (craneFlight !== null) {
          if (elapsed-craneFlight >= 6.6) {
            if (craneWalk) craneWalk={...craneWalk,start:craneWalk.start+elapsed-craneFlight};
            craneFlight = null;
            craneHome = null;
            craneRestUntil = elapsed+.6;
          }
        } else if (craneWalk) {
          if (elapsed-craneWalk.start >= .85) craneWalk = null;
        } else craneClock += dt;
        flights = flights.map(start => start !== null && elapsed-start >= 9.75 ? null : start);
      }
    };
  }

  window.SaNaDuckPondWildlife = {mount};
})();
