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
    ['மச்சான்',relationshipArt('brother-in-law')],['மதனி',relationshipArt('sister-in-law')],
    ['பெரியம்மா',additional('aunt')]
  ]);
  const sections=[
    {label:'பெற்றோர்',words:['அம்மா','அப்பா']},
    {label:'இளைய உடன்பிறப்புகள்',words:['தம்பி','தங்கச்சி']},
    {label:'மூத்த உடன்பிறப்புகள்',words:['அண்ணா','அக்கா']},
    {label:'ஆச்சி, தாத்தா',words:['ஆச்சி','தாத்தா']},
    {label:'ஐயம்மா, ஐயப்பா',words:['ஐயம்மா','ஐயப்பா']},
    {label:'தாத்தா, பாட்டி',words:['தாத்தா','பாட்டி']},
    {label:'மாமா, அத்தை மற்றும் உறவுகள்',words:['மாமா','அத்தை','மச்சான்','மதனி']},
    {label:'சித்தி, சித்தப்பா',words:['சித்தி','சித்தப்பா']},
    {label:'பெரியப்பா, பெரியம்மா',words:['பெரியப்பா','பெரியம்மா']},
    {label:'அப்பத்தா, அம்மாச்சி',words:['அப்பத்தா','அம்மாச்சி']}
  ];
  const words=sections.flatMap(section=>section.words.map(word=>[word,pictures.get(word)]));
  groups.family={label:'உறவுகள்',sections,words};
  const pack='tamil-writing-family-words';
  const familyCourse={vocabulary:true,sections,pack,pages:words.map(([word,image])=>[word,word,image])};
  window.SaNaTamilWritingWords={groups,pictures,pack,familyCourse};
})();
