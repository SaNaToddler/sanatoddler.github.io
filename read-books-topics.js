(() => {
  'use strict';

  const food = name => 'read-books-art/v627/food/' + name + '.webp';
  const animalArt = letter => 'read-books-art/v612/' + letter + '.webp';
  const habitat = (age, name) => 'game-book-art/v585/pop/' + age + '/' + name + '.webp';
  const topics = {
    vegetables: [
      ['asparagus', 'Asparagus', 'Spargel', 'espárrago', 'asperge', 'ऐस्पैरागस', 'அஸ்பாரகஸ்'],
      [food('broccoli'), 'Broccoli', 'Brokkoli', 'brócoli', 'brocoli', 'ब्रोकली', 'ப்ரோக்கோலி'],
      [food('carrot'), 'Carrot', 'Karotte', 'zanahoria', 'carotte', 'गाजर', 'கேரட்'],
      ['drumstick', 'Drumstick', 'Moringaschote', 'vaina de moringa', 'gousse de moringa', 'सहजन की फली', 'முருங்கைக்காய்'],
      ['eggplant', 'Eggplant', 'Aubergine', 'berenjena', 'aubergine', 'बैंगन', 'கத்தரிக்காய்'],
      ['fennel', 'Fennel', 'Fenchel', 'hinojo', 'fenouil', 'सौंफ़', 'சோம்பு'],
      ['garlic', 'Garlic', 'Knoblauch', 'ajo', 'ail', 'लहसुन', 'பூண்டு'],
      ['horseradish', 'Horseradish', 'Meerrettich', 'rábano picante', 'raifort', 'हॉर्सरैडिश', 'ஹார்ஸ்ராடிஷ்'],
      ['iceberg-lettuce', 'Iceberg Lettuce', 'Eisbergsalat', 'lechuga iceberg', 'laitue iceberg', 'आइसबर्ग लेट्यूस', 'ஐஸ்பெர்க் லெட்டூஸ்'],
      ['jalapeno', 'Jalapeño', 'Jalapeño', 'jalapeño', 'jalapeño', 'हालापेन्यो मिर्च', 'ஹலபென்யோ மிளகாய்'],
      [food('kale'), 'Kale', 'Grünkohl', 'col rizada', 'chou kale', 'केल', 'கேல் கீரை'],
      ['leek', 'Leek', 'Lauch', 'puerro', 'poireau', 'लीक', 'லீக்'],
      ['mushroom', 'Mushroom', 'Champignon', 'champiñón', 'champignon', 'खुम्बी', 'காளான்'],
      ['napa-cabbage', 'Napa Cabbage', 'Chinakohl', 'col china', 'chou chinois', 'चीनी पत्ता गोभी', 'சீன முட்டைக்கோஸ்'],
      ['red-onion', 'Onion', 'Zwiebel', 'cebolla', 'oignon', 'प्याज़', 'வெங்காயம்'],
      [food('potato'), 'Potato', 'Kartoffel', 'patata', 'pomme de terre', 'आलू', 'உருளைக்கிழங்கு'],
      ['queen-squash', 'Queen Squash', 'Table-Queen-Kürbis', 'calabaza Table Queen', 'courge Table Queen', 'टेबल क्वीन स्क्वैश', 'டேபிள் குயின் ஸ்குவாஷ்'],
      ['radish', 'Radish', 'Radieschen', 'rábano', 'radis', 'मूली', 'முள்ளங்கி'],
      [food('spinach'), 'Spinach', 'Spinat', 'espinaca', 'épinards', 'पालक', 'பசலைக்கீரை'],
      [food('tomato'), 'Tomato', 'Tomate', 'tomate', 'tomate', 'टमाटर', 'தக்காளி'],
      ['ulluco', 'Ulluco', 'Ulluco', 'ulluco', 'ulluco', 'उल्लूको', 'உல்லுகோ'],
      ['vidalia-onion', 'Vidalia Onion', 'Vidalia-Zwiebel', 'cebolla Vidalia', 'oignon Vidalia', 'विडालिया प्याज़', 'விடாலியா வெங்காயம்'],
      ['watercress', 'Watercress', 'Brunnenkresse', 'berro', 'cresson', 'वॉटरक्रेस', 'வாட்டர்கிரெஸ் கீரை'],
      [food('watermelon'), 'Xigua', 'Wassermelone', 'sandía', 'pastèque', 'तरबूज़', 'தர்பூசணி'],
      ['yam', 'Yam', 'Yamswurzel', 'ñame', 'igname', 'रतालू', 'சேனைக்கிழங்கு'],
      ['zucchini', 'Zucchini', 'Zucchini', 'calabacín', 'courgette', 'ज़ुकीनी', 'சுக்கினி']
    ],
    fruits: [
      [food('apple'), 'Apple', 'Apfel', 'manzana', 'pomme', 'सेब', 'ஆப்பிள்'],
      [food('banana'), 'Banana', 'Banane', 'plátano', 'banane', 'केला', 'வாழைப்பழம்'],
      ['cherry', 'Cherry', 'Kirsche', 'cereza', 'cerise', 'चेरी', 'செர்ரி'],
      ['dragon-fruit', 'Dragon Fruit', 'Drachenfrucht', 'pitahaya', 'fruit du dragon', 'ड्रैगन फ्रूट', 'டிராகன் பழம்'],
      ['elderberry', 'Elderberry', 'Holunderbeere', 'baya de saúco', 'baie de sureau', 'एल्डरबेरी', 'எல்டர்பெர்ரி'],
      ['fig', 'Fig', 'Feige', 'higo', 'figue', 'अंजीर', 'அத்திப்பழம்'],
      ['green-grapes', 'Grapes', 'Weintrauben', 'uvas', 'raisins', 'अंगूर', 'திராட்சை'],
      ['honeydew', 'Honeydew', 'Honigmelone', 'melón dulce', 'melon miel', 'मीठा खरबूजा', 'தேன் முலாம்பழம்'],
      ['indian-fig', 'Indian Fig', 'Kaktusfeige', 'tuna', 'figue de Barbarie', 'नागफनी का फल', 'சப்பாத்திக் கள்ளிப் பழம்'],
      ['jackfruit', 'Jackfruit', 'Jackfrucht', 'yaca', 'fruit du jacquier', 'कटहल', 'பலாப்பழம்'],
      ['kiwi', 'Kiwi', 'Kiwi', 'kiwi', 'kiwi', 'कीवी', 'கிவி'],
      ['lemon', 'Lemon', 'Zitrone', 'limón', 'citron', 'नींबू', 'எலுமிச்சை'],
      [food('mango'), 'Mango', 'Mango', 'mango', 'mangue', 'आम', 'மாம்பழம்'],
      ['nectarine', 'Nectarine', 'Nektarine', 'nectarina', 'nectarine', 'नेक्टरीन', 'நெக்டரின்'],
      [food('orange'), 'Orange', 'Orange', 'naranja', 'orange', 'संतरा', 'ஆரஞ்சு'],
      ['papaya', 'Papaya', 'Papaya', 'papaya', 'papaye', 'पपीता', 'பப்பாளி'],
      ['quince', 'Quince', 'Quitte', 'membrillo', 'coing', 'बही', 'குவின்ஸ் பழம்'],
      ['raspberry', 'Raspberry', 'Himbeere', 'frambuesa', 'framboise', 'रास्पबेरी', 'ராஸ்பெர்ரி'],
      [food('strawberry'), 'Strawberry', 'Erdbeere', 'fresa', 'fraise', 'स्ट्रॉबेरी', 'ஸ்ட்ராபெர்ரி'],
      ['tangerine', 'Tangerine', 'Mandarine', 'mandarina', 'tangerine', 'टैंजरीन', 'டேஞ்சரின்'],
      ['ugli-fruit', 'Ugli Fruit', 'Ugli-Frucht', 'fruta ugli', 'ugli', 'अग्ली फल', 'அக்லி பழம்'],
      ['voavanga', 'Voavanga', 'Voavanga', 'voavanga', 'voavanga', 'वोआवांगा', 'வோவாங்கா பழம்'],
      [food('watermelon'), 'Watermelon', 'Wassermelone', 'sandía', 'pastèque', 'तरबूज़', 'தர்பூசணி'],
      [food('watermelon'), 'Xigua', 'Wassermelone', 'sandía', 'pastèque', 'तरबूज़', 'தர்பூசணி'],
      ['yellow-passion-fruit', 'Yellow Passion Fruit', 'Gelbe Passionsfrucht', 'maracuyá amarillo', 'fruit de la passion jaune', 'पीला पैशन फ्रूट', 'மஞ்சள் பேஷன் பழம்'],
      ['zucchini', 'Zucchini Fruit', 'Zucchini', 'calabacín', 'courgette', 'ज़ुकीनी', 'சுக்கினி']
    ],
    animals: [
      ['alligator', 'Alligator', 'Alligator', 'aligátor', 'alligator', 'ऐलिगेटर', 'அலிகேட்டர் முதலை'],
      [habitat(4, 'brown-bear'), 'Bear', 'Bär', 'oso', 'ours', 'भालू', 'கரடி'],
      [habitat(3, 'cat'), 'Cat', 'Katze', 'gato', 'chat', 'बिल्ली', 'பூனை'],
      [habitat(3, 'dog'), 'Dog', 'Hund', 'perro', 'chien', 'कुत्ता', 'நாய்'],
      [animalArt('e'), 'Elephant', 'Elefant', 'elefante', 'éléphant', 'हाथी', 'யானை'],
      [habitat(4, 'fox'), 'Fox', 'Fuchs', 'zorro', 'renard', 'लोमड़ी', 'நரி'],
      [habitat(4, 'giraffe'), 'Giraffe', 'Giraffe', 'jirafa', 'girafe', 'जिराफ़', 'ஒட்டகச்சிவிங்கி'],
      [habitat(3, 'horse'), 'Horse', 'Pferd', 'caballo', 'cheval', 'घोड़ा', 'குதிரை'],
      ['iguana', 'Iguana', 'Leguan', 'iguana', 'iguane', 'इगुआना', 'இகுவானா'],
      [animalArt('j'), 'Jellyfish', 'Qualle', 'medusa', 'méduse', 'जेलीफ़िश', 'ஜெல்லி மீன்'],
      [habitat(4, 'kangaroo'), 'Kangaroo', 'Känguru', 'canguro', 'kangourou', 'कंगारू', 'கங்காரு'],
      [habitat(4, 'lion'), 'Lion', 'Löwe', 'león', 'lion', 'शेर', 'சிங்கம்'],
      [habitat(4, 'monkey'), 'Monkey', 'Affe', 'mono', 'singe', 'बंदर', 'குரங்கு'],
      ['narwhal', 'Narwhal', 'Narwal', 'narval', 'narval', 'नारव्हाल', 'நார்வால்'],
      ['read-books-art/v617/fr/owl.webp', 'Owl', 'Eule', 'búho', 'hibou', 'उल्लू', 'ஆந்தை'],
      [habitat(4, 'penguin'), 'Penguin', 'Pinguin', 'pingüino', 'manchot', 'पेंगुइन', 'பென்குயின்'],
      [habitat(3, 'quail'), 'Quail', 'Wachtel', 'codorniz', 'caille', 'बटेर', 'காடை'],
      [animalArt('r'), 'Rabbit', 'Kaninchen', 'conejo', 'lapin', 'खरगोश', 'முயல்'],
      ['snake', 'Snake', 'Schlange', 'serpiente', 'serpent', 'साँप', 'பாம்பு'],
      [habitat(4, 'tiger'), 'Tiger', 'Tiger', 'tigre', 'tigre', 'बाघ', 'புலி'],
      ['urial', 'Urial', 'Urial', 'urial', 'urial', 'यूरियल जंगली भेड़', 'யூரியல் காட்டுச் செம்மறியாடு'],
      ['vulture', 'Vulture', 'Geier', 'buitre', 'vautour', 'गिद्ध', 'கழுகு'],
      ['whale', 'Whale', 'Wal', 'ballena', 'baleine', 'व्हेल', 'திமிங்கலம்'],
      ['xray-fish', 'X-ray Fish', 'Röntgensalmler', 'tetra de rayos X', 'tétra rayon X', 'एक्स-रे टेट्रा मछली', 'எக்ஸ் ரே டெட்ரா மீன்'],
      ['read-books-art/v614/yak.webp', 'Yak', 'Yak', 'yak', 'yack', 'याक', 'யாக்'],
      [animalArt('z'), 'Zebra', 'Zebra', 'cebra', 'zèbre', 'ज़ेब्रा', 'வரிக்குதிரை']
    ]
  };

  const notes = {
    'Drumstick': 'Moringa pod',
    'Indian Fig': 'Prickly pear',
    'Queen Squash': 'Table Queen acorn squash',
    'Voavanga': 'Spanish tamarind',
    'Xigua': 'Watermelon',
    'X-ray Fish': 'X-ray tetra'
  };

  function makeCourse(items, pack, column, readLetter = false) {
    return {
      pack: pack === 'hi' || pack === 'ta' ? 'read-books-indic-' + pack : 'read-books-topics-' + pack,
      topic: true,
      readLetter,
      pages: items.map(([asset, english, ...translations], index) => {
        const name = translations[column] ?? english;
        const source = asset.includes('/') ? asset : 'read-books-art/v628/topics/' + asset + '.webp';
        return [String.fromCharCode(65 + index), name, source, notes[english], english];
      })
    };
  }

  window.SaNaReadBooksTopics = Object.fromEntries(Object.entries(topics).map(([category, items]) => {
    const english = makeCourse(items, 'us', -1, true);
    return [category, {
      'en-US': english,
      'en-GB': makeCourse(items, 'uk', -1, true),
      'de-DE': makeCourse(items, 'de', 0),
      'es-ES': makeCourse(items, 'es', 1),
      'fr-FR': makeCourse(items, 'fr', 2),
      'hi-IN': makeCourse(items, 'hi', 3),
      'ta-IN': makeCourse(items, 'ta', 4),
      'ase': {...english, voiceLocale: 'en-US', fingerspell: true}
    }];
  }));
})();
