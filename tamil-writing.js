(() => {
  // Centre lines for the carved guides. Tamil Nadu Class 1 Tamil Term 1,
  // "எழுதும் முறை அறிவேன்", PDF pages 33, 38, 43, 48, 53, 56, 64, 69 and 74.
  const a = 'M-10 -22 C-9 -9 -28 -8 -33 -19 C-40 -35 -18 -43 -3 -32 C14 -22 17 -1 6 16 C-5 33 -31 35 -46 23 C-57 14 -51 4 -40 4 H38';
  const o = 'M-34 -20 C-20 -19 -20 2 -35 3 C-55 4 -57 -21 -39 -33 C-25 -45 6 -45 25 -34 C41 -24 47 -9 38 0 C25 13 9 0 16 -12 L3 -3 C-9 9 -8 23 7 25 H27';
  const la = 'M-2 16 C1 8 -4 1 -11 2 C-22 5 -15 20 -7 21 C-28 27 -33 1 -21 -13 C-9 -26 5 -19 10 -11 H35 V23';
  const routes = {
    'அ': [a, 'M38 -39 V34'],
    'ஆ': [a, 'M38 -39 V16 C51 7 65 16 63 29 C60 44 23 49 14 35'],
    'இ': [
      'M11 -17 C7 -4 -11 -5 -13 -16 C-16 -29 3 -33 15 -24 C29 -13 24 9 14 23 C3 39 -23 40 -30 30 C-37 19 -24 9 -9 7 C9 3 34 12 32 26 C30 42 3 39 -14 27 C-36 10 -42 -18 -27 -35 C-11 -54 20 -53 36 -35 C45 -23 48 -4 48 32'
    ],
    'ஈ': ['M-35 31 V-29 H42','M9 -29 V31',[-14,7],[29,7]],
    'உ': ['M-14 -19 C-15 -7 -33 -2 -39 -13 C-46 -28 -23 -36 -6 -28 C9 -22 9 -8 -3 0 C-12 7 -34 6 -41 13 C-46 19 -41 27 -32 27 H47'],
    'ஊ': [
      'M-37 -20 C-31 -8 -47 1 -56 -8 C-68 -24 -47 -41 -28 -31 C-12 -24 -13 -9 -23 0 C-35 11 -51 8 -57 15 C-64 21 -58 29 -48 29 H62',
      'M14 2 C16 12 7 18 0 14 C-10 7 -7 -8 1 -15 C10 -23 27 -27 38 -23 H57',
      'M19 -23 V16',
      'M33 -23 V16',
      'M46 -23 V16'
    ],
    'எ': ['M-13 -17 C2 -14 3 5 -7 11 C-20 20 -35 6 -32 -11 C-29 -28 -14 -36 8 -36 H39','M15 -36 V22'],
    'ஏ': ['M-13 -17 C2 -14 3 5 -7 11 C-20 20 -35 6 -32 -11 C-29 -28 -14 -36 8 -36 H39','M15 -36 V26 L-5 43'],
    'ஐ': [
      'M-13 -21 C-9 -9 -25 -2 -34 -11 C-45 -23 -31 -40 -16 -39 C-4 -39 4 -31 5 -19 C7 -34 19 -42 33 -37 C50 -32 53 -12 41 -2 C29 9 -16 2 -29 10 C-46 20 -39 41 -21 44 C-6 47 3 42 6 33 C13 46 31 49 42 36 C50 27 47 16 43 10'
    ],
    'ஒ': [o, 'M-35 17 C-42 31 -32 42 -17 37 C-3 34 -5 25 9 25 H26'],
    'ஓ': [o, 'M-24 19 C-31 10 -46 18 -41 30 C-37 41 -22 39 -12 34 C-3 29 -3 25 10 25 H26'],
    'ஔ': [
      'M-64 -16 C-51 -18 -48 1 -60 5 C-77 10 -82 -9 -70 -22 C-55 -39 -19 -37 -5 -23 C7 -11 2 1 -7 3 C-18 6 -24 -5 -19 -12 C-33 -4 -33 13 -17 23 H-5',
      'M-68 17 C-74 31 -62 38 -50 34 C-40 31 -38 23 -26 23 H-10',
      'M28 12 C30 5 25 0 18 3 C10 6 14 17 21 18 C5 24 -2 7 7 -7 C13 -20 29 -23 45 -18 H70',
      'M43 -18 V18',
      'M59 -18 V18'
    ],
    'ஃ': [[0,-18],[-16,11],[16,11]],
    'க்': [
      'M-29 -3 V-22 H28',
      'M0 -22 V12 C0 26 -17 35 -30 29 C-54 19 -45 2 -24 2 H20 C39 2 48 16 37 29',
      [0,-43]
    ],
    'ங்': ['M-39 25 V-23 H3','M-14 -23 V11 H13 V-6 H31 V22 H4','M34 22 V-23',[0,-44]],
    'ச்': [
      'M-25 -2 V-21 H31',
      'M9 -21 V14 C9 28 -2 33 -15 31 C-37 28 -42 10 -25 4 C-18 1 -5 2 36 2',
      [4,-42]
    ],
    'ஞ்': [
      'M-28 -17 C-44 1 -38 21 -19 29 C3 40 36 31 41 11 C46 -7 30 -13 16 -10 H-5 C-22 -10 -25 8 -11 14 C0 18 5 9 5 4 V-21 H22',
      'M21 -10 V5 C21 15 7 18 -9 16',
      [3,-43]
    ],
    'ட்': ['M-26 -23 V21 H26',[0,-44]],
    'ண்': [
      'M-37 6 C-29 -6 -19 3 -21 12 C-23 24 -37 23 -41 13 C-50 -4 -34 -21 -17 -21 C6 -21 12 -5 7 11 C3 27 -13 27 -15 12 C-18 -6 -6 -22 12 -22 C28 -22 39 -8 35 8 C32 26 14 28 13 11 C12 -5 24 -22 41 -22 H56',
      'M46 -22 V25',[-2,-43]
    ],
    'த்': [
      'M-24 -5 V-24 H27',
      'M5 -24 V8 C5 22 -14 26 -25 19 C-40 8 -29 -2 -13 -1 H15 C38 -1 42 25 26 32 C14 37 2 33 -18 33 H-28 V40',
      [0,-45]
    ],
    'ந்': [
      'M-29 23 V-23 H25',
      'M-8 -23 V12 C-4 0 15 -4 25 6 C34 15 30 28 20 33 C8 40 -16 36 -27 36 V42',
      [0,-44]
    ],
    'ப்': ['M-27 -22 V26 H27 V-22',[0,-44]],
    'ம்': ['M-36 -21 V25 H35 V6 C35 -17 25 -26 9 -25 C-10 -24 -14 -5 -14 18',[0,-44]],
    'ய்': ['M-39 -22 V19 C-39 36 -19 36 -19 17 V-22','M-19 15 H34 V-22','M34 15 V29 H-6',[0,-45]],
    'ர்': ['M-27 25 V-22 H30','M14 -22 V15 L-6 35',[0,-44]],
    'ல்': [
      'M-3 -2 C7 -2 9 10 2 16 C-6 24 -21 19 -25 8 C-32 -13 -16 -28 3 -25 C18 -22 20 -7 20 6 C20 22 31 28 40 18 C47 10 46 -3 45 -14',
      [4,-45]
    ],
    'வ்': [
      'M-11 4 C0 -4 9 5 2 17 C-5 27 -26 21 -30 7 C-37 -14 -19 -25 -4 -20 C11 -15 17 3 14 19 H32 V-20',
      [0,-43]
    ],
    'ழ்': [
      'M-38 -22 V16 H37 V3 C37 -16 26 -25 13 -24 C-1 -22 -9 -10 -9 6 V24 C-10 37 -25 41 -34 32',
      'M-9 16 H20',
      [-1,-45]
    ],
    'ள்': [la, 'M9 -14 V21', 'M-14 -17 H40',[0,-41]],
    'ற்': [
      'M-35 21 V-2 C-35 -26 -10 -29 -8 -8 V18',
      'M-8 13 V-4 C-8 -27 21 -28 26 -6 C33 22 8 32 -18 32 H-29 V38',
      [0,-44]
    ],
    'ன்': [
      'M-19 2 C-9 5 -8 15 -15 20 C-28 28 -39 14 -36 2 C-32 -17 -15 -24 5 -24 H47',
      'M13 -23 C0 -15 -3 10 6 20 C14 31 29 23 29 10 V-24',
      'M42 -24 V25',
      [0,-45]
    ]
  };
  // Stroke guides for the Tamil dependent vowels. கு and கூ change the
  // consonant’s form, so their guides trace the entire joined sample.
  const aa=['M-24 29 V-28 H24','M5 -28 V29'];
  const e='M-5 19 C8 8 18 27 9 32 C-5 40 -27 31 -30 11 C-34 -14 -16 -35 5 -36 C23 -37 34 -20 34 1 V34';
  const ee='M-8 18 C2 5 19 15 15 26 C10 41 -22 33 -28 15 C-38 -10 -20 -37 5 -37 C21 -37 25 -14 9 -14 C-1 -14 -5 -25 1 -31';
  const auTail=[
    'M-11 5 C0 -2 8 8 2 17 C-6 27 -23 20 -26 7 C-31 -11 -17 -24 -2 -23 C11 -23 19 -17 23 -11 H35',
    'M10 -16 V24',
    'M26 -11 V24'
  ];
  const ka=[
    'M-20 1 V-18 H24',
    'M0 -18 V11 C0 24 -18 29 -27 21 C-40 10 -29 0 -14 0 H13 C29 0 37 12 26 24'
  ];
  const pa=['M-25 -18 V24 H25 V-18'];
  const vowelSigns = {
    'ா': {name:'துணைக்கால்', example:'கா', strokes:aa, arrowFractions:[[.24,.96]]},
    'ி': {
      name:'மேல்விலங்கு', example:'கி', context:ka, contextX:-17,
      strokes:['M-17 -18 C-21 -37 -8 -48 9 -47 C26 -46 36 -31 36 -14 V24']
    },
    'ீ': {
      name:'மேல்விலங்குச் சுழி', example:'கீ', context:ka, contextX:0,
      strokes:['M0 -18 V-31 C0 -47 16 -52 27 -45 C38 -38 31 -25 21 -28 C11 -30 12 -40 18 -44']
    },
    'ு': {
      name:'கீழ்விலங்கு', example:'கு',
      strokes:[
        'M-21 -8 V-34 H28',
        'M3 -34 V-8 C3 7 -4 17 -20 14 C-36 11 -35 -4 -19 -8 C-4 -12 29 -11 39 2 C55 27 29 49 -4 48 C-46 48 -56 21 -52 0 C-51 -13 -47 -25 -42 -33'
      ]
    },
    'ூ': {
      name:'பின்வளை கீற்று', example:'கூ',
      strokes:[
        'M-44 -5 V-27 H3',
        'M-21 -27 V0 C-21 12 -32 21 -42 17 C-58 13 -53 -4 -39 -6 H10 C30 -6 40 8 34 22 C29 34 13 33 6 20 C-2 7 4 -9 15 -16 C36 -31 60 -20 59 -1 C59 9 54 18 53 22 H76'
      ]
    },
    'ெ': {name:'ஒற்றைக் கொம்பு', example:'செ', strokes:[e]},
    'ே': {name:'இரட்டைக் கொம்பு', example:'தே', strokes:[ee]},
    'ை': {name:'இணைக்கொம்பு', example:'கை', strokes:['M-33 5 C-23 -3 -15 9 -22 16 C-30 23 -42 16 -43 5 C-48 -15 -33 -25 -17 -25 C4 -25 13 -10 13 6 C13 23 -9 24 -12 10 C-16 -3 -8 -21 9 -25 C31 -32 48 -13 45 8 C44 14 42 18 39 21']},
    'ொ': {
      name:'ஒகரக் குறி', example:'பொ', context:pa, contextX:0,
      strokes:[e,...aa], offsets:[-78,76,76], arrowFractions:[undefined,[.24,.96]]
    },
    'ோ': {
      name:'ஓகாரக் குறி', example:'கோ', context:ka, contextX:0,
      strokes:[ee,...aa], offsets:[-81,79,79], arrowFractions:[undefined,[.24,.96]]
    },
    'ௌ': {
      name:'ஔகாரக் குறி', example:'கௌ', context:ka, contextX:0,
      strokes:[e,...auTail], offsets:[-83,82,82,82]
    }
  };
  const groups = {
    vowels: [...'அஆஇஈஉஊஎஏஐஒஓஔ'],
    consonants: 'க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன்'.split(' '),
    aytham: ['ஃ'],
    vowelSigns: Object.keys(vowelSigns)
  };
  function tracks(letter) {
    const sign=vowelSigns[letter];
    return (routes[letter] || sign?.strokes || []).map((stroke,index)=>({
      x:sign?.offsets?.[index]??0,
      stroke,
      step:index+1,
      arrowFractions:sign?.arrowFractions?.[index],
      dotLabelOffset:typeof stroke==='string'?null:[7,-7],
      showRouteArrows:true
    }));
  }
  function context(letter) {
    const sign=vowelSigns[letter];
    return (sign?.context||[]).map(stroke=>({stroke,x:sign.contextX}));
  }
  const wordForms={
    'டி': ['M-26 -27 V8 H24','M11 29 L18 -9 C21 -24 13 -29 6 -21 C-2 -13 1 1 10 6'],
    'டு': [
      'M27 19 V2 C27 -20 21 -31 5 -33 C-15 -35 -27 -19 -27 5 C-27 25 -18 42 -1 41 C14 40 20 26 14 14 C10 6 1 4 -5 10',
      'M-5 -21 V23'
    ],
    'பு': ['M-27 -26 V17 H25','M25 -26 V38']
  };
  const wordEnds={க:45,ச:36,ட:26,த:38,ந:32,ப:27,ம:36,ய:34,ர:30,ல:45,வ:32,ழ:38,ள:40,ன:47};
  const wordStarts={க:-44,ச:-36,ட:-26,த:-34,ப:-27,வ:-34,ன:-38};
  const upperJoins={க:0,ச:9,த:5,ப:25,ம:12,ர:14,வ:32,ள:9};

  function wordLetters(word){
    return word.normalize('NFC').match(/\p{Letter}\p{Mark}*/gu)||[];
  }
  function offsetTracks(strokes,offset){
    return strokes.map(stroke=>({...stroke,x:(stroke.x||0)+offset}));
  }
  function wordLetter(letter){
    if(routes[letter])return tracks(letter);
    if(wordForms[letter])return wordForms[letter].map(stroke=>({x:0,stroke,showRouteArrows:true}));
    if(letter==='கி'||letter==='கீ'){
      const sign=letter.at(-1);
      return [...context(sign),...tracks(sign)];
    }
    if(letter==='கு'||letter==='கூ')return tracks(letter.at(-1));

    const [base,sign]=[...letter];
    const body=tracks(base+'்').filter(({stroke})=>typeof stroke==='string');
    if(!sign)return body;
    if(sign==='ா'&&Object.hasOwn(wordEnds,base))return [...body,...offsetTracks(tracks(sign),wordEnds[base]+41)];
    if((sign==='ி'||sign==='ீ')&&Object.hasOwn(upperJoins,base)){
      const offset=upperJoins[base]+(sign==='ி'?17:0);
      return [...body,...offsetTracks(tracks(sign),offset)];
    }
    if((sign==='ெ'||sign==='ை')&&Object.hasOwn(wordStarts,base)){
      const offset=wordStarts[base]-(sign==='ை'?61:50);
      return [...offsetTracks(tracks(sign),offset),...body];
    }
    throw new Error('Missing Tamil word guide for '+letter);
  }
  window.SaNaTamilWriting = {groups,tracks,context,vowelSigns,wordLetters,wordLetter};
})();
