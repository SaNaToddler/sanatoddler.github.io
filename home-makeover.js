(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg';
  const artwork=window.SaNaKitchenArtwork;
  const artPath='game-book-art/v589/kitchen/';
  // Each item uses exactly the same transparent image in its store and destination.
  // Rectangles are in the 1855 × 848 room coordinate system.
  const layout=[
    ['shelf',[145,44,164,198],[520,339,158,175],'wall'],
    ['stove',[325,87,140,154],[831,469,119,148],'counter'],
    ['microwave',[475,131,134,111],[727,429,100,79],'counter'],
    ['fridge',[620,29,150,218],[1630,378,163,239],'counter'],
    ['dishwasher',[785,86,112,154],[1209,517,91,102],'counter'],
    ['vegetable-board',[934,33,83,73],[840,709,109,52],'island'],
    ['meat-board',[1022,33,83,73],[952,709,110,52],'island'],
    ['knife-holder',[1111,23,68,92],[1240,675,78,88],'island'],
    ['jars',[1185,37,155,78],[1050,334,168,61],'counter'],
    ['plates',[1346,48,92,65],[155,631,88,56],'dining'],
    ['bottles',[1444,26,94,94],[247,604,66,84],'dining'],
    ['glass',[1544,39,60,81],[317,620,42,67],'dining'],
    ['spoons',[1610,28,70,90],[363,596,51,91],'dining'],
    ['tissue',[1686,24,61,94],[419,600,47,87],'dining'],
    ['mixer',[934,134,153,109],[1052,402,135,104],'counter'],
    ['blender',[1094,123,70,119],[1190,400,71,104],'counter'],
    ['kettle',[1170,131,87,111],[1268,421,74,85],'counter'],
    ['toaster',[1263,146,94,97],[1350,431,86,75],'counter'],
    ['rice-cooker',[1363,132,101,109],[953,416,94,90],'counter'],
    ['pot',[1470,159,95,83],[1439,440,77,65],'counter'],
    ['pan',[1571,159,111,83],[1518,441,82,65],'counter'],
    ['bin',[1688,123,74,119],[1490,672,91,132],'floor']
  ];
  const svg=(tag,attrs={})=>{
    const n=document.createElementNS(NS,tag);
    Object.entries(attrs).forEach(([key,value])=>n.setAttribute(key,value));
    return n;
  };
  const fit=(rect,art)=>{
    const [x,y,w,h]=rect,scale=Math.min(w/art.width,h/art.height);
    const width=art.width*scale,height=art.height*scale;
    return {x:x+(w-width)/2,y:y+h-height,w:width,h:height,cx:x+w/2,cy:y+h-height/2};
  };
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const center=box=>({x:box.cx,y:box.cy});
  const inside=(p,l,t,r,b)=>p.x>=l&&p.x<=r&&p.y>=t&&p.y<=b;
  const garage=p=>p.y>=25&&p.y<=305&&p.x>=74+(305-p.y)*.24&&p.x<=1781-(305-p.y)*.19;
  const doorway=p=>inside(p,165,295,455,535);
  const floor=p=>inside(p,145,510,705,594)||inside(p,500,510,711,839)
    ||inside(p,704,618,1810,702)||inside(p,1340,618,1810,839);
  const upperAisleY=540,lowerAisleY=665,connectingAisleX=620;
  const upperDestination=item=>item.zone==='dining'||item.zone==='wall';
  function approach(item){
    const x=item.target.cx;
    const y=item.zone==='dining'?550:item.zone==='wall'?546:lowerAisleY;
    return {x,y};
  }
  function waypoints(item){
    const points=[{x:item.store.cx,y:275},{x:310,y:275},{x:310,y:upperAisleY}];
    const a=approach(item);
    if(upperDestination(item))points.push({x:a.x,y:upperAisleY});
    else points.push({x:connectingAisleX,y:upperAisleY},{x:connectingAisleX,y:lowerAisleY});
    return [...points,a,center(item.target)];
  }
  function motionPath(points){
    const lengths=points.slice(1).map((p,i)=>distance(points[i],p));
    return {points,lengths,total:lengths.reduce((sum,length)=>sum+length,0)};
  }
  function pointAlongPath({points,lengths,total},progress){
    let remaining=total*progress,i=0;
    while(i<lengths.length-1&&remaining>lengths[i]){remaining-=lengths[i++];}
    const fraction=lengths[i]?Math.min(1,remaining/lengths[i]):1;
    const start=points[i],end=points[i+1];
    return {x:start.x+(end.x-start.x)*fraction,y:start.y+(end.y-start.y)*fraction};
  }
  function mount({room,hint,speak,praise,feedback,demoState,stopSpeaking,isBlocked}){
    const app=room.closest('#app');
    const select=room.querySelector('#home-room-choice'),magnetButton=room.querySelector('#home-magnet');
    const preview=room.querySelector('#home-makeover-preview'),field=room.querySelector('#home-kitchen-stage');
    const map=room.querySelector('#home-kitchen-map'),targets=room.querySelector('#home-kitchen-targets');
    const pieces=room.querySelector('#home-kitchen-pieces'),route=room.querySelector('#home-kitchen-route');
    const count=room.querySelector('#home-kitchen-count');
    let active=false,age=0,magnet=true,drag=null,demo=null,panFrame=0,viewPan=null;
    const completed=new Set();
    try{magnet=localStorage.getItem('sanaHomeMagnet')!=='off';}catch{}
    const items=layout.map(([id,storeBox,targetBox,zone])=>{
      const art=artwork[id],store=fit(storeBox,art),target=fit(targetBox,art);
      const slot=svg('g',{'data-home-target':id,class:'home-kitchen-target','aria-hidden':'true'});
      slot.append(svg('path',{d:art.outline,transform:`translate(${target.x} ${target.y}) scale(${target.w} ${target.h})`,'vector-effect':'non-scaling-stroke'}),
        svg('circle',{cx:target.cx,cy:target.cy,r:6,'vector-effect':'non-scaling-stroke'}));
      targets.append(slot);
      const node=svg('g',{'data-home-item':id,class:'home-kitchen-item',role:'button','aria-label':art.name,tabindex:0});
      const picture=svg('image',{href:artPath+id+'.webp',preserveAspectRatio:'none',draggable:'false'});
      node.append(picture);pieces.append(node);
      return{id,name:art.name,store,target,zone,node,picture,slot};
    });
    function setImage(item,box,p=center(box)){
      for(const [key,value] of Object.entries({x:p.x-box.w/2,y:p.y-box.h/2,width:box.w,height:box.h}))item.picture.setAttribute(key,value);
    }
    function showItem(item){
      const placed=completed.has(item.id);
      setImage(item,placed?item.target:item.store);
      item.node.classList.toggle('placed',placed);
      item.node.setAttribute('tabindex',placed?-1:0);
      item.node.setAttribute('aria-disabled',String(placed));
      item.node.setAttribute('aria-pressed','false');
      item.slot.toggleAttribute('hidden',placed);
      item.slot.classList.remove('selected','near');
    }
    const playing=()=>active&&age===5&&select.value==='kitchen';
    function updateCount(){
      count.textContent=completed.size+' / '+items.length+' placed';
    }
    function updateMagnet(){
      magnetButton.setAttribute('aria-pressed',String(magnet));
      magnetButton.querySelector('span').textContent=magnet?'ON':'OFF';
    }
    function defaultHint(){
      hint(playing()?(completed.size===items.length?'Well done! The kitchen is ready.':'Pick an item. Go through the door.'):
        select.options[select.selectedIndex].text+' · Coming soon');
    }
    function render(){
      const enabled=playing();
      preview.hidden=enabled;field.hidden=!enabled;magnetButton.hidden=!enabled;count.hidden=!enabled;
      room.dataset.kitchen=String(enabled);
      items.forEach(showItem);updateCount();updateMagnet();defaultHint();
    }
    function newRound(){
      if(!active)return;
      stopDemo();cancelDrag(false);completed.clear();render();field.scrollLeft=0;field.scrollTop=0;
    }
    function start(value){
      active=true;age=Number(value);
      room.hidden=false;select.value='kitchen';newRound();
    }
    function leave(){
      stopDemo();cancelDrag(false);active=false;room.hidden=true;
    }
    select.addEventListener('change',()=>{
      stopDemo();cancelDrag(false);render();field.scrollLeft=0;field.scrollTop=0;
    });
    magnetButton.addEventListener('click',()=>{
      magnet=!magnet;updateMagnet();
      try{localStorage.setItem('sanaHomeMagnet',magnet?'on':'off');}catch{}
    });
    function showRoute(item){
      item.slot.classList.add('selected');
      item.node.setAttribute('aria-pressed','true');
      const points=[{x:item.store.cx,y:item.store.y+item.store.h+8},...waypoints(item)];
      route.setAttribute('d','M'+points.map(p=>p.x+' '+p.y).join(' L'));
      route.removeAttribute('hidden');
    }
    function clearRoute(item){
      route.setAttribute('hidden','');
      item.slot.classList.remove('selected','near');
      item.node.setAttribute('aria-pressed','false');
    }
    function localPoint(x,y){
      const matrix=map.getScreenCTM();
      if(!matrix)return null;
      const point=map.createSVGPoint();point.x=x;point.y=y;
      return point.matrixTransform(matrix.inverse());
    }
    function inApproach(p,item){
      const dest=center(item.target),a=approach(item);
      const pad=Math.max(21,Math.min(65,item.target.w*.6));
      return inside(p,Math.min(a.x,dest.x)-pad,Math.max(322,Math.min(a.y,dest.y)-pad),
        Math.max(a.x,dest.x)+pad,Math.max(a.y,dest.y)+pad);
    }
    function allowed(p,item,passed){
      return garage(p)||doorway(p)||floor(p)||(passed&&inApproach(p,item));
    }
    function dragBox(session){
      return session.passed?session.item.target:session.item.store;
    }
    function snapRadius(item){return Math.max(24,Math.min(50,Math.max(item.target.w,item.target.h)*.28));}
    function nearPlacement(point,item){
      if(!inApproach(point,item))return false;
      const target=item.target;
      const alignment=Math.max(18,Math.min(36,target.w*.4));
      const verticalGap=Math.max(0,Math.abs(point.y-target.cy)-target.h);
      return Math.hypot((point.x-target.cx)/alignment,verticalGap/24)<=1;
    }
    function pullRoute(point,item){
      const dest=center(item.target);
      if(inApproach(point,item))return [point,dest];
      // Join the open aisle on this side of the partition before crossing the room.
      const sourceY=point.y<600?upperAisleY:lowerAisleY;
      const destY=upperDestination(item)?upperAisleY:lowerAisleY;
      const points=[point,{x:point.x,y:sourceY}];
      if(sourceY!==destY)points.push({x:connectingAisleX,y:sourceY},{x:connectingAisleX,y:destY});
      const a=approach(item);
      return [...points,{x:a.x,y:destY},a,dest];
    }
    function followAcrossRoom(p){
      if(field.scrollWidth<=field.clientWidth)return;
      const screen=map.getScreenCTM();
      if(!screen)return;
      const point=map.createSVGPoint();point.x=p.x;point.y=p.y;
      const client=point.matrixTransform(screen),rect=field.getBoundingClientRect();
      field.scrollLeft+=client.x-(rect.left+rect.width/2);
    }
    function attract(session,afterRelease=false){
      const {item,point}=session;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){
        followAcrossRoom(center(item.target));
        finishPlacement();return;
      }
      stopPan();
      const path=motionPath(pullRoute(point,item));
      const duration=afterRelease?Math.max(150,Math.min(850,path.total*.6)):150;
      item.slot.classList.add('near');
      const start=performance.now();
      function pull(now){
        if(drag!==session)return;
        const progress=Math.min(1,(now-start)/duration);
        const eased=1-(1-progress)**3;
        session.point=pointAlongPath(path,eased);
        if(afterRelease||progress===1)followAcrossRoom(session.point);
        if(progress===1){finishPlacement();return;}
        setImage(item,item.target,session.point);
        session.pullFrame=requestAnimationFrame(pull);
      }
      setImage(item,item.target,point);
      session.pullFrame=requestAnimationFrame(pull);
    }
    function advance(session,desired){
      if(session.pullFrame)return;
      const original=session.point;
      const steps=Math.max(1,Math.ceil(distance(original,desired)/7));
      for(let i=1;i<=steps;i++){
        const next={x:original.x+(desired.x-original.x)*i/steps,y:original.y+(desired.y-original.y)*i/steps};
        if(!allowed(next,session.item,session.passed))break;
        if(next.y>307&&next.y<510&&doorway(next))session.entered=true;
        if(session.entered&&!session.passed&&next.y>=510&&next.x>=165&&next.x<=455){
          session.passed=true;hint(magnet?'Let go inside the kitchen.':'Find the matching outline.');
        }
        if(next.y<296){session.entered=false;session.passed=false;}
        session.point=next;
        if(magnet&&session.passed&&nearPlacement(next,session.item)){attract(session);return;}
      }
      setImage(session.item,dragBox(session),session.point);
      const near=session.passed&&distance(session.point,center(session.item.target))<=snapRadius(session.item);
      session.item.slot.classList.toggle('near',near);
    }
    function stopPan(){if(panFrame)cancelAnimationFrame(panFrame);panFrame=0;}
    function pan(){
      panFrame=0;if(!drag?.client||drag.pullFrame||!playing())return;
      const r=field.getBoundingClientRect(),{x,y}=drag.client;
      const dx=x<r.left+32?-10:x>r.right-32?10:0,dy=y<r.top+28?-8:y>r.bottom-28?8:0;
      if(dx||dy){
        const left=field.scrollLeft,top=field.scrollTop;
        field.scrollLeft+=dx;field.scrollTop+=dy;
        if(left!==field.scrollLeft||top!==field.scrollTop){
          const p=localPoint(x,y);
          if(p)advance(drag,{x:p.x+drag.offset.x,y:p.y+drag.offset.y});
        }
      }
      if(drag&&!drag.pullFrame)panFrame=requestAnimationFrame(pan);
    }
    function begin(item,event=null){
      if(!playing()||drag||completed.has(item.id)||isBlocked())return;
      if(demo){stopDemo();return;}
      const p=center(item.store),pointer=event?.pointerId??null;
      const local=event?localPoint(event.clientX,event.clientY):null;
      drag={item,pointer,point:p,entered:false,passed:false,client:event?{x:event.clientX,y:event.clientY}:null,offset:local?{x:p.x-local.x,y:p.y-local.y}:{x:0,y:0}};
      pieces.append(item.node);showRoute(item);item.node.classList.add('held');
      hint('Carry it through the door.');
      speak(item.name);
      if(!event)item.node.focus({preventScroll:true});
      if(event){
        map.setPointerCapture(pointer);pan();
      }
    }
    function takeDrag(){
      const previous=drag;drag=null;stopPan();
      if(!previous)return null;
      if(previous.pullFrame)cancelAnimationFrame(previous.pullFrame);
      if(previous.pointer!==null&&map.hasPointerCapture(previous.pointer))map.releasePointerCapture(previous.pointer);
      previous.item.node.classList.remove('held');clearRoute(previous.item);
      return previous;
    }
    function cancelViewPan(){
      const previous=viewPan;viewPan=null;
      if(previous&&map.hasPointerCapture(previous.pointer))map.releasePointerCapture(previous.pointer);
    }
    function cancelDrag(showHint=false){
      cancelViewPan();
      const previous=takeDrag();if(!previous)return false;
      showItem(previous.item);
      if(showHint&&playing()){hint('Try again. Go through the door.');feedback('retry');}
      return true;
    }
    function finishPlacement(){
      const previous=takeDrag();if(!previous)return;
      const item=previous.item;
      completed.add(item.id);showItem(item);updateCount();feedback('success');
      const done=completed.size===items.length;
      const words=done?'Well done! Kitchen ready!':'Well done! '+item.name.replace(/^the /,'').replace(/^./,letter=>letter.toUpperCase())+' placed.';
      hint(words);praise(words,done,true);
    }
    function drop(){
      if(!drag||drag.pullFrame)return;
      const {item,point,passed}=drag;
      const insideKitchen=passed&&(floor(point)||inApproach(point,item));
      if(magnet&&insideKitchen){attract(drag,true);return;}
      if(passed&&distance(point,center(item.target))<=snapRadius(item)*1.18)finishPlacement();
      else cancelDrag(true);
    }
    map.addEventListener('pointerdown',event=>{
      if(event.button!==0||!event.isPrimary||!playing()||drag?.pullFrame)return;
      if(demo){stopDemo();event.preventDefault();return;}
      const node=event.target.closest('[data-home-item]');
      const item=items.find(i=>i.node===node);
      if(isBlocked())return;
      if(!item||completed.has(item.id)){
        if(field.scrollWidth>field.clientWidth||field.scrollHeight>field.clientHeight){
          event.preventDefault();
          viewPan={pointer:event.pointerId,x:event.clientX,y:event.clientY,left:field.scrollLeft,top:field.scrollTop};
          map.setPointerCapture(event.pointerId);
        }
        return;
      }
      event.preventDefault();begin(item,event);
    });
    map.addEventListener('pointermove',event=>{
      if(viewPan?.pointer===event.pointerId){
        event.preventDefault();
        field.scrollLeft=viewPan.left+viewPan.x-event.clientX;
        field.scrollTop=viewPan.top+viewPan.y-event.clientY;
        return;
      }
      if(!drag||drag.pointer!==event.pointerId)return;
      event.preventDefault();
      const p=localPoint(event.clientX,event.clientY);if(!p)return;
      drag.client={x:event.clientX,y:event.clientY};
      advance(drag,{x:p.x+drag.offset.x,y:p.y+drag.offset.y});
    });
    map.addEventListener('pointerup',event=>{
      if(viewPan?.pointer===event.pointerId){cancelViewPan();return;}
      if(drag?.pointer!==event.pointerId)return;
      const p=localPoint(event.clientX,event.clientY);
      if(p)advance(drag,{x:p.x+drag.offset.x,y:p.y+drag.offset.y});
      drop();
    });
    for(const type of ['pointercancel','lostpointercapture'])map.addEventListener(type,event=>{
      if(viewPan?.pointer===event.pointerId)cancelViewPan();
      if(drag?.pointer===event.pointerId&&!drag.pullFrame)cancelDrag(false);
    });
    map.addEventListener('keydown',event=>{
      if(!playing()||isBlocked())return;
      if(event.key==='Escape'){if(cancelDrag(false)||stopDemo())event.preventDefault();return;}
      const node=event.target.closest('[data-home-item]'),item=items.find(i=>i.node===node);
      if((event.key==='Enter'||event.key===' ')&&item){
        event.preventDefault();
        if(drag?.pointer===null)drop();else if(!drag)begin(item);
      }else if(drag?.pointer===null){
        const moves={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]};
        if(moves[event.key]){event.preventDefault();const [dx,dy]=moves[event.key];advance(drag,{x:drag.point.x+dx,y:drag.point.y+dy});}
      }
    });
    function stopDemo(){
      if(!demo)return false;
      const session=demo;demo=null;cancelAnimationFrame(session.frame);clearTimeout(session.timer);
      clearRoute(session.item);session.item.node.classList.remove('held');showItem(session.item);
      route.setAttribute('hidden','');demoState(false);stopSpeaking();
      if(active)defaultHint();
      return true;
    }
    function playDemo(){
      if(demo){stopDemo();return;}
      if(!playing()){const words='This room is coming soon. Choose Kitchen at age five to arrange things.';hint(words);speak(words);return;}
      cancelDrag(false);
      const item=items.find(i=>i.id==='rice-cooker'&&!completed.has(i.id))||items.find(i=>!completed.has(i.id));
      if(!item){hint('The kitchen is ready. Tap New to try again.');return;}
      const path=motionPath([center(item.store),...waypoints(item)]);
      const duration=5500,startTime=performance.now();
      const session={item,frame:0,timer:0};demo=session;demoState(true);
      pieces.append(item.node);item.node.classList.add('held');showRoute(item);
      hint('Watch SaNa carry '+item.name+'.');speak('Take '+item.name+' through the doorway to its matching place.');
      function frame(now){
        if(demo!==session)return;
        const p=pointAlongPath(path,Math.min(1,(now-startTime)/duration));
        setImage(item,p.y>=510?item.target:item.store,p);
        followAcrossRoom(p);
        if(now-startTime<duration)session.frame=requestAnimationFrame(frame);
        else{
          setImage(item,item.target);clearRoute(item);item.slot.setAttribute('hidden','');
          hint('Well done! The item fits.');speak('Well done! The item fits.');
          session.timer=setTimeout(()=>stopDemo(),1300);
        }
      }
      session.frame=requestAnimationFrame(frame);
    }
    function syncLock(){
      const locked=app.classList.contains('play-locked');
      select.disabled=locked;magnetButton.disabled=locked;
    }
    new MutationObserver(syncLock).observe(app,{attributes:true,attributeFilter:['class']});
    syncLock();updateMagnet();
    return{start,leave,newRound,cancelDrag,playDemo,stopDemo};
  }
  window.SaNaHomeMakeover={mount};
})();
