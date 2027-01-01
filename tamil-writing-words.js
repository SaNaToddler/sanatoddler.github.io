(() => {
  const alphabet=key=>'read-books-art/v612/'+key+'.webp';
  const picture=key=>'read-books-art/v637/vocabulary/'+key+'.webp';
  const additional=key=>'read-books-art/v643/words/'+key+'.webp';
  const family=key=>'read-books-art/v650/tamil-family/'+key+'.webp';
  const habitat=(age,key)=>'game-book-art/v585/pop/'+age+'/'+key+'.webp';
  const food=key=>'read-books-art/v627/food/'+key+'.webp';

  const groups={
    words2:{label:'இரண்டெழுத்துச் சொற்கள்',size:2,words:[
      ['மாமா',additional('uncle')],['தாய்',additional('mother')],['நாய்',habitat(3,'dog')],
      ['மீன்',alphabet('f')],['பால்',alphabet('m')],['கண்',picture('eye')],
      ['கல்',picture('stone')],['பல்',additional('tooth')],['யானை',alphabet('e')],
      ['கிளி',habitat(5,'parrot')],['குடை',alphabet('u')],['கூடு',alphabet('n')]
    ]},
    words3:{label:'மூன்றெழுத்துச் சொற்கள்',size:3,words:[
      ['அம்மா',additional('mother')],['அப்பா',family('father')],['தாத்தா',family('grandfather')],
      ['பாட்டி',family('grandmother')],['ஆச்சி',family('grandmother')],['அத்தை',additional('aunt')],
      ['சித்தி',additional('aunt')],['அக்கா',family('family')],['தம்பி',family('family')],
      ['மரம்',alphabet('t')],['கடல்',picture('sea')],['பழம்',alphabet('a')]
    ]},
    words4:{label:'நான்கெழுத்துச் சொற்கள்',size:4,words:[
      ['ஐயம்மா',family('grandmother')],['ஐயப்பா',family('grandfather')],
      ['அண்ணன்',family('family')],['கப்பல்',habitat(5,'sailboat')],['வெள்ளாடு',habitat(3,'goat')],
      ['தக்காளி',food('tomato')],['சாளரம்',additional('window')],
      ['வானவில்',additional('rainbow')],['சைக்கிள்',habitat(5,'bicycle')]
    ]},
    words5:{label:'ஐந்தெழுத்துச் சொற்கள்',size:5,words:[
      ['சித்தப்பா',additional('uncle')],['சின்னம்மா',additional('aunt')],['அம்மாச்சி',family('grandmother')],['அப்பத்தா',family('grandmother')],
      ['பெரியப்பா',additional('uncle')],['குடும்பம்',family('family')],['புத்தகம்',picture('open-book')],
      ['மாம்பழம்',food('mango')],['ஒட்டகம்',habitat(4,'camel')],['வெங்காயம்','read-books-art/v628/topics/red-onion.webp']
    ]}
  };
  const relationshipArt=key=>'read-books-art/v658/tamil-family/'+key+'.webp';
  const pictures=new Map([
    ...Object.values(groups).flatMap(group=>group.words),
    ['தம்பி',relationshipArt('younger-brother')],['தங்கச்சி',relationshipArt('younger-sister')],
    ['அண்ணா',relationshipArt('older-brother')],['அக்கா',relationshipArt('older-sister')],
    ['மச்சான்',relationshipArt('brother-in-law')],['அண்ணி',relationshipArt('sister-in-law')],
    ['மதனி',relationshipArt('sister-in-law')],
    ['பெரியம்மா',additional('aunt')]
  ]);
  const sections=[
    {label:'பெற்றோர்',words:['அம்மா','அப்பா']},
    {label:'இளைய உடன்பிறப்புகள்',words:['தம்பி','தங்கச்சி']},
    {label:'மூத்த உடன்பிறப்புகள்',words:['அண்ணா','அக்கா']},
    {label:'ஆச்சி, தாத்தா',words:['ஆச்சி','தாத்தா']},
    {label:'ஐயம்மா, ஐயப்பா',words:['ஐயம்மா','ஐயப்பா']},
    {label:'தாத்தா, பாட்டி',words:['தாத்தா','பாட்டி']},
    {label:'மாமா, அத்தை மற்றும் உறவுகள்',words:['மாமா','அத்தை','மச்சான்','அண்ணி','மதனி']},
    {label:'சித்தி, சித்தப்பா',words:['சித்தி','சித்தப்பா']},
    {label:'பெரியப்பா, பெரியம்மா',words:['பெரியப்பா','பெரியம்மா']},
    {label:'அப்பத்தா, அம்மாச்சி',words:['அப்பத்தா','அம்மாச்சி']}
  ];
  const words=sections.flatMap(section=>section.words.map(word=>[word,pictures.get(word)]));
  groups.family={label:'உறவுகள்',sections,words};
  const pack='tamil-writing-relations';
  const familyCourse={vocabulary:true,sections,pack,pages:words.map(([word,image])=>[word,word,image])};
  const familyPicker=document.getElementById('tamil-family-picker');
  let familySelect,familyTrigger;
  let index=0;
  const choices=[];
  for(const {label,words} of sections){
    const group=document.createElement('div');
    group.className='family-picker-group';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',label);
    const heading=document.createElement('strong');
    heading.textContent=label;
    group.append(heading);
    for(const word of words){
      const button=document.createElement('button');
      button.type='button';
      button.textContent=word;
      button.dataset.index=String(index++);
      choices.push(button);
      group.append(button);
    }
    familyPicker.append(group);
  }
  function prepareFamilyPicker(trigger,select){
    if(typeof familyPicker.showPopover!=='function'){
      select.focus({preventScroll:true});
      try{select.showPicker?.();}catch{/* The word selector remains available. */}
      return;
    }
    familyTrigger=trigger;
    familySelect=select;
    const rect=trigger.getBoundingClientRect();
    const width=Math.min(innerWidth>=650?560:362,innerWidth-16);
    const below=innerHeight-rect.bottom-13,above=rect.top-13;
    const aboveButton=below<180&&above>below;
    familyPicker.style.width=width+'px';
    familyPicker.style.left=Math.max(8,Math.min(rect.left,innerWidth-width-8))+'px';
    familyPicker.style.top=aboveButton?'auto':rect.bottom+5+'px';
    familyPicker.style.bottom=aboveButton?innerHeight-rect.top+5+'px':'auto';
    familyPicker.style.maxHeight=Math.min(560,aboveButton?above:below)+'px';
    choices.forEach((choice,index)=>choice.setAttribute('aria-current',String(index===select.selectedIndex)));
  }
  familyPicker.addEventListener('toggle',event=>{
    if(event.newState!=='open')return;
    const selected=choices[familySelect?.selectedIndex]??choices[0];
    selected.focus({preventScroll:true});
    selected.scrollIntoView({block:'nearest'});
  });
  familyPicker.addEventListener('click',event=>{
    const button=event.target.closest('button[data-index]');
    if(!button||!familySelect)return;
    familyPicker.hidePopover();
    const index=Number(button.dataset.index);
    if(familySelect.selectedIndex!==index){
      familySelect.selectedIndex=index;
      familySelect.dispatchEvent(new Event('change',{bubbles:true}));
    }
    familyTrigger.focus({preventScroll:true});
  });
  window.addEventListener('resize',()=>{
    if(typeof familyPicker.hidePopover==='function'&&familyPicker.matches(':popover-open'))familyPicker.hidePopover();
  });
  window.SaNaTamilWritingWords={groups,pictures,pack,familyCourse,prepareFamilyPicker};
})();
