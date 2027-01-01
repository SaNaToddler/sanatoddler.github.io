(() => {
  'use strict';

  const shapes={
    Round:'M3 32a29 29 0 1 0 58 0a29 29 0 1 0-58 0Z',
    Star:'M32 3 42 17 60 18 50 33 53 58 32 53 11 58 14 33 4 18 22 17Z',
    Heart:'M32 61C25 58 3 36 3 19C3 5 22 1 32 15C42 1 61 5 61 19C61 36 39 58 32 61Z',
    Bear:'M13 19C2 8 16-2 25 11Q32 8 39 11C48-2 62 8 51 19C66 39 54 60 32 60C10 60-2 39 13 19Z',
    Bunny:'M12 34C8 26 7 4 14 3C21 2 23 18 25 23Q32 20 39 23C41 18 43 2 50 3C57 4 56 26 52 34C62 49 52 61 32 61C12 61 2 49 12 34Z',
    Moon:'M49 8C28 -5 6 9 3 30C0 50 17 64 38 60Q55 58 61 44C43 51 35 40 36 29Q36 14 49 8Z',
    Fish:'M44 20L59 12V52L44 44C27 58 9 52 3 33C9 14 27 7 44 20Z',
    Butterfly:'M30 21C17 0 1 4 3 21C4 29 9 33 16 34C1 39 6 57 19 57C25 57 30 49 32 44C34 49 39 57 45 57C58 57 63 39 48 34C55 33 60 29 61 21C63 4 47 0 34 21Z',
    Leaf:'M58 5C34 3 10 13 7 34C5 48 14 55 26 54L17 61L22 63L34 52C51 48 59 29 58 5Z',
    Dinosaur:'M3 37C11 39 13 30 22 24Q31 17 41 23L43 13C45 3 58 4 61 13L61 22L49 25L48 43L52 56H41L36 48H28L24 56H13L16 44Q7 47 3 37Z',
    Turtle:'M6 32Q10 30 16 32C17 6 50 6 52 32C62 27 66 39 58 43L53 43L54 52Q49 59 43 51H25Q20 59 14 52L15 44Q3 43 6 32Z',
    Owl:'M12 5L22 14Q32 9 42 14L52 5L52 24C63 42 52 60 32 60C12 60 1 42 12 24Z',
    Elephant:'M14 16C6 10 0 19 4 30Q6 39 14 37L14 54H24L26 46H35L38 54H48V36C53 45 63 39 62 31L56 28Q55 33 52 29L51 18Q45 6 29 9Q19 8 14 16Z',
    Duck:'M11 28Q4 24 4 18L17 19C19 4 41 2 44 18Q46 23 40 28C47 31 56 32 61 26C62 45 52 57 34 57C17 57 5 47 7 34Z',
    Rocket:'M32 2C44 10 49 25 47 38L58 53L43 51L39 61H25L21 51L6 53L17 38C15 25 20 10 32 2Z',
    Train:'M7 27H13V14H23V26H33V9H54V36H60V49H55Q55 59 47 59Q40 59 38 53H25Q22 59 16 59Q8 59 8 50H4V37Z',
    Boat:'M8 33H17L28 7H38V28H54L50 33H61L52 54H15Z',
    Car:'M5 33L13 30L19 17H43L53 29L59 32L61 48H54Q52 57 46 57Q39 57 37 50H25Q23 57 16 57Q10 57 8 50H3Z'
  };
  const shapeNames=Object.keys(shapes);
  const icingColors=['#e72e54','#197ee5','#10a65a','#a13be2','#f0a21b','#0d9da8','#e344a6','#e46b28','#6263dc','#8ca512'];
  const icingPositions={
    Round:[32,32,34],Star:[32,34,26],Heart:[32,29,30],Bear:[32,35,32],
    Bunny:[32,43,30],Moon:[19,33,23],Fish:[27,32,27],Butterfly:[32,32,26],
    Leaf:[32,32,27],Dinosaur:[32,35,23],Turtle:[34,33,26],Owl:[32,35,30],
    Elephant:[32,29,26],Duck:[30,39,27],Rocket:[32,34,25],Train:[32,39,26],
    Boat:[32,43,24],Car:[32,37,27]
  };
  const collections={
    numbers:Array.from({length:50},(_,i)=>String(i+1)),
    letters:Array.from({length:26},(_,i)=>String.fromCharCode(65+i))
  };
  const ageStock=(kind,age)=>collections[kind].slice(0,Math.ceil(collections[kind].length*(age-1)/4));
  function cookieBatches(stock){
    const batches=Array.from({length:Math.ceil(stock.length/4)},(_,i)=>stock.slice(i*4,i*4+4));
    if(batches.at(-1).length===1&&batches.length>1)batches.at(-1).unshift(batches.at(-2).pop());
    return batches;
  }
  function artTile(index){
    return {atlas:Math.floor(index/9)+1,column:index%3,row:Math.floor((index%9)/3)};
  }

  function installCookieArt(){
    const patterns=document.getElementById('cookie-art-patterns');
    patterns.insertAdjacentHTML('beforeend',shapeNames.map((name,index)=>{
      const {atlas,column,row}=artTile(index);
      const mirror=['Dinosaur','Duck','Train'].includes(name)?' transform="translate(64 0) scale(-1 1)"':'';
      return '<pattern id="cookie-art-'+name+'" width="64" height="64" patternUnits="userSpaceOnUse">'
        +'<rect width="64" height="64" fill="url(#cookie-baked-texture) #e7a458"/>'
        +'<image href="cookie-thumbnails-'+atlas+'.png" x="'+(-68*column-2)+'" y="'+(-68*row-2)+'" width="204" height="204"'+mirror+'/>'
        +'</pattern>';
    }).join(''));
    patterns.insertAdjacentHTML('beforeend',icingColors.map((color,index)=>
      '<linearGradient id="cookie-icing-'+index+'" x1="0" y1="0" x2="0" y2="1">'
      +'<stop offset="0" stop-color="color-mix(in srgb,'+color+' 68%,white)"/>'
      +'<stop offset=".45" stop-color="'+color+'"/><stop offset="1" stop-color="color-mix(in srgb,'+color+' 86%,black)"/></linearGradient>'
    ).join(''));
  }

  function icing(value,x,y,size){
    const index=(/^\d+$/.test(value)?Number(value)-1:value.charCodeAt(0)-65)%icingColors.length;
    const fontSize=size*(value.length>1?.78:/[MW]/.test(value)?.85:1);
    const attrs=`x="${x}" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="${fontSize}" stroke-linejoin="round" paint-order="stroke fill"`;
    return `<text ${attrs} y="${y+1.15}" fill="#744329" stroke="#744329" stroke-width="2.2" aria-hidden="true">${value}</text><text class="cookie-icing" ${attrs} y="${y}" fill="url(#cookie-icing-${index}) ${icingColors[index]}" stroke="#fff6df" stroke-width="1.4" data-icing-color="${icingColors[index]}">${value}</text>`;
  }

  function cookiePicture(value,shape){
    const [x,y,size]=icingPositions[shape];
    return `<svg class="cookie-art" viewBox="0 0 64 64" aria-hidden="true"><path d="${shapes[shape]}" fill="url(#cookie-art-${shape}) #e7a458" stroke="#743c23" stroke-width="2.3" stroke-linejoin="round"/>${icing(value,x,y,size)}</svg>`;
  }

  function pocketPicture(value){
    return `<svg class="cookie-pocket-label" viewBox="0 0 64 64" aria-hidden="true">${icing(value,32,32,38)}</svg>`;
  }

  function trayPicture(quantity,shape){
    const placeholder='<svg class="cookie-placeholder" viewBox="0 0 64 64" aria-hidden="true"><path d="'+shapes[shape]+'" fill="#fff" stroke="#008bc4" stroke-width="1.25" stroke-linejoin="round"/></svg>';
    return placeholder+cookiePicture(quantity,shape);
  }

  function shuffled(values){
    const result=[...values];
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }

  function mount(root,shapeStrip,{progress,feedback,praise}){
    const tray=root.querySelector('[data-cookie-tray]');
    const spots=root.querySelector('[data-cookie-spots]');
    const message=root.querySelector('[data-cookie-status]');
    const next=root.querySelector('[data-cookie-next]');
    const demoButton=document.getElementById('show-me');
    const kindButtons=[...root.querySelectorAll('[data-cookie-kind]')];
    const pocketTitle=root.querySelector('[data-cookie-pocket-title]');
    let batch=0,selected=null,drag=null,muteClick=null,advanceTimer=null,shape='Round';
    let age=2,kind='numbers',stock=[],batches=[];
    let demoMotion=null;
    installCookieArt();
    const lastOrder=new Map();
    const matches={numbers:new Set(),letters:new Set()};
    let placed=new Set();

    function report(text){
      message.textContent=text;
      progress(matches[kind].size,stock.length);
    }

    function selectCollection(index=0){
      stock=ageStock(kind,age);
      batches=cookieBatches(stock);
      batch=index;
      lastOrder.clear();
      pocketTitle.textContent=kind==='numbers'?'Number pockets':'Letter pockets';
      for(const button of kindButtons){
        const key=button.dataset.cookieKind,values=ageStock(key,age);
        button.textContent=(key==='numbers'?'Numbers ':'Letters ')+values[0]+'–'+values.at(-1);
        button.setAttribute('aria-pressed',String(kind===key));
      }
      build();
    }
    const word=()=>kind==='numbers'?'number':'letter';

    function showShapes(){
      shapeStrip.hidden=false;
      shapeStrip.setAttribute('aria-label','Choose cookie shape');
      shapeStrip.innerHTML=shapeNames.map((name,index)=>{
        const {atlas,column,row}=artTile(index);
        return '<button type="button" class="item-chip cookie-shape" data-cookie-shape="'+name+'" aria-pressed="'+(shape===name)+'">'
          +'<span class="cookie-shape-image" data-atlas="'+atlas+'" style="background-position:'+column*50+'% '+row*50+'%" aria-hidden="true"></span>'
          +'<span>'+name+'</span></button>';
      }).join('');
    }

    function setShape(name){
      stopDemo();
      cancelDrag();
      shape=name;
      for(const button of shapeStrip.querySelectorAll('[data-cookie-shape]')){
        button.setAttribute('aria-pressed',String(button.dataset.cookieShape===shape));
      }
      for(const button of tray.querySelectorAll('[data-cookie-value]'))button.innerHTML=trayPicture(button.dataset.cookieValue,shape);
      for(const spot of spots.querySelectorAll(':disabled')){
        spot.innerHTML=cookiePicture(spot.dataset.cookieSpot,shape);
      }
    }

    function queueNext(){
      clearTimeout(advanceTimer);
      advanceTimer=setTimeout(advance,2100);
    }

    function clearHint(){
      root.querySelectorAll('.cookie-demo').forEach(button=>button.classList.remove('cookie-demo'));
    }

    function choose(value){
      clearHint();
      selected=value;
      for(const cookie of tray.querySelectorAll('[data-cookie-value]')){
        cookie.setAttribute('aria-pressed',String(cookie.dataset.cookieValue===selected));
      }
      if(selected!==null)report('Now choose the matching '+word()+'.');
    }

    function match(cookieValue,spot){
      const value=spot.dataset.cookieSpot;
      if(placed.has(value)||placed.has(cookieValue))return;
      if(cookieValue!==value){
        report('Look at the icing and try the matching '+word()+'.');
        return;
      }
      placed.add(value);
      matches[kind].add(value);
      const cookie=tray.querySelector('[data-cookie-value="'+value+'"]');
      const focused=document.activeElement===cookie||document.activeElement===spot;
      choose(null);
      markPlaced(cookie,spot,value);
      feedback();
      const done=placed.size===batches[batch].length;
      if(done){
        next.hidden=false;
        const last=batch===batches.length-1;
        next.textContent=last?'Play again':'Next batch';
        const all=matches[kind].size===stock.length;
        report(all?'You matched all '+stock.length+' cookies!':last?'You matched this batch!':'All matched! Here comes the next board.');
        praise?.(all?'You matched all the cookies!':'You matched the batch!',true);
        if(!last)queueNext();
      }else{
        report(value+' matched! Pick another cookie.');
      }
      if(focused)(done?next:tray.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
    }

    function cancelDrag(){
      if(!drag)return;
      const {button}=drag;
      drag=null;
      button.classList.remove('cookie-dragging');
      button.style.removeProperty('--cookie-dx');
      button.style.removeProperty('--cookie-dy');
    }

    function markPlaced(cookie,spot,value){
      cookie.disabled=true;
      spot.innerHTML=cookiePicture(value,shape);
      spot.setAttribute('aria-label',value+' matched');
      spot.disabled=true;
    }

    function build(){
      stopDemo();
      clearTimeout(advanceTimer);
      cancelDrag();
      selected=null;
      muteClick=null;
      next.hidden=true;
      const values=batches[batch],order=shuffled(values);
      if(order.join(',')===lastOrder.get(batch))order.push(order.shift());
      lastOrder.set(batch,order.join(','));
      root.dataset.batchSize=String(values.length);
      root.style.setProperty('--cookie-batch-size',values.length);
      spots.innerHTML=order.map(value=>'<button type="button" class="cookie-spot" data-cookie-spot="'+value+'" aria-label="'+word()+' '+value+'">'+pocketPicture(value)+'</button>').join('');
      tray.innerHTML=shuffled(values).map(value=>'<button type="button" class="cookie-piece" data-cookie-value="'+value+'" aria-label="Cookie with '+word()+' '+value+'" aria-pressed="false">'+trayPicture(value,shape)+'</button>').join('');
      placed=new Set(values.filter(value=>matches[kind].has(value)));
      for(const value of placed){
        markPlaced(tray.querySelector('[data-cookie-value="'+value+'"]'),spots.querySelector('[data-cookie-spot="'+value+'"]'),value);
      }
      if(placed.size===values.length){
        next.hidden=false;
        next.textContent=batch===batches.length-1?'Play again':'Next batch';
      }
      report(placed.size===values.length?'You matched this batch!':'Tap or drag each cookie to its matching '+word()+'.');
      root.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }

    root.addEventListener('click',event=>{
      const collection=event.target.closest('[data-cookie-kind]');
      if(collection&&collection.dataset.cookieKind!==kind){
        kind=collection.dataset.cookieKind;
        selectCollection();
        return;
      }
      if(event.target.closest('[data-cookie-value],[data-cookie-spot]'))stopDemo();
      const cookie=event.target.closest('[data-cookie-value]');
      if(cookie){
        if(muteClick===cookie&&event.detail!==0){muteClick=null;return;}
        choose(cookie.dataset.cookieValue);
        if(event.detail===0)spots.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
        return;
      }
      const spot=event.target.closest('[data-cookie-spot]');
      if(!spot)return;
      if(selected===null)report('Choose a cookie first.');
      else match(selected,spot);
    });

    tray.addEventListener('pointerdown',event=>{
      const button=event.target.closest('[data-cookie-value]');
      if(!button||button.disabled||!event.isPrimary||event.button!==0)return;
      stopDemo();
      muteClick=null;
      drag={button,id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
    });
    window.addEventListener('pointermove',event=>{
      if(drag?.id!==event.pointerId)return;
      const x=event.clientX-drag.x,y=event.clientY-drag.y;
      if(!drag.moved&&Math.hypot(x,y)<9)return;
      drag.moved=true;
      drag.button.classList.add('cookie-dragging');
      drag.button.style.setProperty('--cookie-dx',x+'px');
      drag.button.style.setProperty('--cookie-dy',y+'px');
    });
    window.addEventListener('pointerup',event=>{
      if(drag?.id!==event.pointerId)return;
      const {button,moved}=drag;
      cancelDrag();
      if(!moved)return;
      muteClick=button;
      const spot=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-cookie-spot]:not(:disabled)');
      choose(button.dataset.cookieValue);
      if(spot&&spots.contains(spot))match(button.dataset.cookieValue,spot);
    });
    window.addEventListener('pointercancel',event=>{if(drag?.id===event.pointerId)cancelDrag();});
    function advance(){
      const focus=document.activeElement===next;
      if(batch===batches.length-1)matches[kind].clear();
      batch=(batch+1)%batches.length;
      build();
      if(focus)tray.querySelector('button')?.focus({preventScroll:true});
    }
    next.addEventListener('click',advance);
    shapeStrip.addEventListener('click',event=>{
      const button=event.target.closest('[data-cookie-shape]');
      if(button&&!root.hidden)setShape(button.dataset.cookieShape);
    });

    function stopDemo() {
      demoMotion?.stop();
    }

    async function demo(){
      if(demoMotion){stopDemo();return;}
      const cookie=tray.querySelector('button:not(:disabled)');
      if(!cookie||root.hidden)return;
      cancelDrag();
      const value=cookie.dataset.cookieValue;
      const spot=spots.querySelector('[data-cookie-spot="'+value+'"]');
      const texture=cookie.querySelector('svg:not(.cookie-placeholder)');
      const sprite=texture.cloneNode(true);
      const from=texture.getBoundingClientRect(),to=spot.getBoundingClientRect();
      const size=Math.min(to.height,to.width)*.76;
      const motion=window.SaNaDemoMotion.start('cookies');
      demoMotion=motion;
      demoButton.setAttribute('aria-pressed','true');
      cookie.classList.add('cookie-demo');
      const before=message.textContent;
      const fly=motion.carry(sprite,from,{left:to.left+(to.width-size)/2,top:to.top+(to.height-size)/2,width:size,height:size});
      texture.style.visibility='hidden';
      cookie.querySelector('.cookie-placeholder').style.visibility='visible';
      motion.signal.addEventListener('abort',()=>{
        demoMotion=null;
        clearHint();
        texture.style.removeProperty('visibility');
        cookie.querySelector('.cookie-placeholder')?.style.removeProperty('visibility');
        demoButton.setAttribute('aria-pressed','false');
        message.textContent=before;
      },{once:true});
      message.textContent='Demo: find '+value+' in colorful icing on this cookie.';
      if(!await motion.pause(1250))return;
      spot.classList.add('cookie-demo');
      message.textContent='Demo: drag the cookie to '+value+'.';
      if(!await fly.slide())return;
      message.textContent='Demo: '+value+' matches the same '+word()+'. Now you try.';
      if(await motion.pause(1700))stopDemo();
    }

    window.addEventListener('resize',stopDemo);
    window.addEventListener('pagehide',stopDemo);

    return {
      cancelDrag,stopDemo,demo,
      reset(nextAge){
        if(age!==nextAge){kind='numbers';matches.numbers.clear();matches.letters.clear();}
        else matches[kind].clear();
        age=nextAge;selectCollection();showShapes();
      },
      show(nextAge){
        if(age!==nextAge||!spots.childElementCount)this.reset(nextAge);
        else report(message.textContent);
        showShapes();
      },
      bookPages(nextAge,openRoom){
        const pages=Object.keys(collections).flatMap(collection=>cookieBatches(ageStock(collection,nextAge)).map((values,index)=>({
          key:collection+'/'+index,
          label:'Cookies · '+values[0]+'–'+values.at(-1),
          open(){
            openRoom();
            if(age===nextAge&&kind===collection&&batch===index)return;
            kind=collection;
            selectCollection(index);
          }
        })));
        return {pages,current:kind+'/'+batch};
      },
      leave(){clearTimeout(advanceTimer);cancelDrag();stopDemo();clearHint();}
    };
  }

  window.SaNaCookieCounting={mount};
})();
