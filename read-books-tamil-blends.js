(() => {
  'use strict';

  const vowels = [
    ['அ', '', 'a', 1, 'Short a, close to the vowel in “cut”.'],
    ['ஆ', 'ா', 'aa', 2, 'Long ah, as in “father”.'],
    ['இ', 'ி', 'i', 1, 'Short i, as in “sit”.'],
    ['ஈ', 'ீ', 'ee', 2, 'Long ee, as in “tree”.'],
    ['உ', 'ு', 'u', 1, 'Short u, as in “put”.'],
    ['ஊ', 'ூ', 'oo', 2, 'Long oo, as in “food”.'],
    ['எ', 'ெ', 'e', 1, 'Short e, close to the vowel in “bed”.'],
    ['ஏ', 'ே', 'ē', 2, 'Hold the e sound steady, without an ay glide.'],
    ['ஐ', 'ை', 'ai', 2, 'Say it like “eye”.'],
    ['ஒ', 'ொ', 'o', 1, 'Say a short, steady oh.'],
    ['ஓ', 'ோ', 'ō', 2, 'Hold a steady oh.'],
    ['ஔ', 'ௌ', 'au', 2, 'Say it like the ow in “cow”.']
  ];
  const consonants = [
    ['க்','k'], ['ங்','ng'], ['ச்','s'], ['ஞ்','ny'], ['ட்','ṭ'],
    ['ண்','ṇ'], ['த்','th'], ['ந்','n'], ['ப்','p'], ['ம்','m'],
    ['ய்','y'], ['ர்','r'], ['ல்','l'], ['வ்','v'], ['ழ்','zh'],
    ['ள்','ḷ'], ['ற்','ṟ'], ['ன்','ṉ']
  ];
  const alphabetArt = letter => 'read-books-art/v612/' + letter + '.webp';
  const habitat = (age, name) => 'game-book-art/v585/pop/' + age + '/' + name + '.webp';
  const food = name => 'read-books-art/v627/food/' + name + '.webp';
  const illustration = name => 'read-books-art/v637/vocabulary/' + name + '.webp';
  const examples = {
    க:['கடல்',illustration('sea')], கா:['காகம்',illustration('crow')], கி:['கிளி',habitat(5,'parrot')], கீ:['கீரை',food('spinach')],
    கு:['குடை',alphabetArt('u')], கூ:['கூடு',alphabetArt('n')],
    கை:['கை',illustration('hand')], கோ:['கோலம்',illustration('kolam')], சா:['சாவி',illustration('key')], சி:['சிங்கம்',habitat(4,'lion')],
    சீ:['சீப்பு',illustration('comb')], சூ:['சூரியன்',alphabetArt('s')], செ:['செடி',illustration('seedling')], சொ:['சொல்',illustration('open-book')], ஞா:['ஞாயிறு',alphabetArt('s')],
    ணி:['மணி',illustration('bell')], தா:['தாமரை',illustration('lotus')], தீ:['தீ',illustration('flame')], தே:['தேனீ',alphabetArt('b')], தோ:['தோசை',illustration('dosa')],
    ந:['நரி',habitat(4,'fox')], நா:['நாய்',habitat(3,'dog')], நீ:['நீர்',illustration('water')], நூ:['நூல்','read-books-art/v623/count/y.webp'],
    ப:['பந்து',habitat(2,'ball')], பா:['பால்',alphabetArt('m')], பு:['புலி',habitat(4,'tiger')],
    பூ:['பூ','read-books-art/v614/flower.webp'], பை:['பை',illustration('backpack')], பொ:['பொம்மை',illustration('doll')],
    மா:['மாம்பழம்',food('mango')], மீ:['மீன்',alphabetArt('f')], மு:['முயல்',alphabetArt('r')],
    மூ:['மூக்கு',illustration('nose')], மே:['மேகம்','glossy-art/v169/geometry/cloud.webp'], யா:['யானை',alphabetArt('e')], ரி:['வரிக்குதிரை',alphabetArt('z')],
    லா:['நிலா',illustration('moon')], வா:['வாழைப்பழம்',food('banana')], வீ:['வீடு',alphabetArt('h')],
    வெ:['வெள்ளரிக்காய்',food('cucumber')], ழ:['பழம்',alphabetArt('a')], ழை:['மழை',illustration('rain')],
    ளி:['கிளி',habitat(5,'parrot')], ற:['பறவை',habitat(5,'bird')], று:['ஆறு',illustration('river')], னா:['வினா',illustration('question')]
  };

  window.SaNaReadBooksTamilBlends = {
    nativeAlphabet:'தமிழ் உயிர்மெய்',
    pack:'read-books-tamil-blends',
    consonantGroups: consonants.map(([letter]) => letter),
    groupSize: vowels.length,
    pages: consonants.flatMap(([consonant, prefix]) =>
      vowels.map(([vowel, sign, sound, beats, note]) => {
        const letter = consonant.slice(0, -1) + sign;
        const [example = '', source = null] = examples[letter] ?? [];
        const blend = {consonant, vowel, roman:prefix + '[' + sound + ']', beats, note};
        return [letter, example, source, letter, blend];
      })
    )
  };
})();
