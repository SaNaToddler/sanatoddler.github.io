(() => {
  'use strict';

  const foods = {
    vegetables: [
      ['carrot', 'carrot', 'Karotte', 'zanahoria', 'carotte'],
      ['broccoli', 'broccoli', 'Brokkoli', 'brócoli', 'brocoli'],
      ['potato', 'potato', 'Kartoffel', 'patata', 'pomme de terre'],
      ['tomato', 'tomato', 'Tomate', 'tomate', 'tomate'],
      ['cucumber', 'cucumber', 'Gurke', 'pepino', 'concombre'],
      ['pumpkin', 'pumpkin', 'Kürbis', 'calabaza', 'citrouille'],
      ['corn', 'corn', 'Mais', 'maíz', 'maïs', 'sweetcorn'],
      ['peas', 'peas', 'Erbsen', 'guisantes', 'petits pois']
    ],
    fruits: [
      ['apple', 'apple', 'Apfel', 'manzana', 'pomme'],
      ['banana', 'banana', 'Banane', 'plátano', 'banane'],
      ['orange', 'orange', 'Orange', 'naranja', 'orange'],
      ['strawberry', 'strawberry', 'Erdbeere', 'fresa', 'fraise'],
      ['grapes', 'grapes', 'Trauben', 'uvas', 'raisins'],
      ['pear', 'pear', 'Birne', 'pera', 'poire'],
      ['mango', 'mango', 'Mango', 'mango', 'mangue'],
      ['watermelon', 'watermelon', 'Wassermelone', 'sandía', 'pastèque']
    ],
    greens: [
      ['lettuce', 'lettuce', 'Blattsalat', 'lechuga', 'laitue'],
      ['spinach', 'spinach', 'Spinat', 'espinaca', 'épinards'],
      ['cabbage', 'cabbage', 'Weißkohl', 'repollo', 'chou vert'],
      ['kale', 'kale', 'Grünkohl', 'col rizada', 'chou kale'],
      ['bok-choy', 'bok choy', 'Pak Choi', 'pak choi', 'pak-choï'],
      ['chard', 'Swiss chard', 'Mangold', 'acelga', 'blette']
    ]
  };

  const indicNames = {
    carrot: ['गाजर','கேரட்'], broccoli: ['ब्रोकली','ப்ரோக்கோலி'],
    potato: ['आलू','உருளைக்கிழங்கு'], tomato: ['टमाटर','தக்காளி'],
    cucumber: ['खीरा','வெள்ளரிக்காய்'], pumpkin: ['कद्दू','பூசணிக்காய்'],
    corn: ['मक्का','மக்காச்சோளம்'], peas: ['मटर','பட்டாணி'],
    apple: ['सेब','ஆப்பிள்'], banana: ['केला','வாழைப்பழம்'],
    orange: ['संतरा','ஆரஞ்சு'], strawberry: ['स्ट्रॉबेरी','ஸ்ட்ராபெர்ரி'],
    grapes: ['अंगूर','திராட்சை'], pear: ['नाशपाती','பேரிக்காய்'],
    mango: ['आम','மாம்பழம்'], watermelon: ['तरबूज़','தர்பூசணி'],
    lettuce: ['सलाद पत्ता','லெட்டூஸ் கீரை'], spinach: ['पालक','பசலைக்கீரை'],
    cabbage: ['पत्ता गोभी','முட்டைக்கோஸ்'], kale: ['केल','கேல் கீரை'],
    'bok-choy': ['बॉक चॉय','பாக் சாய் கீரை'], chard: ['स्विस चार्ड','சுவிஸ் சார்ட் கீரை']
  };
  function makeCourse(items, pack, column) {
    return {
      pack: 'read-books-foods-' + pack,
      food: true,
      pages: items.map(row => {
        const name = row[column] ?? row[1];
        return [name, name, 'read-books-art/v627/food/' + row[0] + '.webp'];
      })
    };
  }

  window.SaNaReadBooksFoods = Object.fromEntries(Object.entries(foods).map(([category, items]) => {
    const english = makeCourse(items, 'us', 1);
    return [category, {
      'en-US': english,
      'en-GB': makeCourse(items, 'uk', 6),
      'de-DE': makeCourse(items, 'de', 2),
      'es-ES': makeCourse(items, 'es', 3),
      'fr-FR': makeCourse(items, 'fr', 4),
      'hi-IN': {...makeCourse(items.map(([id]) => [id, indicNames[id][0]]), 'hi', 1), pack:'read-books-indic-hi'},
      'ta-IN': {...makeCourse(items.map(([id]) => [id, indicNames[id][1]]), 'ta', 1), pack:'read-books-indic-ta'},
      'ase': {...english, voiceLocale: 'en-US', fingerspell: true}
    }];
  }));
})();
