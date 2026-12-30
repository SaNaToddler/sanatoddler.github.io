(() => {
  'use strict';
  // Each path runs from the start of a pen stroke to its end. A point marks a tap.
  const oval='M1 -34C-34 -34 -34 34 0 34C34 34 34 -34 1 -34';
  const round='M19 -15C-9 -36 -36 0 -18 24C-8 37 12 35 20 20';
  const loop='M19 -15C-9 -36 -36 0 -18 24C-8 37 12 35 19 21';
  window.sanaHandwriting={
    A:['M0 -33L-27 34','M0 -33L27 34','M-15 9H15'],
    B:['M-23 -34V34','M-23 -34H1C32 -34 32 -1 1 -1H-23','M4 -1C35 -1 35 34 3 34H-23'],
    C:['M25 -24C-5 -53 -33 -24 -31 4C-29 34 1 46 25 25'],
    D:['M-23 -34V34','M-23 -34H-8C42 -34 42 34 -8 34H-23'],
    E:['M-22 -34V34','M-22 -34H25','M-22 -1H15','M-22 34H25'],
    F:['M-22 -34V34','M-22 -34H25','M-22 -1H15'],
    G:['M25 -24C-5 -53 -33 -24 -31 4C-29 34 2 47 25 24V4','M4 4H25'],
    H:['M-24 -34V34','M-24 0H24','M24 -34V34'],
    I:['M0 -34V34','M-18 -34H18','M-18 34H18'],
    J:['M18 -34V13Q18 46 -11 31Q-21 26 -22 16','M-7 -34H31'],
    K:['M-24 -34V34','M24 -34L-24 7','M-4 -10L26 34'],
    L:['M-20 -34V34','M-20 34H25'],
    M:['M-30 -34V34','M-30 -34L0 12','M0 12L30 -34','M30 -34V34'],
    N:['M-24 -34V34','M-24 -34L24 34','M24 34V-34'],
    O:[oval],
    P:['M-22 -34V34','M-22 -34H3C33 -34 33 2 3 2H-22'],
    Q:[oval,'M10 16L29 38'],
    R:['M-22 -34V34','M-22 -34H3C33 -34 33 2 3 2H-22','M1 2L26 34'],
    S:['M22 -24C4 -48 -32 -30 -23 -9C-16 6 20 -2 25 17C31 42 -11 45 -26 25'],
    T:['M0 -34V34','M-28 -34H28'],
    U:['M-25 -34V8C-25 43 25 43 25 8V-34'],
    V:['M-27 -34L0 34','M27 -34L0 34'],
    W:['M-35 -34L-19 34','M-19 34L0 -13','M0 -13L19 34','M19 34L35 -34'],
    X:['M-25 -34L25 34','M25 -34L-25 34'],
    Y:['M-26 -34L0 0','M26 -34L0 0','M0 0V34'],
    Z:['M-24 -34H24','M24 -34L-24 34','M-24 34H24'],
    a:[loop,'M20 -20V32'],
    b:['M-21 -36V32','M-21 -12C0 -36 30 -16 22 14C17 35 -8 39 -21 22'],
    c:[round],
    d:[loop,'M20 -36V32'],
    e:['M-21 4H23','M23 4C23 -17 6 -27 -10 -18C-39 -3 -18 53 21 25'],
    f:['M20 -33C1 -45 -10 -28 -10 -13V32','M-23 -12H14'],
    g:[loop,'M20 -20V32C20 58 -8 62 -22 45'],
    h:['M-21 -36V32','M-21 -8C-9 -29 21 -27 21 -4V32'],
    i:['M0 -17V32',[0,-34,false]],
    j:['M7 -17V36Q7 61 -15 49',[7,-34,false]],
    k:['M-20 -36V32','M20 -19L-20 12','M-3 -2L22 32'],
    l:['M0 -36V32'],
    m:['M-34 -19V32','M-34 -7C-26 -27 0 -24 0 -4V32','M0 -7C8 -27 34 -24 34 -4V32'],
    n:['M-21 -19V32','M-21 -8C-9 -29 21 -27 21 -4V32'],
    o:['M0 -21C-30 -21 -30 33 0 33C30 33 30 -21 0 -21'],
    p:['M-21 -19V54','M-21 -11C0 -36 30 -16 22 14C17 35 -8 39 -21 22'],
    q:[loop,'M20 -20V54'],
    r:['M-15 -19V32','M-15 -7Q-4 -28 16 -18'],
    s:['M19 -14C7 -29 -24 -21 -19 -6C-14 8 20 3 21 17C23 37 -9 39 -22 24'],
    t:['M-6 -34V17Q-6 37 15 29','M-23 -15H17'],
    u:['M-20 -20V10C-20 39 20 42 20 10V-20'],
    v:['M-23 -20L0 33','M0 33L23 -20'],
    w:['M-32 -20L-17 32','M-17 32L0 -7','M0 -7L17 32','M17 32L32 -20'],
    x:['M-21 -20L21 32','M21 -20L-21 32'],
    y:['M-22 -20V7C-22 34 13 40 21 14','M21 -20V30C21 55 -7 63 -22 47'],
    z:['M-21 -20H21','M21 -20L-21 32','M-21 32H21'],
    0:['M19 -25C8 -44 -25 -39 -25 -8V9C-25 44 25 44 25 9V-8Q25 -19 19 -25'],
    1:['M-23 -24L1 -34','M1 -34V34','M-24 34H25'],
    2:['M-24 -19C-20 -43 23 -42 25 -17C27 1 -4 12 -24 34','M-24 34H25'],
    3:['M-23 -24C-8 -43 26 -35 24 -17Q23 -2 1 -2','M9 0C36 6 32 35 4 35Q-14 37 -25 24'],
    4:['M15 -34L-25 11H28','M15 -34V34'],
    5:['M-20 -34L-23 0C-4 -14 26 -6 25 15C23 40 -8 41 -24 25','M-20 -34H24'],
    6:['M18 -30C-10 -47 -33 -7 -24 20C-16 43 26 38 25 12C24 -11 -10 -15 -25 3'],
    7:['M-25 -34H26','M26 -34L-13 34'],
    8:['M1 -35C-29 -36 -34 -13 0 -3C37 9 32 35 0 35Q-17 35 -23 23','M-25 22Q-30 5 0 -3C29 -13 32 -24 17 -32'],
    9:['M18 -23C1 -49 -30 -31 -27 -7C-24 16 13 18 22 -4Q26 -14 18 -23','M25 4C24 24 7 35 -13 37'],
    '●':[[0,-3,false]],'—':['M-36 -3H36'],'|':['M0 -40V34'],
    '○':['M0 -37C-46 -37 -46 33 0 33C46 33 46 -37 0 -37'],
    '+':['M-35 -3H35','M0 -38V32'],'−':['M-35 -3H35'],'=':['M-35 -16H35','M-35 10H35'],
    '×':['M-28 -31L28 25','M28 -31L-28 25'],'÷':['M-35 -3H35',[0,-27,false],[0,21,false]]
  };
  // White Board's printed forms match the small lowercase letter labels.
  const printedLowercase={
    a:['M-17 -17C-7 -23 8 -23 14 -15Q19 -9 19 4V24Q19 29 23 32',
       'M19 6C11 2 -8 2 -16 9C-24 16 -22 28 -12 31C0 35 13 30 19 23'],
    g:['M22 -25L14 -17C7 -23 -7 -23 -14 -17C-24 -8 -19 8 -9 12C2 18 16 12 18 1Q20 -10 14 -17',
       'M-9 12C-16 14 -22 20 -18 25C-14 30 -5 27 5 27C17 27 22 33 22 42C22 54 8 59 -5 57Q-15 56 -23 50'],
    i:['M-8 -18H2V32',[2,-34,false]],
    j:['M-9 -18H5V34Q5 51 -15 51',[5,-34,false]],
    l:['M-4 -40V24Q-4 33 4 32'],
    u:['M-19 -20V13C-19 30 -11 32 -2 32Q9 32 17 24','M17 -20V32'],
    y:['M-22 -20L1 29','M23 -20L-4 43Q-9 54 -21 54']
  };
  // Lowercase cursive follows the same four bands as the White Board ruled paper.
  const cursiveHandwriting={
    a:['M-35 34Q-20 23 -12 9C-5 -3 12 -3 12 9C11 22 1 34 -10 34C-26 34 -18 15 -12 9C-3 -1 6 -1 13 4Q8 17 5 27Q3 40 24 20'],
    b:['M-34 34C-19 25 -12 2 -5 -17Q4 -39 11 -33C23 -23 4 2 -7 10C-18 22 -20 34 -8 34C2 34 9 20 11 8Q14 -2 19 2Q24 5 17 12Q17 20 33 15'],
    c:['M-35 34Q-20 25 -13 11C-5 -2 13 -4 14 5Q14 11 8 9C6 1 -3 3 -10 14C-19 29 -12 37 -1 34Q9 32 24 19'],
    d:['M-35 34Q-20 24 -12 10C-4 -3 13 -4 14 8C14 20 2 34 -9 34C-24 34 -20 17 -12 10Q-1 -3 14 5L24 -34Q12 2 5 27Q3 40 25 20'],
    e:['M-34 34Q-18 26 -8 16C3 6 -1 -4 -9 1C-20 7 -23 34 -7 34Q4 34 25 19'],
    f:['M-34 34C-20 25 -12 5 -5 -15Q6 -39 13 -33C23 -26 7 -3 -4 8Q-13 25 -21 48C-33 82 -7 62 -6 35Q-5 22 -13 19Q3 24 27 16'],
    g:['M-35 34Q-20 24 -12 10C-4 -3 13 -4 14 8C14 20 2 34 -9 34C-24 34 -20 17 -12 10Q-1 -3 14 5L-1 50Q-8 68 -18 68C-32 67 -27 53 -13 45L26 20'],
    h:['M-34 34C-20 24 -11 2 -3 -17Q7 -40 15 -32C25 -23 3 3 -10 13L-17 34Q-4 0 10 0Q23 1 14 17L10 27Q5 40 27 18'],
    i:['M-28 34Q-14 25 0 0L-9 25Q-15 43 24 19', [4,-18,false]],
    j:['M-27 34Q-15 24 3 0L-10 49Q-16 68 -24 68C-39 68 -31 52 -16 44L25 18', [6,-18,false]],
    k:['M-35 34C-19 24 -10 0 -1 -20Q9 -39 15 -33C25 -23 3 3 -10 14L-17 34Q-2 9 8 4Q20 -3 20 5Q19 13 5 18Q15 16 13 24Q11 41 29 18'],
    l:['M-34 34C-18 25 -10 5 -3 -15Q6 -39 14 -33C24 -24 2 5 -12 20Q-18 34 -8 34Q2 34 22 18'],
    m:['M-41 34Q-29 24 -17 0L-28 34Q-12 0 0 0Q12 0 6 13L-2 34Q13 0 25 0Q38 0 29 17L25 26Q20 40 43 19'],
    n:['M-36 34Q-24 24 -12 0L-23 34Q-6 0 7 0Q21 0 11 18L8 27Q3 41 26 19'],
    o:['M-34 34Q-21 24 -13 11C-2 -5 17 -4 17 10C17 24 6 34 -7 34C-19 34 -21 22 -13 12Q-4 -2 9 1Q6 15 29 13'],
    p:['M-35 34Q-21 24 -8 0L-28 68Q-19 37 -13 21C-7 6 2 0 10 0C25 0 21 20 8 30Q-1 34 -11 28Q4 41 31 19'],
    q:['M-35 34Q-20 24 -12 10C-4 -3 13 -4 14 8C14 20 2 34 -9 34C-24 34 -20 17 -12 10Q-1 -3 14 5L-3 62Q-5 68 0 68C11 67 13 48 3 43Q15 34 27 20'],
    r:['M-34 34Q-17 21 -12 5Q-9 -3 -5 0Q-2 4 -9 10Q-4 14 11 6L1 26Q-6 41 26 18'],
    s:['M-34 34Q-15 21 -3 0Q2 11 8 20Q14 31 4 34Q-7 36 -16 27Q-5 39 12 30L27 18'],
    t:['M-34 34Q-12 17 5 -18L-9 24Q-14 44 25 19','M-16 3H16'],
    u:['M-34 34Q-23 24 -9 0L-17 23Q-24 47 -5 29Q4 21 12 0L3 26Q-2 42 25 19'],
    v:['M-34 34Q-23 24 -12 4Q-7 -3 -4 1Q1 5 -9 23Q-16 39 -4 34C5 29 12 15 15 4Q17 -2 21 2Q24 6 17 12Q17 21 33 14'],
    w:['M-42 34Q-31 24 -19 0L-28 22Q-36 41 -24 34Q-14 28 -2 1L-11 25Q-17 43 -3 34C7 28 14 16 17 4Q20 -3 24 2Q27 6 21 12Q20 21 38 13'],
    x:['M-33 34Q-22 24 -15 9Q-9 -3 -2 2Q3 6 -2 21Q-7 38 4 34Q15 32 26 19','M-17 32Q-3 26 16 4'],
    y:['M-36 34Q-24 24 -12 0L-21 23Q-27 45 -10 29Q0 20 10 0L-3 46Q-12 68 -23 68C-36 68 -32 54 -17 46L26 19'],
    z:['M-35 34Q-20 25 -15 11Q-10 0 1 0Q14 0 11 10Q8 17 -5 19Q9 17 5 31L-3 54Q-9 68 -20 68C-35 67 -29 53 -14 45L26 19']
  };
  const alphabetExamples=['Apple','Bee','Car','Duck','Elephant','Fish','Grapes','House','Ice cream','Jellyfish','Koala','Ladybug','Milk','Nest','Octopus','Pizza','Queen','Rabbit','Sun','Tree','Umbrella','Volcano','Watermelon','Xylophone','Yarn','Zebra'];
  function categoryPicker(guideSelect,label){
    let guideTrigger=null,guideMenu=null;
    if(typeof HTMLElement.prototype.showPopover==='function'){
      guideTrigger=document.createElement('button');
      guideTrigger.type='button';
      guideTrigger.id=guideSelect.id+'-trigger';
      guideTrigger.className='writing-category-trigger';
      guideTrigger.hidden=true;
      guideTrigger.setAttribute('aria-expanded','false');
      guideTrigger.setAttribute('aria-controls',guideSelect.id+'-menu');
      guideSelect.after(guideTrigger);
      guideMenu=document.createElement('div');
      guideMenu.id=guideSelect.id+'-menu';
      guideMenu.className='writing-category-menu';
      guideMenu.setAttribute('popover','auto');
      guideMenu.setAttribute('role','group');
      guideMenu.setAttribute('aria-label',label+' categories');
      for(const option of guideSelect.options){
        const choice=document.createElement('button');
        choice.type='button';
        choice.textContent=option.text;
        choice.dataset.category=option.value;
        choice.addEventListener('click',()=>{
          guideSelect.value=option.value;
          guideSelect.dispatchEvent(new Event('change'));
          guideMenu.hidePopover();
          guideTrigger.focus({preventScroll:true});
        });
        guideMenu.append(choice);
      }
      document.body.append(guideMenu);
      guideTrigger.addEventListener('click',()=>{
        if(guideMenu.matches(':popover-open')){guideMenu.hidePopover();return;}
        updateGuidePicker();
        const rect=guideTrigger.getBoundingClientRect();
        const edge=8,gap=3;
        const width=Math.min(innerWidth-edge*2,Math.max(168,rect.width));
        const below=Math.max(0,innerHeight-rect.bottom-gap-edge);
        const above=Math.max(0,rect.top-gap-edge);
        guideMenu.style.width=width+'px';
        guideMenu.style.left=Math.max(edge,Math.min(rect.left,innerWidth-width-edge))+'px';
        guideMenu.style.maxHeight=Math.max(below,above)+'px';
        guideMenu.showPopover();
        const opensUp=guideMenu.scrollHeight>below&&above>below;
        guideMenu.style.top=opensUp?'auto':rect.bottom+gap+'px';
        guideMenu.style.bottom=opensUp?innerHeight-rect.top+gap+'px':'auto';
        guideMenu.style.maxHeight=(opensUp?above:below)+'px';
        const selected=guideMenu.querySelector('[aria-current="true"]');
        selected?.focus({preventScroll:true});
        if(selected)guideMenu.scrollTop=Math.max(0,selected.offsetTop+selected.offsetHeight-guideMenu.clientHeight);
      });
      guideMenu.addEventListener('toggle',event=>guideTrigger.setAttribute('aria-expanded',String(event.newState==='open')));
      window.addEventListener('resize',()=>{if(guideMenu.matches(':popover-open'))guideMenu.hidePopover();});
    }
    function updateGuidePicker(){
      if(!guideTrigger)return;
      const selected=guideSelect.selectedOptions[0].text;
      guideTrigger.textContent=selected;
      guideTrigger.setAttribute('aria-label',label+' category: '+selected);
      for(const choice of guideMenu.children)choice.setAttribute('aria-current',String(choice.dataset.category===guideSelect.value));
    }
    return {trigger:guideTrigger,menu:guideMenu,sync:updateGuidePicker};
  }

  function renderExample(value,example,exampleImage,quantityGrid){
    const isLetter=/^[A-Za-z]$/.test(value);
    const quantity=/^[1-9][0-9]*$/.test(value)?Number(value):0;
    const caption=example.querySelector('figcaption');
    const kind=isLetter?'letter':quantity?'quantity':'';
    example.dataset.kind=kind;
    example.hidden=!kind;
    exampleImage.hidden=!isLetter;
    quantityGrid.hidden=!quantity;
    quantityGrid.replaceChildren();
    if(quantity){
      const columns=Math.min(5,quantity);
      quantityGrid.style.setProperty('--quantity-columns',String(columns));
      quantityGrid.style.setProperty('--portrait-quantity-columns',String(Math.min(10,quantity)));
      quantityGrid.append(...Array.from({length:quantity},()=>document.createElement('span')));
      caption.textContent=quantity+(quantity===1?' apple':' apples');
      return;
    }
    if(!isLetter){
      caption.textContent='';
      return;
    }
    const index=value.toUpperCase().charCodeAt(0)-65;
    const first=index<16;
    const tile=first?index:index-16;
    const rows=first?4:3;
    const word=alphabetExamples[index];
    exampleImage.style.backgroundImage='url(alphabet-art-'+(first?'a-p':'q-z')+'-transparent-v374.png)';
    exampleImage.style.backgroundSize='400% '+rows*100+'%';
    exampleImage.style.backgroundPosition=(tile%4)*100/3+'% '+Math.floor(tile/4)*100/(rows-1)+'%';
    exampleImage.setAttribute('aria-label',word);
    caption.textContent=value+' · '+word;
  }
  function tracingStrokes(value,category){
    if(!value)return [];
    const alphabet=category==='cursive'?cursiveHandwriting:window.sanaHandwriting;
    const print=category==='lower'?printedLowercase:null;
    return [...value].flatMap((character,i)=>{
      const x=(i-(value.length-1)/2)*68;
      const shape=print?.[character]||alphabet[character]||[];
      return shape.map((stroke,i)=>({x,stroke,step:i+1,earlyArrow:i===0&&/^[OoQ]$/.test(character)}));
    });
  }
  function guideShape({x,stroke},className=''){
    return typeof stroke==='string'
      ?'<path class="'+className+'" transform="translate('+x+' 0)" d="'+stroke+'"/>'
      :'<circle cx="'+(x+stroke[0])+'" cy="'+stroke[1]+'" r="5.2"/>';
  }
  function arrangeWord(strokeGroups,guideArt){
    const measure=document.createElementNS(guideArt.namespaceURI,'g');
    measure.setAttribute('visibility','hidden');
    measure.innerHTML=strokeGroups.map(strokes=>'<g>'+strokes.map(item=>guideShape(item)).join('')+'</g>').join('');
    guideArt.append(measure);
    const boxes=Array.from(measure.children,glyph=>glyph.getBBox());
    measure.remove();
    const gap=22;
    const width=boxes.reduce((sum,box)=>sum+box.width,0)+gap*(boxes.length-1);
    let cursor=-width/2,step=0;
    return strokeGroups.flatMap((strokes,index)=>{
      const box=boxes[index];
      const offset=cursor-box.x;
      cursor+=box.width+gap;
      return strokes.map(stroke=>({...stroke,x:stroke.x+offset,step:++step}));
    });
  }
  function renderGuide(value,guideArt,guideOrder,category,strokes=tracingStrokes(value,category),context=[]){
    guideArt.innerHTML=context.map(item=>guideShape(item,'guide-context')).join('')
      +strokes.filter(({stroke})=>typeof stroke==='string').map(item=>guideShape(item,'guide-outline')).join('')
      +strokes.map(item=>guideShape(item,'guide-interior')).join('');
    guideOrder.innerHTML=strokes.map(item=>typeof item.stroke==='string'
      ?guideShape(item,'guide-arrow guide-dashes'):'<g/>').join('');
    const arrows=[],markers=[],positions=[];
    for(const [i,node] of [...guideOrder.children].entries()){
      const {x,step,earlyArrow,stroke,dotLabelOffset,showRouteArrows,arrowFractions}=strokes[i];
      if(node.localName!=='path'){
        const [dx,dy]=dotLabelOffset||[0,0];
        if(stroke[2]!==false)markers.push(guideStepMarker(x+stroke[0]+dx,stroke[1]+dy,step));
        continue;
      }
      const length=node.getTotalLength();
      let start=node.getPointAtLength(0);
      for(let distance=12;distance<length*.65&&positions.some(p=>Math.hypot(p.x-x-start.x,p.y-start.y)<11);distance+=6){
        start=node.getPointAtLength(distance);
      }
      const marker={x:x+start.x,y:start.y};
      strokes[i].marker=marker;
      positions.push(marker);
      markers.push(guideStepMarker(marker.x,marker.y,step));
      const fractions=arrowFractions??(showRouteArrows&&length>150?[.23,.55,.86]:[earlyArrow?.18:.87]);
      for(const fraction of fractions){
        const arrow=length*fraction;
        const tip=node.getPointAtLength(arrow);
        const tail=node.getPointAtLength(Math.max(0,arrow-3));
        const angle=Math.atan2(tip.y-tail.y,tip.x-tail.x)*180/Math.PI;
        arrows.push('<path class="guide-arrow" d="M-4 -2.3L0 0L-4 2.3" transform="translate('+(x+tip.x)+' '+tip.y+') rotate('+angle+')"/>');
      }
    }
    // Paint every label after every path so crossing strokes cannot obscure it.
    guideOrder.insertAdjacentHTML('beforeend',arrows.join('')+markers.join(''));
    return strokes;
  }
  function guideStepMarker(x,y,step){
    return '<g transform="translate('+x+' '+y+')"><circle r="4.8"/><text>'+step+'</text></g>';
  }
  function surfaceControls(container,surface,initialPaper,onChange){
    const paperButtons=[...container.querySelectorAll('[data-writing-paper]')];
    const gridButton=container.querySelector('[data-writing-grid]');
    let paper,grid;
    function set(style){
      paper=style?.paper==='black'?'black':'white';
      grid=style?.grid===true;
      surface.dataset.writingPaper=paper;
      surface.toggleAttribute('data-writing-grid',grid);
      for(const button of paperButtons)button.setAttribute('aria-pressed',String(button.dataset.writingPaper===paper));
      gridButton.setAttribute('aria-pressed',String(grid));
    }
    for(const button of paperButtons)button.addEventListener('click',()=>{
      set({paper:button.dataset.writingPaper,grid});
      onChange?.({paper,grid});
    });
    gridButton.addEventListener('click',()=>{
      set({paper,grid:!grid});
      onChange?.({paper,grid});
    });
    set({paper:initialPaper,grid:false});
    return {set};
  }
  // Project a free touch onto the carved centerline. Change routes only at a
  // genuine junction; otherwise lift the ink before painting a different route.
  function projectCarvedStroke(routes,point,previous,step,finish=false){
    const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const nearest=(route,first=0,last=route.length-1)=>{
      let index=first,best=Infinity;
      for(let i=first;i<=last;i++){
        const d=distance(route[i],point);
        if(d<best){index=i;best=d;}
      }
      return {route,index,distance:best};
    };
    const travel=previous?distance(point,previous.input):0;
    const reach=Math.ceil((Math.min(24,travel)+8)/step);
    const points=[];
    const append=(route,from,to)=>{
      const direction=Math.sign(to-from);
      for(let i=from;i!==to;){i+=direction;points.push(route[i]);}
    };
    // At a shared junction, wait for the touch to show which branch it takes.
    // A small initial wobble must not color the wrong arm of the letter.
    if(previous?.pending){
      const pending=previous.pending,departure=distance(point,pending.origin);
      const span=Math.ceil((Math.min(30,departure)+8)/step);
      let choice=null;
      for(const entry of pending.entries){
        const next=nearest(entry.route,Math.max(0,entry.index-span),Math.min(entry.route.length-1,entry.index+span));
        entry.total+=next.distance;entry.samples++;
        const score=entry.total/entry.samples+next.distance;
        if(!choice||score<choice.score)choice={entry,next,score};
      }
      if(!finish&&departure<9)return {cursor:{...previous,input:point},points};
      const {entry,next}=choice;
      points.push(entry.route[entry.index]);
      append(entry.route,entry.index,next.index);
      return {cursor:{route:entry.route,index:next.index,input:point},points};
    }
    let best=null,current=null;
    for(const route of routes){
      let candidate=nearest(route);
      if(previous?.route===route){
        const local=nearest(route,Math.max(0,previous.index-reach),Math.min(route.length-1,previous.index+reach));
        if(local.distance<=7)candidate=local;
        current=candidate;
      }
      if(!best||candidate.distance<best.distance)best=candidate;
    }
    // Wobbles inside the existing groove must not jump onto crossing strokes.
    // Moving clearly into another groove still allows a natural change of route.
    if(current&&current.distance<=5.2)best=current;
    if(!best)return null;
    const cursor={route:best.route,index:best.index,input:point};
    if(!previous){
      const origin=cursor.route[cursor.index];
      const entries=routes.map(route=>nearest(route)).filter(entry=>distance(entry.route[entry.index],origin)<=1.2);
      if(entries.length>1)cursor.pending={origin:point,entries:entries.map(entry=>({...entry,total:0,samples:0}))};
      points.push(origin);
      return {cursor,points};
    }
    if(previous.route===cursor.route){
      if(Math.abs(previous.index-cursor.index)<=reach)append(cursor.route,previous.index,cursor.index);
      else points.push(null,cursor.route[cursor.index]);
      return {cursor,points};
    }
    // The shared endpoints of A, E, X, and similar letters allow a turn from
    // one stroke into another without a diagonal shortcut through the carving.
    const joinReach=Math.ceil((Math.min(18,travel)+6)/step);
    let junction=null;
    for(let i=Math.max(0,previous.index-joinReach);i<=Math.min(previous.route.length-1,previous.index+joinReach);i++){
      for(let j=Math.max(0,cursor.index-joinReach);j<=Math.min(cursor.route.length-1,cursor.index+joinReach);j++){
        const gap=distance(previous.route[i],cursor.route[j]);
        if(gap>1)continue;
        const score=gap*3+step*(Math.abs(i-previous.index)+Math.abs(j-cursor.index));
        if(!junction||score<junction.score)junction={i,j,score};
      }
    }
    if(junction){
      append(previous.route,previous.index,junction.i);
      points.push(cursor.route[junction.j]);
      append(cursor.route,junction.j,cursor.index);
    }else points.push(null,cursor.route[cursor.index]);
    return {cursor,points};
  }
  window.SaNaWriting={categoryPicker,renderExample,renderGuide,tracingStrokes,surfaceControls,projectCarvedStroke,arrangeWord};
})();
