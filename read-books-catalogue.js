(() => {
  'use strict';

  const english = [
    ["A","Apple","read-books-art/v612/a.webp"],
    ["B","Bee","read-books-art/v612/b.webp"],
    ["C","Car","read-books-art/v612/c.webp"],
    ["D","Duck","read-books-art/v612/d.webp"],
    ["E","Elephant","read-books-art/v612/e.webp"],
    ["F","Fish","read-books-art/v612/f.webp"],
    ["G","Grapes","read-books-art/v612/g.webp"],
    ["H","House","read-books-art/v612/h.webp"],
    ["I","Ice Cream","read-books-art/v612/i.webp"],
    ["J","Jellyfish","read-books-art/v612/j.webp"],
    ["K","Koala","read-books-art/v612/k.webp"],
    ["L","Ladybug","read-books-art/v612/l.webp"],
    ["M","Milk","read-books-art/v612/m.webp"],
    ["N","Nest","read-books-art/v612/n.webp"],
    ["O","Octopus","read-books-art/v612/o.webp"],
    ["P","Pizza","read-books-art/v612/p.webp"],
    ["Q","Queen","read-books-art/v612/q.webp"],
    ["R","Rabbit","read-books-art/v612/r.webp"],
    ["S","Sun","read-books-art/v612/s.webp"],
    ["T","Tree","read-books-art/v612/t.webp"],
    ["U","Umbrella","read-books-art/v612/u.webp"],
    ["V","Volcano","read-books-art/v612/v.webp"],
    ["W","Watermelon","read-books-art/v612/w.webp"],
    ["X","Xylophone","read-books-art/v612/x.webp"],
    ["Y","Yarn","read-books-art/v612/y.webp"],
    ["Z","Zebra","read-books-art/v612/z.webp"]
  ];
  const german = [
    ["A","Apfel","read-books-art/v612/a.webp"],
    ["B","Biene","read-books-art/v612/b.webp"],
    ["C","Clownfisch","read-books-art/v612/f.webp"],
    ["D","Delfin","game-book-art/v585/pop/5/dolphin.webp"],
    ["E","Elefant","read-books-art/v612/e.webp"],
    ["F","Frosch","read-books-art/v614/frog.webp"],
    ["G","Giraffe","game-book-art/v585/pop/4/giraffe.webp"],
    ["H","Haus","read-books-art/v612/h.webp"],
    ["I","Igel","read-books-art/v614/hedgehog.webp"],
    ["J","Jacke","read-books-art/v614/jacket.webp"],
    ["K","Koala","read-books-art/v612/k.webp"],
    ["L","Löwe","game-book-art/v585/pop/4/lion.webp"],
    ["M","Milch","read-books-art/v612/m.webp"],
    ["N","Nest","read-books-art/v612/n.webp"],
    ["O","Oktopus","read-books-art/v612/o.webp"],
    ["P","Pizza","read-books-art/v612/p.webp"],
    ["Q","Qualle","read-books-art/v612/j.webp"],
    ["R","Regenschirm","read-books-art/v612/u.webp"],
    ["S","Sonne","read-books-art/v612/s.webp"],
    ["T","Trauben","read-books-art/v612/g.webp"],
    ["U","Uhr","read-books-art/v614/clock.webp"],
    ["V","Vulkan","read-books-art/v612/v.webp"],
    ["W","Wassermelone","read-books-art/v612/w.webp"],
    ["X","Xylophon","read-books-art/v612/x.webp"],
    ["Y","Yak","read-books-art/v614/yak.webp"],
    ["Z","Zebra","read-books-art/v612/z.webp"],
    ["Ä","Äpfel","read-books-art/v614/apples.webp"],
    ["Ö","Öl","read-books-art/v614/oil.webp"],
    ["Ü","Überraschung","read-books-art/v614/present.webp"],
    ["ß","Straße","read-books-art/v614/street.webp",["wie","in"]]
  ];
  const spanish = [
    ["A","Abeja","read-books-art/v612/b.webp"],
    ["B","Bicicleta","game-book-art/v585/pop/5/bicycle.webp"],
    ["C","Coche","read-books-art/v612/c.webp"],
    ["D","Delfín","game-book-art/v585/pop/5/dolphin.webp"],
    ["E","Elefante","read-books-art/v612/e.webp"],
    ["F","Flor","read-books-art/v614/flower.webp"],
    ["G","Gato","game-book-art/v585/pop/3/cat.webp"],
    ["H","Helado","read-books-art/v612/i.webp"],
    ["I","Iglú","read-books-art/v614/igloo.webp"],
    ["J","Jirafa","game-book-art/v585/pop/4/giraffe.webp"],
    ["K","Koala","read-books-art/v612/k.webp"],
    ["L","Leche","read-books-art/v612/m.webp"],
    ["M","Manzana","read-books-art/v612/a.webp"],
    ["N","Nido","read-books-art/v612/n.webp"],
    ["Ñ","Ñu","read-books-art/v614/wildebeest.webp"],
    ["O","Oso","game-book-art/v585/pop/4/brown-bear.webp"],
    ["P","Pizza","read-books-art/v612/p.webp"],
    ["Q","Queso","read-books-art/v614/cheese.webp"],
    ["R","Rana","read-books-art/v614/frog.webp"],
    ["S","Sol","read-books-art/v612/s.webp"],
    ["T","Tortugas","game-book-art/v585/pop/5/turtles.webp"],
    ["U","Uvas","read-books-art/v612/g.webp"],
    ["V","Volcán","read-books-art/v612/v.webp"],
    ["W","Wafle","read-books-art/v614/waffle.webp"],
    ["X","Xilófono","read-books-art/v612/x.webp"],
    ["Y","Yoyó","read-books-art/v614/yoyo.webp"],
    ["Z","Zanahoria","read-books-art/v614/carrot.webp"]
  ];

  const french = [
    ["A","Abeille","read-books-art/v612/b.webp"],
    ["B","Banane","read-books-art/v617/fr/banana.webp"],
    ["C","Chat","game-book-art/v585/pop/3/cat.webp"],
    ["D","Dauphin","game-book-art/v585/pop/5/dolphin.webp"],
    ["E","Éléphant","read-books-art/v612/e.webp"],
    ["F","Fleur","read-books-art/v614/flower.webp"],
    ["G","Grenouille","read-books-art/v614/frog.webp"],
    ["H","Hibou","read-books-art/v617/fr/owl.webp"],
    ["I","Igloo","read-books-art/v614/igloo.webp"],
    ["J","Jupe","read-books-art/v617/fr/skirt.webp"],
    ["K","Koala","read-books-art/v612/k.webp"],
    ["L","Lait","read-books-art/v612/m.webp"],
    ["M","Maison","read-books-art/v612/h.webp"],
    ["N","Nid","read-books-art/v612/n.webp"],
    ["O","Ours","game-book-art/v585/pop/4/brown-bear.webp"],
    ["P","Pomme","read-books-art/v612/a.webp"],
    ["Q","Quille","read-books-art/v617/fr/pin.webp"],
    ["R","Raisin","read-books-art/v612/g.webp"],
    ["S","Soleil","read-books-art/v612/s.webp"],
    ["T","Tortue","game-book-art/v585/pop/5/turtles.webp"],
    ["U","Usine","read-books-art/v617/fr/factory.webp"],
    ["V","Volcan","read-books-art/v612/v.webp"],
    ["W","Wagon","read-books-art/v617/fr/wagon.webp"],
    ["X","Xylophone","read-books-art/v612/x.webp"],
    ["Y","Yoyo","read-books-art/v614/yoyo.webp"],
    ["Z","Zèbre","read-books-art/v612/z.webp"]
  ];
  const picture = letter => 'read-books-art/v612/' + letter + '.webp';
  const food = name => 'read-books-art/v627/food/' + name + '.webp';
  const habitat = (age, name) => 'game-book-art/v585/pop/' + age + '/' + name + '.webp';
  const illustration = name => 'read-books-art/v637/vocabulary/' + name + '.webp';
  const hindi = [
    ['अ','अनार','glossy-art/v169/fruits/pomegranate.webp'], ['आ','आम',food('mango')], ['इ','इमली',illustration('tamarind')], ['ई','ईख',illustration('sugarcane')],
    ['उ','उल्लू','read-books-art/v617/fr/owl.webp'],
    ['ऊ','ऊन','read-books-art/v623/count/y.webp'], ['ऋ','ऋषि',illustration('sage')],
    ['ए','एक','count-art/apple.webp'], ['ऐ','ऐनक',illustration('glasses')], ['ओ','ओस',illustration('dew')], ['औ','औज़ार','game-book-art/v601/home-rooms/garage/toolbox.webp'],
    ['अं','अंगूर',picture('g')], ['अः','प्रातः',illustration('morning')],
    ['क','केला',food('banana')], ['ख','खरगोश',picture('r')],
    ['ग','गाजर',food('carrot')], ['घ','घर',picture('h')], ['ङ','पतंग',habitat(2,'kite')],
    ['च','चिड़िया',habitat(5,'bird')], ['छ','छाता',picture('u')],
    ['ज','जिराफ़',habitat(4,'giraffe')], ['झ','झंडा',illustration('flag')], ['ञ','अञ्जन',illustration('kohl')],
    ['ट','टमाटर',food('tomato')], ['ठ','ठेला',illustration('handcart')], ['ड','डमरू',illustration('damaru')], ['ढ','ढोल',illustration('dhol')],
    ['ण','हिरण',habitat(4,'deer')], ['त','तरबूज़',picture('w')],
    ['थ','थाली','glossy-art/v169/utensils/plate.webp'], ['द','दूध',picture('m')], ['ध','धनुष',illustration('bow')], ['न','नाव',habitat(5,'sailboat')],
    ['प','पपीता','read-books-art/v628/topics/papaya.webp'],
    ['फ','फूल','read-books-art/v614/flower.webp'], ['ब','बत्तख',picture('d')],
    ['भ','भालू',habitat(4,'brown-bear')], ['म','मछली',picture('f')],
    ['य','याक','read-books-art/v614/yak.webp'], ['र','रानी',picture('q')],
    ['ल','लोमड़ी',habitat(4,'fox')], ['व','वन',illustration('forest')], ['श','शेर',habitat(4,'lion')],
    ['ष','षट्कोण',illustration('hexagon')], ['स','सेब',picture('a')], ['ह','हाथी',picture('e')],
    ['क्ष','कक्षा',illustration('classroom')], ['त्र','त्रिकोण','glossy-art/v169/geometry/right-triangle.webp'], ['ज्ञ','ज्ञान',illustration('knowledge')], ['श्र','श्रम',illustration('work')],
    ['ड़','पेड़',picture('t'),'अड़'], ['ढ़','पढ़ना',illustration('reading'),'अढ़']
  ];
  const tamilVowels = [
    ['அ','அணில்',illustration('squirrel')], ['ஆ','ஆடு',habitat(3,'goat')], ['இ','இலை',illustration('leaf')], ['ஈ','ஈ',illustration('fly')],
    ['உ','உப்பு',illustration('salt')], ['ஊ','ஊஞ்சல்',illustration('swing')], ['எ','எலி',illustration('mouse')], ['ஏ','ஏணி','game-book-art/v601/home-rooms/garage/ladder.webp'], ['ஐ','ஐந்து',illustration('five')],
    ['ஒ','ஒட்டகச்சிவிங்கி',habitat(4,'giraffe')], ['ஓ','ஓநாய்',habitat(4,'wolf')], ['ஔ','ஔவையார்',illustration('avvaiyar')],
  ];
  const tamilConsonants = [
    ['க்','பக்கம்',illustration('open-book'),'இக்'], ['ங்','தேங்காய்',illustration('coconut'),'இங்'],
    ['ச்','பச்சை',illustration('leaf'),'இச்'], ['ஞ்','மஞ்சள்',illustration('turmeric'),'இஞ்'],
    ['ட்','பட்டம்',habitat(2,'kite'),'இட்'], ['ண்','கண்',illustration('eye'),'இண்'],
    ['த்','புத்தகம்',illustration('open-book'),'இத்'], ['ந்','பந்து',habitat(2,'ball'),'இந்'],
    ['ப்','ஆப்பிள்',picture('a'),'இப்'], ['ம்','மரம்',picture('t'),'இம்'],
    ['ய்','நாய்',habitat(3,'dog'),'இய்'], ['ர்','கார்',picture('c'),'இர்'],
    ['ல்','கல்',illustration('stone'),'இல்'], ['வ்','அவ்வை',illustration('avvaiyar'),'இவ்'], ['ழ்','தமிழ்',illustration('palm-manuscript'),'இழ்'],
    ['ள்','பள்ளி',habitat(5,'school'),'இள்'], ['ற்','காற்று',illustration('wind'),'இற்'],
    ['ன்','மீன்',picture('f'),'இன்']
  ];
  const tamilConsonantLetters = new Set(tamilConsonants.map(([letter]) => letter));
  const aytham = ['ஃ','எஃகு',illustration('steel'),'ஆய்த எழுத்து'];
  function nativeCourse(letters, title, pack) {
    return {
      nativeAlphabet: title,
      pack: 'read-books-indic-' + pack,
      pages: letters.map(([letter, example = '', source = null, spoken = letter]) => [letter, example, source, spoken])
    };
  }
  const movement = {
    J:'Trace a J with your pinky.',
    Z:'Trace a Z with your index finger.'
  };
  const revisedAslLetters = new Set(['K', 'P', 'Q', 'R']);
  const asl = english.map(([letter, word]) => {
    const artVersion = revisedAslLetters.has(letter) ? 'v622' : 'v619';
    return [letter, word, 'read-books-art/' + artVersion + '/asl/' + letter.toLowerCase() + '.webp'];
  });

  window.SaNaReadBooksCatalogue = {
    'en-US': {pages:english, bridge:['is','for'], pack:'read-books-us'},
    'en-GB': {pages:english, bridge:['is','for'], pack:'read-books-uk'},
    'de-DE': {pages:german, bridge:['steht','für'], pack:'read-books-de'},
    'es-ES': {pages:spanish, bridge:['como','en'], pack:'read-books-es'},
    'fr-FR': {pages:french, bridge:['comme','dans'], pack:'read-books-fr'},
    'hi-IN': {
      ...nativeCourse(hindi, 'हिंदी वर्णमाला', 'hi'),
      linkedPack: 'read-books-indic-links-hi',
      wordLesson: (letter, example) => example.startsWith(letter)
        ? {link:'से', word:example}
        : {link:'सुनो', word:example + ' में'}
    },
    'ta-IN': {
      linkedPack: 'read-books-indic-links-ta',
      isConsonant: letter => tamilConsonantLetters.has(letter),
      wordLesson: (letter, example) => ({
        link:tamilConsonantLetters.has(letter) ? '' : example.startsWith(letter) ? 'என்றால்' : 'வரும் சொல்',
        word:example
      }),
      ...nativeCourse([...tamilVowels, ...tamilConsonants, aytham], 'தமிழ் எழுத்துகள்', 'ta'),
      beginner: nativeCourse([...tamilVowels, aytham], 'அ முதல் ஃ வரை', 'ta'),
      consonants: nativeCourse(tamilConsonants, 'தமிழ் மெய்யெழுத்துகள்', 'ta')
    },
    'ase': {pages:asl, signed:true, movement, pack:'read-books-asl', voiceLocale:'en-US'}
  };
})();
