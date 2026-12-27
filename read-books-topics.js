(() => {
  'use strict';

  const food = name => 'read-books-art/v627/food/' + name + '.webp';
  const animalArt = letter => 'read-books-art/v612/' + letter + '.webp';
  const habitat = (age, name) => 'game-book-art/v585/pop/' + age + '/' + name + '.webp';
  const topics = {
    vegetables: [
      ['asparagus', 'Asparagus', 'Spargel', 'espárrago', 'asperge'],
      [food('broccoli'), 'Broccoli', 'Brokkoli', 'brócoli', 'brocoli'],
      [food('carrot'), 'Carrot', 'Karotte', 'zanahoria', 'carotte'],
      ['drumstick', 'Drumstick', 'Moringaschote', 'vaina de moringa', 'gousse de moringa'],
      ['eggplant', 'Eggplant', 'Aubergine', 'berenjena', 'aubergine'],
      ['fennel', 'Fennel', 'Fenchel', 'hinojo', 'fenouil'],
      ['garlic', 'Garlic', 'Knoblauch', 'ajo', 'ail'],
      ['horseradish', 'Horseradish', 'Meerrettich', 'rábano picante', 'raifort'],
      ['iceberg-lettuce', 'Iceberg Lettuce', 'Eisbergsalat', 'lechuga iceberg', 'laitue iceberg'],
      ['jalapeno', 'Jalapeño', 'Jalapeño', 'jalapeño', 'jalapeño'],
      [food('kale'), 'Kale', 'Grünkohl', 'col rizada', 'chou kale'],
      ['leek', 'Leek', 'Lauch', 'puerro', 'poireau'],
      ['mushroom', 'Mushroom', 'Champignon', 'champiñón', 'champignon'],
      ['napa-cabbage', 'Napa Cabbage', 'Chinakohl', 'col china', 'chou chinois'],
      ['red-onion', 'Onion', 'Zwiebel', 'cebolla', 'oignon'],
      [food('potato'), 'Potato', 'Kartoffel', 'patata', 'pomme de terre'],
      ['queen-squash', 'Queen Squash', 'Table-Queen-Kürbis', 'calabaza Table Queen', 'courge Table Queen'],
      ['radish', 'Radish', 'Radieschen', 'rábano', 'radis'],
      [food('spinach'), 'Spinach', 'Spinat', 'espinaca', 'épinards'],
      [food('tomato'), 'Tomato', 'Tomate', 'tomate', 'tomate'],
      ['ulluco', 'Ulluco', 'Ulluco', 'ulluco', 'ulluco'],
      ['vidalia-onion', 'Vidalia Onion', 'Vidalia-Zwiebel', 'cebolla Vidalia', 'oignon Vidalia'],
      ['watercress', 'Watercress', 'Brunnenkresse', 'berro', 'cresson'],
      [food('watermelon'), 'Xigua', 'Wassermelone', 'sandía', 'pastèque'],
      ['yam', 'Yam', 'Yamswurzel', 'ñame', 'igname'],
      ['zucchini', 'Zucchini', 'Zucchini', 'calabacín', 'courgette']
    ],
    fruits: [
      [food('apple'), 'Apple', 'Apfel', 'manzana', 'pomme'],
      [food('banana'), 'Banana', 'Banane', 'plátano', 'banane'],
      ['cherry', 'Cherry', 'Kirsche', 'cereza', 'cerise'],
      ['dragon-fruit', 'Dragon Fruit', 'Drachenfrucht', 'pitahaya', 'fruit du dragon'],
      ['elderberry', 'Elderberry', 'Holunderbeere', 'baya de saúco', 'baie de sureau'],
      ['fig', 'Fig', 'Feige', 'higo', 'figue'],
      ['green-grapes', 'Grapes', 'Weintrauben', 'uvas', 'raisins'],
      ['honeydew', 'Honeydew', 'Honigmelone', 'melón dulce', 'melon miel'],
      ['indian-fig', 'Indian Fig', 'Kaktusfeige', 'tuna', 'figue de Barbarie'],
      ['jackfruit', 'Jackfruit', 'Jackfrucht', 'yaca', 'fruit du jacquier'],
      ['kiwi', 'Kiwi', 'Kiwi', 'kiwi', 'kiwi'],
      ['lemon', 'Lemon', 'Zitrone', 'limón', 'citron'],
      [food('mango'), 'Mango', 'Mango', 'mango', 'mangue'],
      ['nectarine', 'Nectarine', 'Nektarine', 'nectarina', 'nectarine'],
      [food('orange'), 'Orange', 'Orange', 'naranja', 'orange'],
      ['papaya', 'Papaya', 'Papaya', 'papaya', 'papaye'],
      ['quince', 'Quince', 'Quitte', 'membrillo', 'coing'],
      ['raspberry', 'Raspberry', 'Himbeere', 'frambuesa', 'framboise'],
      [food('strawberry'), 'Strawberry', 'Erdbeere', 'fresa', 'fraise'],
      ['tangerine', 'Tangerine', 'Mandarine', 'mandarina', 'tangerine'],
      ['ugli-fruit', 'Ugli Fruit', 'Ugli-Frucht', 'fruta ugli', 'ugli'],
      ['voavanga', 'Voavanga', 'Voavanga', 'voavanga', 'voavanga'],
      [food('watermelon'), 'Watermelon', 'Wassermelone', 'sandía', 'pastèque'],
      [food('watermelon'), 'Xigua', 'Wassermelone', 'sandía', 'pastèque'],
      ['yellow-passion-fruit', 'Yellow Passion Fruit', 'Gelbe Passionsfrucht', 'maracuyá amarillo', 'fruit de la passion jaune'],
      ['zucchini', 'Zucchini Fruit', 'Zucchini', 'calabacín', 'courgette']
    ],
    animals: [
      ['alligator', 'Alligator', 'Alligator', 'aligátor', 'alligator'],
      [habitat(4, 'brown-bear'), 'Bear', 'Bär', 'oso', 'ours'],
      [habitat(3, 'cat'), 'Cat', 'Katze', 'gato', 'chat'],
      [habitat(3, 'dog'), 'Dog', 'Hund', 'perro', 'chien'],
      [animalArt('e'), 'Elephant', 'Elefant', 'elefante', 'éléphant'],
      [habitat(4, 'fox'), 'Fox', 'Fuchs', 'zorro', 'renard'],
      [habitat(4, 'giraffe'), 'Giraffe', 'Giraffe', 'jirafa', 'girafe'],
      [habitat(3, 'horse'), 'Horse', 'Pferd', 'caballo', 'cheval'],
      ['iguana', 'Iguana', 'Leguan', 'iguana', 'iguane'],
      [animalArt('j'), 'Jellyfish', 'Qualle', 'medusa', 'méduse'],
      [habitat(4, 'kangaroo'), 'Kangaroo', 'Känguru', 'canguro', 'kangourou'],
      [habitat(4, 'lion'), 'Lion', 'Löwe', 'león', 'lion'],
      [habitat(4, 'monkey'), 'Monkey', 'Affe', 'mono', 'singe'],
      ['narwhal', 'Narwhal', 'Narwal', 'narval', 'narval'],
      ['read-books-art/v617/fr/owl.webp', 'Owl', 'Eule', 'búho', 'hibou'],
      [habitat(4, 'penguin'), 'Penguin', 'Pinguin', 'pingüino', 'manchot'],
      [habitat(3, 'quail'), 'Quail', 'Wachtel', 'codorniz', 'caille'],
      [animalArt('r'), 'Rabbit', 'Kaninchen', 'conejo', 'lapin'],
      ['snake', 'Snake', 'Schlange', 'serpiente', 'serpent'],
      [habitat(4, 'tiger'), 'Tiger', 'Tiger', 'tigre', 'tigre'],
      ['urial', 'Urial', 'Urial', 'urial', 'urial'],
      ['vulture', 'Vulture', 'Geier', 'buitre', 'vautour'],
      ['whale', 'Whale', 'Wal', 'ballena', 'baleine'],
      ['xray-fish', 'X-ray Fish', 'Röntgensalmler', 'tetra de rayos X', 'tétra rayon X'],
      ['read-books-art/v614/yak.webp', 'Yak', 'Yak', 'yak', 'yack'],
      [animalArt('z'), 'Zebra', 'Zebra', 'cebra', 'zèbre']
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
      pack: 'read-books-topics-' + pack,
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
      'ase': {...english, voiceLocale: 'en-US', fingerspell: true}
    }];
  }));
})();
