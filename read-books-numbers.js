(() => {
  'use strict';

  const numberNames = {
    'en-US': 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six',
    'de-DE': 'eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig einundzwanzig zweiundzwanzig dreiundzwanzig vierundzwanzig fünfundzwanzig sechsundzwanzig',
    'es-ES': 'uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis',
    'fr-FR': 'un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt|vingt et un|vingt-deux|vingt-trois|vingt-quatre|vingt-cinq|vingt-six'
      .replace(/^([^|]+)/, words => words.split(' ').join('|'))
  };
  const labels = {
    'en-US': 'apple|bees|cars|ducks|elephants|fish|bunches of grapes|houses|ice cream cones|jellyfish|koalas|ladybugs|bottles of milk|nests|octopuses|pizzas|queens|rabbits|suns|trees|umbrellas|volcanoes|watermelons|xylophones|balls of yarn|zebras',
    'de-DE': 'Apfel|Bienen|Autos|Enten|Elefanten|Fische|Weintraubenbüschel|Häuser|Eistüten|Quallen|Koalas|Marienkäfer|Milchflaschen|Nester|Oktopusse|Pizzen|Königinnen|Kaninchen|Sonnen|Bäume|Regenschirme|Vulkane|Wassermelonen|Xylofone|Wollknäuel|Zebras',
    'es-ES': 'manzana|abejas|coches|patos|elefantes|peces|racimos de uvas|casas|conos de helado|medusas|koalas|mariquitas|botellas de leche|nidos|pulpos|pizzas|reinas|conejos|soles|árboles|paraguas|volcanes|sandías|xilófonos|ovillos de lana|cebras',
    'fr-FR': 'pomme|abeilles|voitures|canards|éléphants|poissons|grappes de raisin|maisons|cornets de glace|méduses|koalas|coccinelles|bouteilles de lait|nids|pieuvres|pizzas|reines|lapins|soleils|arbres|parapluies|volcans|pastèques|xylophones|pelotes de laine|zèbres'
  };
  const countNames = {
    'de-DE': {1: 'ein'},
    'es-ES': {1: 'una', 21: 'veintiún'},
    'fr-FR': {1: 'une'}
  };

  const assets = window.SaNaReadBooksCatalogue['en-US'].pages.map(([letter], index) =>
    index === 0 ? 'count-art/apple.webp' : 'read-books-art/v623/count/' + letter.toLowerCase() + '.webp');

  function makeCourse(locale, pack, numberWords, nouns) {
    const names = numberWords.split(locale === 'fr-FR' ? '|' : ' ');
    const objects = nouns.split('|');
    return {
      pack: 'read-books-count-phrases-' + pack,
      pages: assets.map((asset, index) => {
        const number = index + 1;
        const countName = countNames[locale]?.[number] ?? names[index];
        return [String(number), names[index], asset, objects[index], countName + ' ' + objects[index]];
      })
    };
  }

  const english = makeCourse('en-US', 'us', numberNames['en-US'], labels['en-US']);
  window.SaNaReadBooksNumbers = {
    'en-US': english,
    'en-GB': makeCourse('en-GB', 'uk', numberNames['en-US'], labels['en-US'].replace('ladybugs', 'ladybirds')),
    'de-DE': makeCourse('de-DE', 'de', numberNames['de-DE'], labels['de-DE']),
    'es-ES': makeCourse('es-ES', 'es', numberNames['es-ES'], labels['es-ES']),
    'fr-FR': makeCourse('fr-FR', 'fr', numberNames['fr-FR'], labels['fr-FR']),
    'ase': {...english, voiceLocale: 'en-US', numberSigns: true}
  };
})();
