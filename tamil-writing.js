(() => {
  // Centre lines for the carved guides. Tamil Nadu Class 1 Tamil Term 1,
  // "எழுதும் முறை அறிவேன்", PDF pages 33, 38, 43, 48, 53, 56, 64, 69 and 74.
  // Joined vowel forms follow the Class 1 Term 2 writing examples.
  const a = 'M-10 -22 C-9 -9 -28 -8 -33 -19 C-40 -35 -18 -43 -3 -32 C14 -22 17 -1 6 16 C-5 33 -31 35 -46 23 C-57 14 -51 4 -40 4 H38';
  const o = 'M-34 -20 C-20 -19 -20 2 -35 3 C-55 4 -57 -21 -39 -33 C-25 -45 6 -45 25 -34 C41 -24 47 -9 38 0 C25 13 9 0 16 -12 L3 -3 C-9 9 -8 23 7 25 H27';
  // The same ள body is used for the mey form and as the tail of ௌ.
  const lla = [
    'M-17 2 C-8 -5 1 1 1 11 C1 24 -13 30 -25 23 C-41 13 -39 -8 -25 -18 C-14 -27 -1 -25 9 -22 H42',
    'M8 -22 V25',
    'M29 -22 V25'
  ];
  const routes = {
    'அ': [a, 'M38 -39 V34'],
    'ஆ': [a, 'M38 -39 V16 C51 7 65 16 63 29 C60 44 23 49 14 35'],
    'இ': [
      'M11 -17 C7 -4 -11 -5 -13 -16 C-16 -29 3 -33 15 -24 C29 -13 24 9 14 23 C3 39 -23 40 -30 30 C-37 19 -24 9 -9 7 C9 3 34 12 32 26 C30 42 3 39 -14 27 C-36 10 -42 -18 -27 -35 C-11 -54 20 -53 36 -35 C45 -23 48 -4 48 32'
    ],
    'ஈ': ['M-35 31 V-29 H42','M9 -29 V31',[-14,7],[29,7]],
    'உ': ['M-14 -19 C-15 -7 -33 -2 -39 -13 C-46 -28 -23 -36 -6 -28 C9 -22 9 -8 -3 0 C-12 7 -34 6 -41 13 C-46 19 -41 27 -32 27 H47'],
    'ஊ': [
      'M-40 -18 C-40 -7 -55 -1 -63 -10 C-76 -25 -55 -40 -37 -32 C-20 -24 -21 -7 -30 1 C-43 15 -66 9 -67 21 C-68 27 -63 31 -54 31 H66',
      'M5 0 C15 -7 24 1 21 12 C18 22 0 24 -8 13 C-18 -2 -7 -20 10 -24 C20 -27 27 -23 32 -21 H66',
      'M31 -21 V16',
      'M52 -21 V16'
    ],
    'எ': ['M-13 -17 C2 -14 3 5 -7 11 C-20 20 -35 6 -32 -11 C-29 -28 -14 -36 8 -36 H39','M15 -36 V22'],
    'ஏ': ['M-13 -17 C2 -14 3 5 -7 11 C-20 20 -35 6 -32 -11 C-29 -28 -14 -36 8 -36 H39','M15 -36 V26 L-5 43'],
    'ஐ': [
      'M-13 -21 C-9 -9 -25 -2 -34 -11 C-45 -23 -31 -40 -16 -39 C-4 -39 4 -31 5 -19 C7 -34 19 -42 33 -37 C50 -32 53 -12 41 -2 C29 9 -16 2 -29 10 C-46 20 -39 41 -21 44 C-6 47 3 42 6 33 C13 46 31 49 42 36 C50 27 47 16 43 10'
    ],
    'ஒ': [o, 'M-35 17 C-42 31 -32 42 -17 37 C-3 34 -5 25 9 25 H26'],
    'ஓ': [
      o,
      'M-20 23 C-26 12 -45 17 -44 28 C-43 41 -22 41 -13 31 C-7 25 4 25 15 25 H27'
    ],
    'ஔ': [
      'M-70 -20 C-57 -19 -57 2 -71 3 C-91 4 -93 -21 -75 -33 C-61 -45 -30 -45 -11 -34 C5 -24 11 -9 2 0 C-11 13 -27 0 -20 -12 L-33 -3 C-45 9 -44 23 -29 25 H-9',
      'M-71 17 C-78 31 -68 42 -53 37 C-39 34 -41 25 -27 25 H-10',
      'M44 2 C53 -5 62 1 62 11 C62 24 48 30 36 23 C20 13 22 -8 36 -18 C47 -27 60 -25 70 -22 H103',
      'M69 -22 V25',
      'M90 -22 V25'
    ],
    'ஃ': [[0,-18],[-16,11],[16,11]],
    'க்': [
      'M-29 -3 V-22 H28',
      'M0 -22 V12 C0 26 -17 35 -30 29 C-54 19 -45 2 -24 2 H20 C39 2 48 16 37 29',
      [0,-43]
    ],
    'ங்': [
      'M-37 25 V-22 H17',
      'M-15 -22 V11',
      'M-15 5 C-13 -10 8 -16 16 -3 C21 5 18 17 13 25',
      'M-15 25 H36 V-22',
      [0,-44]
    ],
    'ச்': [
      'M-25 -2 V-21 H31',
      'M9 -21 V14 C9 28 -2 33 -15 31 C-37 28 -42 10 -25 4 C-18 1 -5 2 36 2',
      [4,-42]
    ],
    'ஞ்': [
      'M-24 -3 C-13 -10 -2 -3 -3 7 C-5 19 -20 23 -28 12 C-42 -4 -29 -23 -9 -24 H31',
      'M11 -24 V16',
      'M11 -2 C19 -17 34 -16 42 -3 C52 13 43 31 24 37 C0 46 -32 38 -44 19 C-54 5 -52 -11 -42 -26',
      [0,-44]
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
    'ம்': [
      'M-36 -22 V25 H35 V6 C35 -16 25 -25 9 -25 C-9 -24 -14 -8 -14 8 V25',
      [0,-44]
    ],
    'ய்': [
      'M-37 -22 V9 C-37 31 -15 32 -15 10 V-22',
      'M-15 24 H35 V-22',
      [1,-44]
    ],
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
      'M-37 -22 V16 H36',
      'M36 16 V2 C36 -15 26 -25 12 -24 C-1 -24 -9 -12 -9 3 V24 C-9 38 -17 44 -29 43 C-39 42 -45 35 -40 30 C-36 26 -31 28 -29 32',
      'M-9 27 H19',
      [-1,-45]
    ],
    'ள்': [...lla,[10,-44]],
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
  const aa=['M-23 25 V-22 H25','M6 -22 V25'];
  const e='M-5 19 C8 8 18 27 9 32 C-5 40 -27 31 -30 11 C-34 -14 -16 -35 5 -36 C23 -37 34 -20 34 1 V34';
  const ee='M-8 18 C2 5 19 15 15 26 C10 41 -22 33 -28 15 C-38 -10 -20 -37 5 -37 C21 -37 25 -14 9 -14 C-1 -14 -5 -25 1 -31';
  const plain=base=>routes[base+'்'].slice(0,-1);
  const ka=plain('க');
  const pa=plain('ப');
  const shortI=right=>'M0 -22 C-6 -30 -3 -43 7 -47 C25 -56 '+right+' -45 '+right+' -26 V25';
  const vowelSigns = {
    'ா': {name:'துணைக்கால்', example:'கா', strokes:aa, arrowFractions:[[.24,.96]]},
    'ி': {
      name:'மேல்விலங்கு', example:'கி', context:ka, contextX:0,
      strokes:[shortI(64)]
    },
    'ீ': {
      name:'மேல்விலங்குச் சுழி', example:'கீ', context:ka, contextX:0,
      strokes:['M0 -22 V-35 C0 -52 20 -56 30 -48 C39 -41 33 -30 24 -31 C14 -32 12 -44 21 -50']
    },
    'ு': {
      name:'கீழ்விலங்கு', example:'கு',
      strokes:[
        'M-26 -3 V-22 H27',
        'M1 -22 V8 C1 22 -18 22 -23 12 C-29 0 -19 -6 -5 -6 H8 C28 -6 40 5 37 22 C32 47 -20 50 -39 29 C-52 15 -50 -6 -41 -22'
      ]
    },
    'ூ': {
      name:'பின்வளை கீற்று', example:'கூ',
      strokes:[
        'M-51 -3 V-22 H4',
        'M-25 -22 V9 C-25 23 -43 29 -55 21 C-70 11 -62 -4 -46 -4 H-15 C0 -4 7 5 6 16 C4 31 -15 30 -21 18 C-28 5 -16 -6 0 -6 C17 -8 30 3 30 15 C30 21 27 25 23 25 H56'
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
      strokes:[e,...lla], offsets:[-84,96,96,96]
    }
  };
  const groups = {
    vowels: [...'அஆஇஈஉஊஎஏஐஒஓஔ'],
    consonants: 'க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன்'.split(' '),
    aytham: ['ஃ'],
    vowelSigns: Object.keys(vowelSigns)
  };
  // Place arrows on both sides of key turns, even on short pen strokes.
  const routeArrows={
    'ஈ': [[.24,.86]], 'ட்': [[.26,.85]], 'ப்': [[.19,.52,.88]],
    'ய்': [[.24,.64,.86],[.33,.82]], 'ர்': [[.22,.85],[.38,.89]],
    'ங்': [[.24,.86],undefined,[.4,.86],[.32,.85]],
    'ஞ்': [[.15,.38,.65,.88],undefined,[.18,.48,.75,.92]],
    'ழ்': [[.2,.85],[.23,.47,.72,.94]], 'ள்': [[.14,.36,.63,.92]],
    'டி': [[.2,.85],[.23,.48,.88]], 'டு': [undefined,[.16,.42,.66,.9]], 'பு': [[.23,.83]]
  };
  function tracks(letter) {
    const sign=vowelSigns[letter];
    return (routes[letter] || sign?.strokes || []).map((stroke,index)=>({
      x:sign?.offsets?.[index]??0,
      stroke,
      step:index+1,
      arrowFractions:(sign?.arrowFractions||routeArrows[letter])?.[index],
      dotLabelOffset:typeof stroke==='string'?null:[7,-7],
      showRouteArrows:true
    }));
  }
  function context(letter) {
    const sign=vowelSigns[letter];
    return (sign?.context||[]).map(stroke=>({stroke,x:sign.contextX}));
  }
  const wordForms={
    'டி': ['M-26 -27 V8 H24','M7 8 C1 4 -4 -7 -3 -15 C-2 -27 12 -31 19 -23 C26 -14 21 0 17 10 L8 30'],
    'டு': [
      'M-5 -22 V20',
      'M-5 1 C0 -8 14 -7 19 3 C31 24 15 43 -3 42 C-24 41 -33 21 -31 -3 C-28 -24 -15 -35 3 -34 C24 -33 34 -17 33 5 V21'
    ],
    'பு': ['M-27 -26 V17 H25','M25 -26 V38']
  };
  const wordEnds={க:45,ச:36,ட:26,ண:56,த:38,ந:32,ப:27,ம:36,ய:35,ர:30,ல:45,வ:32,ழ:38,ள:42,ன:47};
  const wordStarts={க:-44,ச:-36,ட:-26,த:-34,ப:-27,வ:-34,ன:-38};
  const upperJoins={க:0,ச:9,த:5,ப:27,ம:12,ர:14,வ:32,ள:29,ண:46,ன:42};

  function wordLetters(word){
    return word.normalize('NFC').match(/\p{Letter}\p{Mark}*/gu)||[];
  }
  function offsetTracks(strokes,offset){
    return strokes.map(stroke=>({...stroke,x:(stroke.x||0)+offset}));
  }
  function wordLetter(letter){
    if(routes[letter])return tracks(letter);
    if(wordForms[letter])return wordForms[letter].map((stroke,index)=>({
      x:0,stroke,showRouteArrows:true,arrowFractions:routeArrows[letter]?.[index]
    }));
    if(letter==='கு'||letter==='கூ')return tracks(letter.at(-1));

    const [base,sign]=[...letter];
    const body=tracks(base+'்').filter(({stroke})=>typeof stroke==='string');
    if(!sign)return body;
    if(sign==='ா'&&Object.hasOwn(wordEnds,base))return [...body,...offsetTracks(tracks(sign),wordEnds[base]+41)];
    if((sign==='ி'||sign==='ீ')&&Object.hasOwn(upperJoins,base)){
      const join=upperJoins[base];
      const vowel=tracks(sign);
      // Allow a clear gap between the pen's right downstroke and the body.
      if(sign==='ி')vowel[0].stroke=shortI(Math.max(34,wordEnds[base]+19-join));
      return [...body,...offsetTracks(vowel,join)];
    }
    if((sign==='ெ'||sign==='ை')&&Object.hasOwn(wordStarts,base)){
      const offset=wordStarts[base]-(sign==='ை'?61:50);
      return [...offsetTracks(tracks(sign),offset),...body];
    }
    throw new Error('Missing Tamil word guide for '+letter);
  }
  window.SaNaTamilWriting = {groups,tracks,context,vowelSigns,wordLetters,wordLetter};
})();
