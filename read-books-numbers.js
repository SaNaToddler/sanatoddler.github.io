(() => {
  'use strict';

  const numberNames = {
    'en-US': 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six',
    'de-DE': 'eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig einundzwanzig zweiundzwanzig dreiundzwanzig vierundzwanzig fünfundzwanzig sechsundzwanzig',
    'es-ES': 'uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis',
    'fr-FR': 'un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt|vingt et un|vingt-deux|vingt-trois|vingt-quatre|vingt-cinq|vingt-six'
      .replace(/^([^|]+)/, words => words.split(' ').join('|')),
    'hi-IN': 'एक|दो|तीन|चार|पाँच|छह|सात|आठ|नौ|दस|ग्यारह|बारह|तेरह|चौदह|पंद्रह|सोलह|सत्रह|अठारह|उन्नीस|बीस|इक्कीस|बाईस|तेईस|चौबीस|पच्चीस|छब्बीस',
    'ta-IN': 'ஒன்று|இரண்டு|மூன்று|நான்கு|ஐந்து|ஆறு|ஏழு|எட்டு|ஒன்பது|பத்து|பதினொன்று|பன்னிரண்டு|பதின்மூன்று|பதினான்கு|பதினைந்து|பதினாறு|பதினேழு|பதினெட்டு|பத்தொன்பது|இருபது|இருபத்தொன்று|இருபத்திரண்டு|இருபத்து மூன்று|இருபத்து நான்கு|இருபத்தைந்து|இருபத்தாறு'
  };
  const labels = {
    'en-US': 'apple|bees|cars|ducks|elephants|fish|bunches of grapes|houses|ice cream cones|jellyfish|koalas|ladybugs|bottles of milk|nests|octopuses|pizzas|queens|rabbits|suns|trees|umbrellas|volcanoes|watermelons|xylophones|balls of yarn|zebras',
    'de-DE': 'Apfel|Bienen|Autos|Enten|Elefanten|Fische|Weintraubenbüschel|Häuser|Eistüten|Quallen|Koalas|Marienkäfer|Milchflaschen|Nester|Oktopusse|Pizzen|Königinnen|Kaninchen|Sonnen|Bäume|Regenschirme|Vulkane|Wassermelonen|Xylofone|Wollknäuel|Zebras',
    'es-ES': 'manzana|abejas|coches|patos|elefantes|peces|racimos de uvas|casas|conos de helado|medusas|koalas|mariquitas|botellas de leche|nidos|pulpos|pizzas|reinas|conejos|soles|árboles|paraguas|volcanes|sandías|xilófonos|ovillos de lana|cebras',
    'fr-FR': 'pomme|abeilles|voitures|canards|éléphants|poissons|grappes de raisin|maisons|cornets de glace|méduses|koalas|coccinelles|bouteilles de lait|nids|pieuvres|pizzas|reines|lapins|soleils|arbres|parapluies|volcans|pastèques|xylophones|pelotes de laine|zèbres',
    'hi-IN': 'सेब|मधुमक्खियाँ|कारें|बत्तखें|हाथी|मछलियाँ|अंगूर के गुच्छे|घर|आइसक्रीम कोन|जेलीफ़िश|कोआला|लेडीबग|दूध की बोतलें|घोंसले|ऑक्टोपस|पिज़्ज़ा|रानियाँ|खरगोश|सूरज|पेड़|छाते|ज्वालामुखी|तरबूज़|ज़ाइलोफ़ोन|ऊन के गोले|ज़ेब्रा',
    'ta-IN': 'ஆப்பிள்|தேனீக்கள்|கார்கள்|வாத்துகள்|யானைகள்|மீன்கள்|திராட்சைக் கொத்துகள்|வீடுகள்|ஐஸ்கிரீம் கோன்கள்|ஜெல்லி மீன்கள்|கோலாக்கள்|புள்ளி வண்டுகள்|பால் புட்டிகள்|கூடுகள்|ஆக்டோபஸ்கள்|பீட்சாக்கள்|அரசிகள்|முயல்கள்|சூரியன்கள்|மரங்கள்|குடைகள்|எரிமலைகள்|தர்பூசணிகள்|சைலோபோன்கள்|நூல் உருண்டைகள்|வரிக்குதிரைகள்'
  };
  const countNames = {
    'de-DE': {1: 'ein'},
    'es-ES': {1: 'una', 21: 'veintiún'},
    'fr-FR': {1: 'une'},
    'ta-IN': {1: 'ஒரு'}
  };

  const assets = window.SaNaReadBooksCatalogue['en-US'].pages.map(([letter], index) =>
    index === 0 ? 'count-art/apple.webp' : 'read-books-art/v623/count/' + letter.toLowerCase() + '.webp');

  function makeCourse(locale, pack, numberWords, nouns) {
    const names = numberWords.split(numberWords.includes('|') ? '|' : ' ');
    const objects = nouns.split('|');
    return {
      pack: 'read-books-count-phrases-' + pack,
      pages: assets.map((asset, index) => {
        const number = index + 1;
        const countName = countNames[locale]?.[number] ?? names[index];
        return [String(number), names[index], asset, objects[index], countName];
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
    'hi-IN': {...makeCourse('hi-IN', 'hi', numberNames['hi-IN'], labels['hi-IN']), pack:'read-books-indic-hi'},
    'ta-IN': {...makeCourse('ta-IN', 'ta', numberNames['ta-IN'], labels['ta-IN']), pack:'read-books-indic-ta'},
    'ase': {...english, voiceLocale: 'en-US', numberSigns: true}
  };
})();
