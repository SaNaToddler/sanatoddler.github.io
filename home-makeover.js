(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg';
  const roomWidth=1855,roomHeight=848;
  const routeSetting=id=>'sanaHomeRoute:'+id;
  // Each item uses the same sprite in storage and at its destination.
  // Rectangles are in the 1855 × 848 room coordinate system.
  const kitchenLayout=[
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
  const hallLayout=[
    ['sofa',[101,711,158,106],[1151,430,389,190],null,2],
    ['coffee-table',[269,722,122,99],[1105,396,220,70]],
    ['floor-lamp',[401,684,59,132],[1468,256,60,198]],
    ['plant',[471,708,92,106],[93,312,77,112]],
    ['armchair',[574,702,111,118],[1620,400,153,147],null,2],
    ['rug',[697,717,123,108],[710,388,415,155],null,0],
    ['tv-cabinet',[832,716,121,105],[1229,281,233,111]],
    ['tv',[966,720,121,96],[925,84,290,141]],
    ['cushions',[1099,722,89,94],[1534,482,75,48],null,3],
    ['basket',[1200,716,81,99],[690,329,79,80]],
    ['clock',[1293,732,76,82],[1311,150,69,63]],
    ['picture',[1381,725,93,89],[631,87,201,111]],
    ['vase',[1486,722,55,93],[1564,122,80,62]],
    ['trophy',[1553,723,61,91],[1647,198,78,54]],
    ['pink-flowers',[1625,729,66,87],[220,272,97,81]],
    ['yellow-flowers',[1700,726,71,88],[348,271,97,82]],
    ['bookcase',[1088,682,95,61],[505,260,175,136]],
    ['side-table',[1231,680,74,54],[798,318,106,97]],
    ['table-lamp',[1494,681,67,56],[817,248,68,80],null,2],
    ['stool',[1354,677,79,55],[1530,496,83,64]]
  ];

  // These rooms share the Hall's foreground storage and left doorway.
  const extraRooms={
    'kids-room':{name:'Kids Room',spots:[
      ['bunk-bed',[470,219,340,249]],
      ['desk',[1142,270,350,212]],
      ['bookshelf',[878,246,188,184]],
      ['beanbag',[1188,459,190,152]],
      ['toy-box',[1501,402,198,132]],
      ['play-rug',[650,500,425,121],0]
    ]},
    patio:{name:'Patio',spots:[
      ['patio-set',[723,270,459,284]],
      ['plant',[481,330,150,155]],
      ['hose',[1336,303,185,128]],
      ['wheelbarrow',[1235,425,314,164]],
      ['flower-pot',[1576,346,142,149]],
      ['garden-light',[535,462,75,119]]
    ]},
    bedroom:{name:'Bedroom',spots:[
      ['bed',[469,240,499,329]],
      ['wardrobe',[117,173,316,251]],
      ['dresser',[1202,166,390,274]],
      ['nightstand',[967,317,183,126]],
      ['alarm-clock',[1045,299,79,43],2],
      ['folded-blankets',[734,388,126,73],2],
      ['mirror',[406,134,98,201]],
      ['lamp',[977,246,83,96],2]
    ]},
    bathroom:{name:'Bathroom',spots:[
      ['vanity',[458,138,280,299]],
      ['bathtub',[740,291,354,201]],
      ['shower',[1092,128,280,334]],
      ['toilet',[1375,261,190,201]],
      ['towels',[891,132,148,171]],
      ['hamper',[1558,407,149,150]],
      ['toothbrushes',[611,246,65,78],2],
      ['bath-mat',[763,507,309,103],0]
    ]},
    'play-room':{name:'Play Room',artVersion:'v602',spots:[
      ['slide',[479,248,352,302]],
      ['rocking-horse',[1194,263,278,242]],
      ['ride-on-car',[1432,443,270,150]],
      ['toy-train',[891,528,251,66],2],
      ['ring-stacker',[873,437,104,98],2],
      ['building-blocks',[1012,426,157,115],2],
      ['toy-chest',[1516,297,212,133]],
      ['play-rug',[814,438,426,179],0]
    ]},
    'dining-room':{name:'Dining Room',spots:[
      ['dining-table',[518,250,674,353]],
      ['sideboard',[1236,257,430,205]],
      ['pitcher',[1308,195,76,91],2],
      ['plates',[910,295,100,45],2],
      ['napkins',[1496,216,87,73],2],
      ['place-mat',[752,331,112,46],2],
      ['fruit-stand',[837,241,86,96],2],
      ['salad',[689,295,92,57],2],
      ['coasters',[1413,249,69,41],2]
    ]},
    portico:{name:'Portico',spots:[
      ['doormat',[872,369,298,96],0],
      ['mailbox',[111,278,311,216]],
      ['lantern',[670,174,83,138]],
      ['doorbell',[1164,223,54,90]],
      ['planter',[492,333,148,182]],
      ['swing',[1180,247,400,242]],
      ['umbrella-stand',[1085,378,122,171]],
      ['key-rack',[1420,143,165,104]],
      ['shoe-rack',[1510,462,219,151]]
    ]},
    laundry:{name:'Laundry Room',spots:[
      ['washing-machines',[200,264,420,218]],
      ['ironing-board',[778,362,315,229]],
      ['iron',[848,335,90,82],2],
      ['drying-rack',[1131,276,228,270]],
      ['hamper',[1400,420,148,163]],
      ['hangers',[1210,270,104,57]],
      ['steamer',[1522,303,84,130],2],
      ['folded-towels',[1610,244,115,67],2],
      ['cleaning-basket',[1587,382,142,104],2],
      ['shelf',[1514,168,237,344]]
    ]},
    garage:{name:'Garage',spots:[
      ['toolbox',[204,220,196,259]],
      ['mower',[1040,340,330,236]],
      ['ladder',[459,171,181,292]],
      ['storage-tote',[684,368,188,108],2],
      ['step-stool',[951,449,124,117]],
      ['broom',[1549,254,182,229]],
      ['shelf',[664,173,227,337]],
      ['tape-measure',[242,224,67,50],2],
      ['flashlight',[312,230,86,44],2],
      ['gloves',[727,256,116,77],2]
    ]}
  };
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
  const doorway=(p,scene)=>inside(p,...scene.door);
  const scenes={
    hall:{
      id:'hall',name:'Hall',storeBelow:true,door:[174,163,449,237],entryY:212,
      doorX:347,storeAisleY:173,roomEntranceY:243,aisleY:323,example:'sofa',
      artPath:'game-book-art/v592/hall/',artwork:window.SaNaHallArtwork,layout:hallLayout,
      store:p=>inside(p,68,22,1787,181),
      floor:p=>inside(p,79,212,1783,390)||inside(p,115,390,201,474)
        ||inside(p,465,390,924,474)||inside(p,924,390,1218,465)||inside(p,1218,390,1738,474)
    },
    kitchen:{
      id:'kitchen',name:'Kitchen',door:[165,295,455,535],entryY:510,
      doorX:310,storeAisleY:275,roomEntranceY:540,freeRoomY:322,example:'rice-cooker',store:garage,
      artPath:'game-book-art/v589/kitchen/',artwork:window.SaNaKitchenArtwork,layout:kitchenLayout,
      floor:p=>inside(p,145,510,705,594)||inside(p,500,510,711,839)
        ||inside(p,704,618,1810,702)||inside(p,1340,618,1810,839)
    }
  };

  for(const [id,{name,spots,artVersion='v601'}] of Object.entries(extraRooms)){
    const layout=spots.map(([item,target,layer],index)=>[item,[86+index*168,691,146,132],target,null,layer]);
    scenes[id]={
      ...scenes.hall,id,name,layout,example:spots[0][0],
      artPath:'game-book-art/'+artVersion+'/home-rooms/'+id+'/',artwork:window.SaNaExtraHomeArtwork[id],
      floor:p=>inside(p,79,212,1783,475)
    };
  }
  const upperAisleY=540,lowerAisleY=665,connectingAisleX=620;
  const upperDestination=item=>item.zone==='dining'||item.zone==='wall';
  function approach(item,scene){
    const x=item.target.cx;
    const y=scene.aisleY??(item.zone==='dining'?550:item.zone==='wall'?546:lowerAisleY);
    return {x,y};
  }
  function waypoints(item,scene){
    const points=[{x:item.store.cx,y:scene.storeAisleY},{x:scene.doorX,y:scene.storeAisleY},
      {x:scene.doorX,y:scene.roomEntranceY}];
    const a=approach(item,scene);
    if(scene.aisleY)points.push({x:scene.doorX,y:scene.aisleY});
    else if(upperDestination(item))points.push({x:a.x,y:upperAisleY});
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
    const roomOptions=[...select.options];
    const modeGroup=room.querySelector('#home-placement-mode'),modeButtons=[...modeGroup.querySelectorAll('button')];
    const preview=room.querySelector('#home-makeover-preview'),field=room.querySelector('#home-kitchen-stage');
    const map=room.querySelector('#home-kitchen-map'),roomLayout=room.querySelector('#home-room-layout');
    const background=room.querySelector('#home-room-background'),targets=room.querySelector('#home-kitchen-targets');
    const pieces=room.querySelector('#home-kitchen-pieces'),furniture=room.querySelector('#home-room-furniture');
    const route=room.querySelector('#home-kitchen-route'),count=room.querySelector('#home-kitchen-count');
    let active=false,magnet=true,drag=null,demo=null,panFrame=0,viewPan=null,scene=null,items=[];
    let lookView=null,completed=new Set();
    const progress=new Map(),freeRooms=new Set();
    try{
      magnet=localStorage.getItem('sanaHomeMagnet')!=='off';
      for(const {id} of Object.values(scenes)){
        if(localStorage.getItem(routeSetting(id))==='free')freeRooms.add(id);
      }
    }catch{}
    const guided=()=>!freeRooms.has(scene?.id);
    const currentMode=()=>lookView?'look':guided()?'guided':'free';
    const viewPoint=p=>({x:p.x,y:scene.storeBelow?roomHeight-p.y:p.y});
    function roomBox(rect,art){
      const box=fit(rect,art);
      box.cy=viewPoint({x:box.cx,y:box.cy}).y;
      return box;
    }
    function setupScene(next){
      if(scene===next)return;
      scene=next;
      targets.replaceChildren();pieces.replaceChildren();furniture.replaceChildren();
      items=[];

      if(!scene)return;
      if(!progress.has(scene.id))progress.set(scene.id,new Set());
      completed=progress.get(scene.id);
      background.setAttribute('href',scene.artPath+scene.id+'.webp');
      items=scene.layout.map(([id,storeBox,targetBox,zone,layer=1])=>{
        const art=scene.artwork[id],store=roomBox(storeBox,art),target=roomBox(targetBox,art);
        const slot=svg('g',{'data-home-target':id,class:'home-kitchen-target','aria-hidden':'true'});
        slot.append(svg('path',{d:art.outline,transform:`translate(${target.x} ${target.y}) scale(${target.w} ${target.h})`,'vector-effect':'non-scaling-stroke'}),
          svg('circle',{cx:target.cx,cy:viewPoint(center(target)).y,r:6,'vector-effect':'non-scaling-stroke'}));
        targets.append(slot);
        const node=svg('g',{'data-home-item':id,'data-layer':layer,class:'home-kitchen-item',role:'button','aria-label':art.name,tabindex:0});
        const picture=svg('image',{href:art.asset??(scene.artPath+id+'.webp'),preserveAspectRatio:'none',draggable:'false'});
        node.append(picture);pieces.append(node);
        return{id,name:art.name,store,target,zone,layer,node,picture,slot};
      });
    }
    function setImage(item,box,point=center(box)){
      const p=viewPoint(point);
      for(const [key,value] of Object.entries({x:p.x-box.w/2,y:p.y-box.h/2,width:box.w,height:box.h}))item.picture.setAttribute(key,value);
    }
    function showItem(item){
      const placed=completed.has(item.id),showDestination=placed||Boolean(lookView);
      setImage(item,showDestination?item.target:item.store);
      if(scene.storeBelow){
        // Keep floor coverings below furniture and small items above their supports.
        const parent=showDestination?furniture:pieces;
        if(item.node.parentNode!==parent){
          const above=showDestination?[...furniture.children].find(node=>Number(node.dataset.layer)>item.layer):null;
          parent.insertBefore(item.node,above??null);
        }
      }
      item.node.classList.toggle('placed',placed);
      item.node.setAttribute('tabindex',showDestination?-1:0);
      item.node.setAttribute('aria-disabled',String(showDestination));
      item.node.setAttribute('aria-pressed','false');
      item.slot.toggleAttribute('hidden',showDestination);
      item.slot.classList.remove('selected','near');
    }
    const playing=()=>active&&scene?.id===select.value;
    function updateCount(){
      count.textContent=completed.size+' / '+items.length+' placed';
    }
    function updateMagnet(){
      magnetButton.setAttribute('aria-pressed',String(magnet));
      magnetButton.querySelector('span').textContent=magnet?'ON':'OFF';
    }
    function updateMode(){
      const mode=currentMode();
      for(const button of modeButtons){
        button.setAttribute('aria-pressed',String(button.dataset.homeMode===mode));
      }
      map.toggleAttribute('data-look',mode==='look');
      if(scene)map.setAttribute('aria-label',mode==='look'
        ?'Finished '+scene.name+'. All '+items.length+' items are in their matching spots.'
        :scene.name+' and common storage garage. '+(mode==='guided'
          ?'Carry an item through the open doorway.':'Drag an item directly to its matching outline.'));
    }
    function defaultHint(){
      if(lookView&&playing()){hint('Tap Look again to play.');return;}
      const instructions=guided()?'Pick an item. Go through the door.':'Pick an item. Drag it to its matching outline.';
      hint(playing()?(completed.size===items.length?'Well done! The '+scene.name.toLowerCase()+' is ready.':instructions):
        select.options[select.selectedIndex].text+' · Coming soon');
    }
    function render(){
      setupScene(scenes[select.value]??null);
      const enabled=playing();
      preview.hidden=enabled;field.hidden=!enabled;magnetButton.hidden=!enabled;count.hidden=!enabled||Boolean(lookView);modeGroup.hidden=!enabled;
      items.forEach(showItem);updateCount();updateMagnet();updateMode();syncLock();defaultHint();
    }
    function resetView(){
      field.scrollLeft=0;
      field.scrollTop=0;
    }
    function newRound(){
      if(!active)return;
      stopDemo();cancelDrag(false);lookView=null;completed.clear();render();resetView();
    }
    function start(value){
      active=true;
      for(const placed of progress.values())placed.clear();
      select.replaceChildren(...roomOptions.filter(option=>option.dataset.age===String(value)));
      select.selectedIndex=0;
      room.hidden=false;newRound();
    }
    function leave(){
      stopDemo();cancelDrag(false);lookView=null;active=false;room.hidden=true;
    }
    select.addEventListener('change',()=>{
      stopDemo();cancelDrag(false);lookView=null;render();resetView();
    });
    magnetButton.addEventListener('click',()=>{
      magnet=!magnet;updateMagnet();
      try{localStorage.setItem('sanaHomeMagnet',magnet?'on':'off');}catch{}
    });
    modeGroup.addEventListener('click',event=>{
      const button=event.target.closest('[data-home-mode]');
      if(button&&!button.disabled)chooseMode(button.dataset.homeMode);
    });
    function chooseMode(mode,remember=true){
      if(!playing()||isBlocked())return;
      if(mode===currentMode()){
        if(lookView)exitLook();
        return;
      }
      stopDemo();cancelDrag(false);
      if(mode==='look'){
        lookView={left:field.scrollLeft,top:field.scrollTop};
        render();
        return;
      }
      if(mode==='guided')freeRooms.delete(scene.id);
      else freeRooms.add(scene.id);
      if(remember)try{localStorage.setItem(routeSetting(scene.id),mode);}catch{}
      if(lookView)exitLook();
      else{updateMode();defaultHint();}
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }
    function exitLook(){
      const {left,top}=lookView;
      lookView=null;render();
      field.scrollLeft=left;
      field.scrollTop=top;
    }
    function showRoute(item){
      item.slot.classList.add('selected');
      item.node.setAttribute('aria-pressed','true');
      if(!guided())return;
      const start={x:item.store.cx,y:item.store.cy+item.store.h/2+8};
      const points=[start,...waypoints(item,scene)].map(viewPoint);
      route.setAttribute('d','M'+points.map(p=>p.x+' '+p.y).join(' L'));
      route.removeAttribute('hidden');
    }
    function clearRoute(item){
      route.setAttribute('hidden','');
      item.slot.classList.remove('selected','near');
      item.node.setAttribute('aria-pressed','false');
    }
    function localPoint(x,y){
      const matrix=roomLayout.getScreenCTM();
      if(!matrix)return null;
      const point=map.createSVGPoint();point.x=x;point.y=y;
      return viewPoint(point.matrixTransform(matrix.inverse()));
    }
    function inApproach(p,item){
      const dest=center(item.target),a=approach(item,scene);
      const pad=Math.max(21,Math.min(65,item.target.w*.6));
      return inside(p,Math.min(a.x,dest.x)-pad,Math.max(322,Math.min(a.y,dest.y)-pad),
        Math.max(a.x,dest.x)+pad,Math.max(a.y,dest.y)+pad);
    }
    function allowed(p,item,passed){
      return scene.store(p)||doorway(p,scene)||scene.floor(p)||(passed&&inApproach(p,item));
    }
    const freeRoomY=()=>scene.freeRoomY??scene.entryY;
    const canPlace=session=>guided()?session.passed:session.point.y>=freeRoomY();
    function dragBox(session){
      return canPlace(session)?session.item.target:session.item.store;
    }
    function snapRadius(item){return Math.max(24,Math.min(50,Math.max(item.target.w,item.target.h)*.28));}
    function nearPlacement(point,item){
      if(guided()&&!inApproach(point,item))return false;
      const target=item.target;
      const alignment=Math.max(18,Math.min(36,target.w*.4));
      const verticalGap=Math.max(0,Math.abs(point.y-target.cy)-target.h);
      return Math.hypot((point.x-target.cx)/alignment,verticalGap/24)<=1;
    }
    function pullRoute(point,item){
      const dest=center(item.target);
      if(!guided()||inApproach(point,item))return [point,dest];
      const a=approach(item,scene);
      if(scene.aisleY){
        const x=Math.max(79,Math.min(1783,point.x));
        return [point,{x,y:point.y},{x,y:scene.aisleY},a,dest];
      }
      // Join the open aisle on this side of the partition before crossing the room.
      const sourceY=point.y<600?upperAisleY:lowerAisleY;
      const destY=upperDestination(item)?upperAisleY:lowerAisleY;
      const points=[point,{x:point.x,y:sourceY}];
      if(sourceY!==destY)points.push({x:connectingAisleX,y:sourceY},{x:connectingAisleX,y:destY});
      return [...points,{x:a.x,y:destY},a,dest];
    }
    function followAcrossRoom(p){
      if(field.scrollWidth<=field.clientWidth)return;
      const screen=roomLayout.getScreenCTM();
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
      const isGuided=guided();
      if(!isGuided)desired={x:Math.max(0,Math.min(roomWidth,desired.x)),y:Math.max(0,Math.min(roomHeight,desired.y))};
      const original=session.point;
      const steps=Math.max(1,Math.ceil(distance(original,desired)/7));
      for(let i=1;i<=steps;i++){
        const next={x:original.x+(desired.x-original.x)*i/steps,y:original.y+(desired.y-original.y)*i/steps};
        if(isGuided){
          if(!allowed(next,session.item,session.passed))break;
          if(next.y>scene.door[1]+12&&next.y<scene.entryY&&doorway(next,scene))session.entered=true;
          if(session.entered&&!session.passed&&next.y>=scene.entryY&&doorway({x:next.x,y:scene.entryY},scene)){
            session.passed=true;hint(magnet?'Let go inside the '+scene.name.toLowerCase()+'.':'Find the matching outline.');
          }
          if(next.y<scene.door[1]+1){session.entered=false;session.passed=false;}
        }
        session.point=next;
        if(magnet&&canPlace(session)&&nearPlacement(next,session.item)){attract(session);return;}
      }
      setImage(session.item,dragBox(session),session.point);
      const near=canPlace(session)&&distance(session.point,center(session.item.target))<=snapRadius(session.item);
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
      if(!playing()||lookView||drag||completed.has(item.id)||isBlocked())return;
      if(demo){stopDemo();return;}
      const p=center(item.store),pointer=event?.pointerId??null;
      const local=event?localPoint(event.clientX,event.clientY):null;
      drag={item,pointer,point:p,entered:false,passed:false,client:event?{x:event.clientX,y:event.clientY}:null,offset:local?{x:p.x-local.x,y:p.y-local.y}:{x:0,y:0}};
      pieces.append(item.node);showRoute(item);item.node.classList.add('held');
      hint(guided()?'Carry it through the door.':'Drag to the matching outline.');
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
      if(showHint&&playing()){hint(guided()?'Try again. Go through the door.':'Try again. Find the matching outline.');feedback('retry');}
      return true;
    }
    function finishPlacement(){
      const previous=takeDrag();if(!previous)return;
      const item=previous.item;
      completed.add(item.id);showItem(item);updateCount();feedback('success');
      const done=completed.size===items.length;
      const words=done?'Well done! '+scene.name+' ready!':'Well done! '+item.name.replace(/^the /,'').replace(/^./,letter=>letter.toUpperCase())+' placed.';
      hint(words);praise(words,done,true);
    }
    function drop(){
      if(!drag||drag.pullFrame)return;
      const {item,point}=drag,eligible=canPlace(drag);
      const insideRoom=eligible&&(!guided()||scene.floor(point)||inApproach(point,item));
      if(magnet&&insideRoom){attract(drag,true);return;}
      if(eligible&&distance(point,center(item.target))<=snapRadius(item)*1.18)finishPlacement();
      else cancelDrag(true);
    }
    map.addEventListener('pointerdown',event=>{
      if(event.button!==0||!event.isPrimary||!playing()||drag?.pullFrame)return;
      if(demo){stopDemo();event.preventDefault();return;}
      const node=event.target.closest('[data-home-item]');
      const item=items.find(i=>i.node===node);
      if(isBlocked())return;
      if(lookView||!item||completed.has(item.id)){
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
      if(!playing()||lookView||isBlocked())return;
      if(event.key==='Escape'){if(cancelDrag(false)||stopDemo())event.preventDefault();return;}
      const node=event.target.closest('[data-home-item]'),item=items.find(i=>i.node===node);
      if((event.key==='Enter'||event.key===' ')&&item){
        event.preventDefault();
        if(drag?.pointer===null)drop();else if(!drag)begin(item);
      }else if(drag?.pointer===null){
        const moves={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]};
        if(moves[event.key]){event.preventDefault();const [dx,dy]=moves[event.key];advance(drag,{x:drag.point.x+dx,y:drag.point.y+(scene.storeBelow?-dy:dy)});}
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
      if(!playing())return;
      if(lookView)exitLook();
      cancelDrag(false);
      const item=items.find(i=>i.id===scene.example&&!completed.has(i.id))||items.find(i=>!completed.has(i.id));
      if(!item){hint('The '+scene.name.toLowerCase()+' is ready. Tap New to try again.');return;}
      const isGuided=guided();
      const path=motionPath([center(item.store),...(isGuided?waypoints(item,scene):[center(item.target)])]);
      const duration=isGuided?5500:2200,startTime=performance.now();
      const session={item,frame:0,timer:0};demo=session;demoState(true);
      pieces.append(item.node);item.node.classList.add('held');showRoute(item);
      hint('Watch SaNa carry '+item.name+'.');speak('Take '+item.name+(isGuided?' through the doorway':' directly')+' to its matching place.');
      function frame(now){
        if(demo!==session)return;
        const p=pointAlongPath(path,Math.min(1,(now-startTime)/duration));
        setImage(item,p.y>=(isGuided?scene.entryY:freeRoomY())?item.target:item.store,p);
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
      select.disabled=locked;magnetButton.disabled=locked||Boolean(lookView);
      for(const button of modeButtons)button.disabled=locked;
    }
    new MutationObserver(syncLock).observe(app,{attributes:true,attributeFilter:['class']});
    syncLock();updateMagnet();
    function bookPages(){
      const pages=[...select.options].flatMap(option=>{
        const modes=scenes[option.value]?[['guided','Guided Route'],['free','Free Placement']]:[['guided','']];
        return modes.map(([mode,label])=>({
          key:option.value+'/'+mode,
          label:option.text+(label?' · '+label:''),
          open(){
            if(select.value!==option.value){
              select.value=option.value;
              select.dispatchEvent(new Event('change',{bubbles:true}));
            }
            chooseMode(mode,false);
          }
        }));
      });
      return {pages,current:select.value+'/'+(guided()?'guided':'free')};
    }
    return{start,leave,newRound,cancelDrag,playDemo,stopDemo,bookPages};
  }
  window.SaNaHomeMakeover={mount};
})();
