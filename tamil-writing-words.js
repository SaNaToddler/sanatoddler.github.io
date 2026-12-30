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
  const pictures=new Map(Object.values(groups).flatMap(group=>group.words));
  window.SaNaTamilWritingWords={groups,pictures,pack:'tamil-writing-words'};
})();
