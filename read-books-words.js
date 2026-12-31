(() => {
  'use strict';

  // Picture IDs refer to SaNaToddler artwork shared by its books.
  const art = {
    a: name => 'read-books-art/v612/' + name + '.webp',
    b: name => 'read-books-art/v614/' + name + '.webp',
    f: name => 'read-books-art/v617/fr/' + name + '.webp',
    family: name => 'read-books-art/v650/tamil-family/' + name + '.webp',
    g: name => 'glossy-art/v169/' + name + '.webp',
    h: name => 'game-book-art/v601/home-rooms/' + name + '.webp',
    l: name => 'game-book-art/v592/hall/' + name + '.webp',
    n: name => 'read-books-art/v643/words/' + name + '.webp',
    p: name => 'game-book-art/v585/pop/' + name + '.webp',
    r: name => 'read-books-art/v637/vocabulary/' + name + '.webp',
    relation: name => 'read-books-art/v658/tamil-family/' + name + '.webp',
    t: name => 'glossy-art/v193/transports/' + name + '.png',
    u: name => 'read-books-art/v628/topics/' + name + '.webp'
  };
  function words(list) {
    return Object.fromEntries(list.trim().split('\n').map(row => {
      const [letter, ...examples] = row.trim().split('|');
      return [letter, examples.map(example => {
        const [word, picture] = example.split('=');
        const [kind, name] = picture.split(':');
        return [word, art[kind](name)];
      })];
    }));
  }

  const english = words(`
    A|Ant=n:ant|Alligator=u:alligator|Airplane=t:passenger-jet|Animal=p:4/lion|Ape=p:4/chimpanzee|Aunt=n:aunt|Avocado=g:fruits/avocado
    B|Ball=p:2/ball|Bear=p:4/brown-bear
    C|Cat=p:3/cat|Cup=g:utensils/cup
    D|Dog=p:3/dog|Dolphin=p:5/dolphin
    E|Egg=n:egg|Eagle=p:5/eagle
    F|Frog=b:frog|Flower=b:flower
    G|Goat=p:3/goat|Giraffe=p:4/giraffe
    H|Horse=p:3/horse|Hand=r:hand
    I|Igloo=b:igloo|Insect=n:butterfly
    J|Jacket=b:jacket|Jug=g:utensils/jug
    K|Kite=p:2/kite|Key=r:key
    L|Lion=p:4/lion|Lemon=g:fruits/lemon
    M|Monkey=p:4/monkey|Mango=g:fruits/mango
    N|Nose=r:nose|Napkin=g:utensils/napkin
    O|Orange=g:fruits/orange|Owl=f:owl
    P|Pig=p:3/pig|Penguin=p:4/penguin
    Q|Quail=p:3/quail
    R|Rainbow=n:rainbow|Rain=r:rain
    S|Squirrel=r:squirrel|Spoon=g:utensils/spoon
    T|Tiger=p:4/tiger|Turtle=g:animals/turtle
    U|Uncle=n:uncle|Utensil=g:utensils/spoon
    V|Van=t:delivery-van|Vase=l:vase
    W|Whale=g:animals/whale|Window=n:window
    X|X-ray=n:xray|Box=n:box
    Y|Yo-yo=b:yoyo|Yogurt=n:yogurt
    Z|Zipper=n:zipper|Zucchini=g:vegetables/zucchini
  `);

  const german = words(`
    A|Ameise=n:ant|Affe=p:4/monkey
    B|Ball=p:2/ball|Banane=g:fruits/banana
    C|Couch=l:sofa
    D|Dattel=g:fruits/dates|Decke=h:bedroom/folded-blankets
    E|Ei=n:egg|Esel=p:3/donkey
    F|Fisch=a:f|Fahrrad=p:5/bicycle
    G|Gans=p:3/goose|Glas=n:cold-water
    H|Hund=p:3/dog|Helikopter=t:helicopter
    I|Iglu=b:igloo|Insekt=n:butterfly
    J|Joghurt=n:yogurt|Jojo=b:yoyo
    K|Katze=p:3/cat|Kuh=p:3/cow
    L|Lampe=h:bedroom/lamp|Löffel=g:utensils/spoon
    M|Maus=r:mouse|Mond=r:moon
    N|Nase=r:nose|Nudelholz=g:utensils/rolling-pin
    O|Orange=g:fruits/orange|Ohr=n:ear
    P|Pinguin=p:4/penguin|Pferd=p:3/horse
    Q|Quirl=g:utensils/whisk
    R|Regen=r:rain|Regenbogen=n:rainbow
    S|Schaf=p:3/sheep|Schuh=n:shoe
    T|Tasse=g:utensils/cup|Tiger=p:4/tiger
    U|U-Bahn=p:5/metro|Uhu=f:owl
    V|Vogel=p:5/bird|Vase=l:vase
    W|Wal=g:animals/whale|Wasser=r:water
    X|Taxi=p:5/taxi|Box=n:box
    Y|Yacht=t:yacht
    Z|Zitrone=g:fruits/lemon|Ziege=p:3/goat
    Ä|Bär=p:4/brown-bear|Käse=b:cheese
    Ö|Löffel=g:utensils/spoon|Möhre=g:vegetables/carrot
    Ü|Tür=n:door|Schüssel=g:utensils/bowl
    ß|Fuß=n:foot|weißer Schwan=p:5/swan
  `);

  const spanish = words(`
    A|Avión=t:passenger-jet|Aguacate=g:fruits/avocado
    B|Ballena=g:animals/whale|Burro=p:3/donkey
    C|Casa=a:h|Caballo=p:3/horse
    D|Diente=n:tooth|Dado=n:dice
    E|Escoba=h:garage/broom|Espejo=h:bedroom/mirror
    F|Fresa=g:fruits/strawberry|Foca=g:animals/seal
    G|Gafas=r:glasses|Gallina=p:3/hen
    H|Hormiga=n:ant|Huevo=n:egg
    I|Imán=n:magnet|Insecto=n:butterfly
    J|Jabón=n:soap|Jarra=g:utensils/jug
    K|Kiwi=g:fruits/kiwi|Kayak=t:kayak
    L|León=p:4/lion|Limón=g:fruits/lemon
    M|Mano=r:hand|Mariposa=n:butterfly
    N|Nariz=r:nose|Nube=g:geometry/cloud
    Ñ|Niño=n:happy-child|Piña=g:fruits/pineapple
    O|Ojo=r:eye|Oveja=p:3/sheep
    P|Pato=p:3/duck|Pan=n:bread
    Q|Quesadilla=n:quesadilla
    R|Ratón=r:mouse|Reloj=b:clock
    S|Silla=n:chair|Sandía=a:w
    T|Tomate=g:vegetables/tomato|Taza=g:utensils/cup
    U|Uña=r:hand
    V|Vaca=p:3/cow|Vaso=n:cold-water
    W|Kiwi=g:fruits/kiwi
    X|Taxi=p:5/taxi
    Y|Yogur=n:yogurt|Yema=n:egg-yolk
    Z|Zapato=n:shoe|Zorro=p:4/fox
  `);

  const french = words(`
    A|Avion=t:passenger-jet|Arbre=a:t
    B|Ballon=p:2/ball|Bateau=p:5/sailboat
    C|Canard=p:3/duck|Cochon=p:3/pig
    D|Dent=n:tooth|Dé=n:dice
    E|École=p:5/school|Escabeau=h:garage/step-stool
    F|Fourmi=n:ant|Fourchette=g:utensils/fork
    G|Girafe=p:4/giraffe|Gants=h:garage/gloves
    H|Hérisson=b:hedgehog|Hippopotame=p:4/hippo
    I|Insecte=n:butterfly|Île=n:island
    J|Jouet=r:doll|Jumelles=n:binoculars
    K|Kiwi=g:fruits/kiwi|Kayak=t:kayak
    L|Lion=p:4/lion|Lune=r:moon
    M|Mouton=p:3/sheep|Main=r:hand
    N|Nez=r:nose|Nuage=g:geometry/cloud
    O|Orange=g:fruits/orange|Oiseau=p:5/bird
    P|Papillon=n:butterfly|Poisson=a:f
    Q|Quatre=n:four
    R|Renard=p:4/fox|Robot=n:robot
    S|Souris=r:mouse|Savon=n:soap
    T|Tigre=p:4/tiger|Tomate=g:vegetables/tomato
    U|Uniforme=n:uniform
    V|Vache=p:3/cow|Vélo=p:5/bicycle
    W|Kiwi=g:fruits/kiwi
    X|Taxi=p:5/taxi
    Y|Yaourt=n:yogurt
    Z|Zoo=n:zoo
  `);

  const hindi = words(`
    अ|अदरक=g:vegetables/ginger|अजगर=u:snake
    आ|आलू=g:vegetables/potato|आइसक्रीम=a:i
    इ|इंद्रधनुष=n:rainbow|इडली=n:idli
    ई|ईंट=n:brick
    उ|उपहार=b:present|उँगली=r:hand
    ऊ|ऊँट=p:4/camel
    ऋ|वसंत ऋतु=n:spring
    ए|एड़ी=n:foot
    ऐ|ऐलिगेटर=u:alligator
    ओ|ओखली=g:utensils/mortar
    औ|औषधि=n:medicine|औरत=n:mother
    अं|अंडा=n:egg|अंगूठा=r:hand
    अः|दुःख=n:sad-child
    क|कमल=r:lotus|कबूतर=p:3/pigeon
    ख|खिड़की=n:window|खिलौना=r:doll
    ग|गाय=p:3/cow|गमला=h:portico/planter
    घ|घोड़ा=p:3/horse|घड़ी=b:clock
    ङ|कंघी=r:comb|अंगूर=a:g
    च|चाँद=r:moon|चम्मच=g:utensils/spoon
    छ|छलनी=g:utensils/sieve
    ज|जूता=n:shoe|जहाज़=p:5/sailboat
    झ|झूला=p:2/swings|झाड़ू=h:garage/broom
    ञ|मंजन=n:tooth-powder
    ट|टोकरी=p:5/picnic-basket
    ठ|ठंडा पानी=n:cold-water
    ड|डिब्बा=n:box
    ढ|ढक्कन=n:lid
    ण|वीणा=n:veena
    त|तितली=n:butterfly|ताला=n:padlock
    थ|थैला=r:backpack|थर्मस=g:utensils/thermos
    द|दरवाज़ा=n:door|दाँत=n:tooth
    ध|धूप=a:s|धागा=n:thread
    न|नाक=r:nose|नारियल=r:coconut
    प|पानी=r:water|पतंग=p:2/kite
    फ|फल=a:a|फव्वारा=p:2/fountain
    ब|बिल्ली=p:3/cat|बस=p:5/bus
    भ|भैंस=p:3/buffalo|भेड़=p:3/sheep
    म|मोर=p:3/peacock|मोमबत्ती=n:candle
    य|योग=n:yoga
    र|रस्सी=n:rope|रोटी=n:roti
    ल|लड्डू=n:laddu|लालटेन=h:portico/lantern
    व|विमान=t:passenger-jet|विद्यालय=p:5/school
    श|शहद=n:honey|शलगम=g:vegetables/turnip
    ष|वर्षा=r:rain
    स|सूरज=a:s|साबुन=n:soap
    ह|हाथ=r:hand|हिरण=p:4/deer
    क्ष|क्षेत्र=n:field
    त्र|पत्र=h:portico/mailbox|चित्र=n:painting
    ज्ञ|विज्ञान=n:microscope
    श्र|आश्रय=p:5/gazebo
    ड़|घोड़ा=p:3/horse|चिड़िया=p:5/bird
    ढ़|बढ़ना=r:seedling
  `);

  const tamil = words(`
    அ|அம்மா=n:mother|அப்பா=family:father|அக்கா=relation:older-sister|அண்ணா=relation:older-brother|அன்னம்=p:5/swan
    ஆ|ஆமை=g:animals/turtle|ஆறு=r:river|ஆப்பிள்=a:a
    இ|இட்லி=n:idli|இஞ்சி=g:vegetables/ginger
    ஈ|ஈச்சம்பழம்=g:fruits/dates
    உ|உடை=b:jacket|உருளைக்கிழங்கு=g:vegetables/potato
    ஊ|ஊதுகுழல்=n:flute|ஊதா=g:vegetables/aubergine
    எ|எறும்பு=n:ant|எலுமிச்சை=g:fruits/lemon
    ஏ|ஏரி=n:lake
    ஐ|ஐஸ்கிரீம்=a:i|ஐயம்மா=family:grandmother|ஐயப்பா=family:grandfather
    ஒ|ஒட்டகம்=p:4/camel|ஒளி=p:2/sun
    ஓ|ஓடம்=p:5/sailboat|ஓவியம்=n:painting
    ஔ|ஔடதம்=n:medicine
    க்|மூக்கு=r:nose
    ங்|மாங்காய்=n:green-mango
    ச்|பூச்சி=a:b|எலுமிச்சை=g:fruits/lemon
    ஞ்|இஞ்சி=g:vegetables/ginger
    ட்|முட்டை=n:egg|குட்டிநாய்=p:5/shih-tzu
    ண்|வண்டி=r:handcart|பெண்=n:mother
    த்|கத்தரிக்காய்=g:vegetables/aubergine|கத்திரி=n:scissors
    ந்|முந்திரி=n:cashews
    ப்|கோப்பை=g:utensils/cup|உப்பு=r:salt
    ம்|விமானம்=t:passenger-jet|மாம்பழம்=g:fruits/mango
    ய்|தாய்=n:mother|பாய்=h:kids-room/play-rug
    ர்|நீர்=r:water
    ல்|பால்=a:m|பல்=n:tooth
    வ்|வவ்வால்=n:bat
    ழ்|மகிழ்ச்சி=n:happy-child
    ள்|வெள்ளரிக்காய்=g:vegetables/cucumber|முள்ளங்கி=g:vegetables/radish
    ற்|பற்பசை=n:toothpaste
    ன்|தேன்=n:honey
    ஃ|எஃகுக் கரண்டி=g:utensils/spoon
  `);

  const british = {
    ...english,
    A: english.A.map(([word, source]) => [word === 'Airplane' ? 'Aeroplane' : word, source]),
    Z: [['Zip', art.n('zipper')]]
  };

  const byLanguage = {
    'en-US': english, 'en-GB': british, 'de-DE': german, 'es-ES': spanish,
    'fr-FR': french, 'hi-IN': hindi, 'ta-IN': tamil, ase: english
  };
  const packs = {
    'en-US':'read-books-extra-words-us', 'en-GB':'read-books-extra-words-uk',
    'de-DE':'read-books-extra-words-de', 'es-ES':'read-books-extra-words-es',
    'fr-FR':'read-books-extra-words-fr', 'hi-IN':'read-books-extra-words-hi',
    'ta-IN':'read-books-extra-words-ta', ase:'read-books-extra-words-asl'
  };

  function pictureWords(locale, [letter, word, source]) {
    const examples = [...(byLanguage[locale]?.[letter] ?? [])];
    const baseIndex = locale === 'ta-IN' && letter === 'அ' ? 2 : 0;
    examples.splice(baseIndex, 0, [word, source]);
    return examples;
  }

  function cardWithWord(locale, course, base, [word, source]) {
    const [letter, , , originalBridge = course.bridge] = base;
    const startsWithLetter = word.toLocaleUpperCase(locale).startsWith(letter.toLocaleUpperCase(locale));
    let bridge = originalBridge;
    if (!startsWithLetter) {
      if (locale.startsWith('en-')) bridge = ['is', 'in'];
      if (locale === 'de-DE') bridge = ['wie', 'in'];
    }
    return [letter, word, source, bridge];
  }

  function parts(locale, [letter, word, , bridge]) {
    const catalogue = window.SaNaReadBooksCatalogue;
    if (locale === 'ase') return [letter, word];
    if (catalogue[locale].wordLesson) {
      const lesson = catalogue[locale].wordLesson(letter, word);
      return [bridge, [lesson.link, lesson.word].filter(Boolean).join(' ')];
    }
    return [letter, [...bridge, word].join(' ')];
  }

  const isTamilConsonant = (locale, letter) => locale === 'ta-IN' && window.SaNaReadBooksCatalogue[locale].isConsonant(letter);
  const packFor = (locale, letter) => isTamilConsonant(locale, letter) ? 'read-books-mei-words' : packs[locale];
  function phrase(locale, card) {
    const separator = locale === 'ase' ? '. ' : isTamilConsonant(locale, card[0]) ? ', ' : ' ';
    return parts(locale, card).join(separator) + '.';
  }
  window.SaNaReadBooksWords = {pictureWords, packFor, cardWithWord, parts, phrase};
})();
