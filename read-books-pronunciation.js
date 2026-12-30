(() => {
  'use strict';

  const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const split = values => values.split('|').map(value => value.trim());
  function byLetter(letters, values) {
    const sounds = split(values);
    return Object.fromEntries(letters.map((letter, index) => [letter, sounds[index]]));
  }

  const englishLetters = byLetter(latin,
    'ay|bee|see|dee|ee|eff|jee|aytch|eye|jay|kay|ell|em|en|oh|pee|kyoo|ar|ess|tee|yoo|vee|DUB-ul-yoo|eks|why|zee');
  const letters = {
    'de-DE': byLetter([...latin, 'Ä', 'Ö', 'Ü', 'ß'],
      `ah|beh|tseh|deh|eh|eff|geh|hah|ee|yot|kah|ell|em|en|oh|peh|koo|ehr|ess|teh|oo|fow|veh|iks|
      UP-see-lon (rounded first vowel)|tsett|eh (long)|eh with rounded lips|ee with rounded lips|ess-tsett`),
    'es-ES': byLetter([...latin.slice(0, 14), 'Ñ', ...latin.slice(14)],
      `ah|beh|theh|deh|eh|EH-feh|heh|AH-cheh|ee|HOH-tah|kah|EH-leh|EH-meh|EH-neh|EH-nyeh|
      oh|peh|koo|EH-rreh|EH-seh|teh|oo|OO-beh|OO-beh DOH-bleh|EH-kees|yeh|THEH-tah`),
    'fr-FR': byLetter(latin,
      `ah|bay|say|day|uh (rounded lips)|eff|zhay|ahsh|ee|zhee|kah|ell|em|en|oh|pay|kee with rounded lips|
      ehr|ess|tay|ee with rounded lips|vay|DOO-bluh-vay|eeks|ee-grek|zehd`),
    'hi-IN': byLetter('अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह क्ष त्र ज्ञ श्र ड़ ढ़'.split(' '),
      `uh (short)|aah (long)|ih (short)|ee (long)|oo (short)|oo (long)|rih|ay|eh (open)|oh|aw|ung|uh-hah|
      kuh|kuh with a puff of air|guh|guh with a puff of air|nguh|
      chuh|chuh with a puff of air|juh|juh with a puff of air|nyuh|
      tuh (tongue curled back)|tuh with a puff of air (tongue curled back)|
      duh (tongue curled back)|duh with a puff of air (tongue curled back)|nuh (tongue curled back)|
      tuh (tongue at the teeth)|tuh with a puff of air (tongue at the teeth)|
      duh (tongue at the teeth)|duh with a puff of air (tongue at the teeth)|nuh|
      puh|puh with a puff of air|buh|buh with a puff of air|muh|
      yuh|ruh (tapped r)|luh|vuh|shuh|shuh (tongue curled back)|suh|huh|
      kshuh|truh|gyuh|shruh|uh-ruh (tongue curled back)|uh-ruh with a puff of air`),
    'ta-IN': byLetter('அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன் ஃ'.split(' '),
      `uh (short)|aah (long)|ih (short)|ee (long)|oo (short, as in book)|oo (long, as in food)|
      eh (short)|ay (held steady)|eye|oh (short)|oh (long)|ow (as in cow)|
      ik|ing|ich|iny|it (tongue curled back)|in (tongue curled back)|
      ith (t with tongue at the teeth)|in (tongue at the teeth)|ip|im|iy|ir (tapped r)|il|iv|
      ir (tongue curled back)|il (tongue curled back)|ir (strong r)|in|AA-yu-tha e-zhut-thu`)
  };

  const numbers = {
    'en-US': split(`wun|too|three|for|f-eye-v|siks|SEV-un|ayt|n-eye-n|ten|ih-LEV-un|twelv|thur-TEEN|for-TEEN|
      fif-TEEN|siks-TEEN|sev-un-TEEN|ay-TEEN|n-eye-n-TEEN|TWEN-tee|TWEN-tee wun|TWEN-tee too|TWEN-tee three|
      TWEN-tee for|TWEN-tee f-eye-v|TWEN-tee siks`),
    'de-DE': split(`yns|tsvy|dry|feer|fuenf|zeks|ZEE-ben|akht|noyn|tsehn|elf|tsvurlf|DRY-tsehn|FEER-tsehn|
      FUENF-tsehn|ZEKH-tsehn|ZEEP-tsehn|AKH-tsehn|NOYN-tsehn|TSVAHN-tsikh|YN-unt-TSVAHN-tsikh|
      TSVY-unt-TSVAHN-tsikh|DRY-unt-TSVAHN-tsikh|FEER-unt-TSVAHN-tsikh|FUENF-unt-TSVAHN-tsikh|ZEKS-unt-TSVAHN-tsikh`),
    'es-ES': split(`OO-noh|dohs|trehs|KWAH-troh|THEEN-koh|says|SYEH-teh|OH-choh|NWEH-beh|dyehth|OHN-theh|
      DOH-theh|TREH-theh|kah-TOHR-theh|KEEN-theh|dyeh-thee-SAYS|dyeh-thee-SYEH-teh|dyeh-thee-OH-choh|
      dyeh-thee-NWEH-beh|BAYN-teh|bayn-tee-OO-noh|bayn-tee-DOHS|bayn-tee-TREHS|bayn-tee-KWAH-troh|
      bayn-tee-THEEN-koh|bayn-tee-SAYS`),
    'fr-FR': split(`uhn|duh (rounded lips)|trwah|katr|sank|sees|set|weet|nuf|dees|onz|dooz|trez|kah-torz|kanz|
      sez|dee-set|deez-weet|deez-nuf|van|van-tay-uhn|van-duh|van-trwah|van-katr|van-sank|van-sees`),
    'hi-IN': split(`ayk|doh|teen|chaar|paanch (nasal vowel)|chhuh|saat|aath|nau|dus|GYAA-ruh|BAA-ruh|TAY-ruh|
      CHOW-duh|PUN-druh|SOH-luh|SUT-ruh|uh-THAA-ruh|un-NEES|bees|ik-KEES|baa-EES|tay-EES|chow-BEES|puch-CHEES|chhub-BEES`),
    'ta-IN': split(`ON-dru|ih-RUN-du|MOON-dru|NAAN-gu|EYN-du|AA-ru|AY-zhu|ET-tu|on-BA-du|PUT-thu|puh-thi-NON-dru|
      pan-ni-RUN-du|puh-thin-MOON-dru|puh-thi-NAAN-gu|puh-thi-NEYN-du|puh-thi-NAA-ru|puh-thi-NAY-zhu|puh-thi-NET-tu|
      puth-thon-BA-du|ih-ru-PU-thu|ih-ru-puth-thon-DRU|ih-ru-puth-thi-RUN-du|ih-ru-PUT-thu MOON-dru|
      ih-ru-PUT-thu NAAN-gu|ih-ru-puth-TEYN-du|ih-ru-puth-THAA-ru`)
  };
  const britishNumbers = {4:'faw', 14:'faw-TEEN', 24:'TWEN-tee faw'};

  // One row per picture, in US, UK, German, Spanish, French, Hindi and Tamil order.
  const foods = {
    carrot: split('KAIR-ut|KARR-ut|kah-ROT-uh|thah-nah-OH-ryah|kah-ROT|GAA-jur|KAY-rut'),
    broccoli: split('BRAH-kuh-lee|BROK-uh-lee|BROK-oh-lee|BROH-koh-lee|broh-koh-LEE|BROH-kuh-lee|PROH-koh-lee'),
    potato: split('puh-TAY-toh|puh-TAY-toh|kar-TOF-ul|pah-TAH-tah|pom-duh-TEHR|AA-loo|oo-ru-lai-ki-ZHUNG-gu'),
    tomato: split('tuh-MAY-toh|tuh-MAH-toh|toh-MAH-tuh|toh-MAH-teh|toh-MAT|tuh-MAA-tur|thak-KAA-li'),
    cucumber: split('KYOO-kum-ber|KYOO-kum-buh|GOOR-kuh|peh-PEE-noh|kon-KONBR|KHEE-raa|vel-luh-ri-KAAI'),
    pumpkin: split('PUMP-kin|PUMP-kin|KUER-bis|kah-lah-BAH-thah|see-TROOY|KUD-doo|poo-suh-ni-KAAI'),
    corn: split('korn|kawn|mys|mah-EETH|mah-EES|MUK-kaa|muk-kaa-CHOH-lum'),
    peas: split('peez|peez|AIRB-sun|gee-SAHN-tehs|puh-tee-PWAH|MUT-ur|put-TAA-ni'),
    apple: split('AP-ul|AP-ul|AHP-ful|mahn-THAH-nah|pom|sayb|AAP-pil'),
    banana: split('buh-NAN-uh|buh-NAH-nuh|bah-NAH-nuh|PLAH-tah-noh|bah-NAN|KAY-laa|vaa-zhai-puh-ZHUM'),
    orange: split('OR-inj|OR-inj|oh-RAHN-zhuh|nah-RAHN-hah|oh-RAHNZH|SUN-trah|AA-run-ju'),
    strawberry: split('STRAW-beh-ree|STRAW-bree|AIRT-bay-ruh|FREH-sah|frez|STRAW-beh-ree|STRAW-beh-ree'),
    grapes: split('grayps|grayps|TROW-bun|OO-bahs|ray-ZAN|ung-GOOR|thi-RAAT-chai'),
    pear: split('pair|peh (long)|BEER-nuh|PEH-rah|pwar|naa-shuh-PAA-tee|pay-ri-KAAI'),
    mango: split('MANG-goh|MANG-goh|MANG-goh|MAHN-goh|mahng|aam|maam-puh-ZHUM'),
    watermelon: split('WAW-ter-mel-un|WAW-tuh-mel-un|VAH-sur-meh-LOH-nuh|sun-DEE-ah|pahs-TEK|tur-BOOZ|thar-poo-SUH-ni'),
    lettuce: split('LET-iss|LET-iss|BLAHT-zah-laht|leh-CHOO-gah|leh-TUE|suh-LAAD put-TAA|let-TOOS KEE-rai'),
    spinach: split('SPIN-ich|SPIN-ich|shpee-NAHT|ehs-pee-NAH-kah|eh-pee-NAR|PAA-luk|puh-suh-lai-KEE-rai'),
    cabbage: split('KAB-ij|KAB-ij|VYS-kohl|reh-POH-yoh|shoo-vehr|put-TAA GOH-bee|mut-tai-KOHS'),
    kale: split('kayl|kayl|GRUEN-kohl|kol ree-THAH-dah|shoo kayl|kayl|kayl KEE-rai'),
    'bok-choy': split('bok choy|bok choy|pak choy|pak choy|pak choy|bawk choy|paak chaai KEE-rai'),
    chard: split('swiss chard|swiss chahd|MANG-golt|ah-THEL-gah|blet|swis chaard|suh-vis chaart KEE-rai')
  };
  const spanishFoodVariants = {
    carrot:'sah-nah-OH-ryah', pumpkin:'kah-lah-BAH-sah', corn:'mah-EES',
    apple:'mahn-SAH-nah', kale:'kol ree-SAH-dah', chard:'ah-SEL-gah'
  };
  const foodLanguages = ['en-US','en-GB','de-DE','es-ES','fr-FR','hi-IN','ta-IN'];
  const english = (us, uk) => us === uk ? us : 'US ' + us + ' · UK ' + uk;

  // Brackets mark the part of an English example that carries the sound.
  const soundWords = {
    ah: 'F[a]ther|P[a]lm',
    cup: 'B[u]t|C[u]p|S[u]n',
    schwa: '[A]bout|Sof[a]',
    sit: 'S[i]t|F[i]sh|S[i]x',
    ee: 'Tr[ee]|F[ee]t|Gr[ee]n',
    put: 'P[u]t|B[oo]k|L[oo]k|F[u]ll|G[oo]d',
    food: 'F[oo]d|M[oo]n|Sch[oo]l|Bl[ue]|R[u]le',
    eh: 'B[e]d|H[ea]d|R[e]d',
    ay: 'C[a]ke|R[ai]n|Pl[ay]',
    tay: '[Ta]ble|[Ta]ke',
    eye: 'K[i]te|L[i]ght|Tr[y]',
    oh: 'G[o]|B[oa]t|Sn[ow]',
    ow: 'C[ow]|H[ou]se|Cl[ou]d',
    aw: 'S[aw]|L[aw]',
    ar: 'C[ar]|St[ar]',
    bee: '[Bee]|[Bee]t',
    see: '[Sea]t|[See]d|[Sea]l',
    jay: '[Jay]|[J]elly',
    yoo: '[Yoo]-hoo|[U]nit|[U]se',
    why: '[Why]|[Whi]te',
    ex: '[Ex]tra|[Ex]it',
    zee: '[Ze]bra|Ea[sy]',
    zed: 'B[ed]|R[ed]',
    b: 'Ca[b]in|Ro[b]ot',
    d: 'La[dd]er|Bu[dd]y',
    f: 'Co[ff]ee|Mu[ff]in',
    g: 'Wa[g]on|Ba[g]',
    h: '[H]at|[H]ouse',
    j: 'Ma[g]ic|Wa[g]es',
    k: 'S[k]ip|Ma[k]er',
    l: 'Be[ll]|He[ll]o',
    m: 'Ca[m]el|Su[mm]er',
    n: 'Ba[n]ana|Ca[n]dy',
    p: 'Ha[pp]y|Ta[p]',
    r: 'Ca[rr]ot|Ba[rr]el',
    s: 'Me[ss]y|Mi[ss]',
    t: 'S[t]ep|S[t]one',
    v: 'Se[v]en|Ri[v]er',
    w: 'A[w]ay|S[w]im',
    y: 'Be[y]ond|[Y]es',
    z: 'Bu[zz]|Fu[zz]y',
    sh: 'Fi[sh]|Wa[sh]',
    ch: 'Ri[ch]|Swi[tch]',
    th: 'Too[th]|Ba[th]',
    ts: 'Ca[ts]|Ha[ts]',
    ng: 'Si[ng]|Wi[ng]',
    zh: 'Mea[s]ure|Vi[si]on',
    ik: 'S[ick]|P[ick]|T[ick]',
    ing: 'S[ing]|W[ing]',
    ich: 'R[ich]|Sw[itch]',
    it: 'S[it]|H[it]',
    in: 'P[in]|W[in]',
    ip: 'S[ip]|R[ip]',
    im: 'Sw[im]|Sl[im]',
    il: 'H[ill]|F[ill]',
    iv: 'G[ive]|L[ive] (verb)',
    er: 'H[er]|B[ir]d'
  };
  const englishSounds = byLetter(latin,
    'ay|bee|see|d|ee|f|j|h|eye|jay|k|l|m|n|oh|p|k|ar|s|t|yoo|v|w|ex|why|zee');
  const letterSounds = {
    'de-DE': byLetter([...latin,'Ä','Ö','Ü','ß'],
      'ah|b|ts|d|ay|f|g|h|ee|y|k|l|m|n|oh|p|food|r|s|t|food|ow|v|ex|sit|ts|eh|ay|ee|s'),
    'es-ES': byLetter([...latin.slice(0,14),'Ñ',...latin.slice(14)],
      'ah|b|th|d|eh|f|h|ch|ee|h|k|l|m|n|ny|oh|p|food|r|s|t|food|b|b|ex|y|th'),
    'fr-FR': byLetter(latin,
      'ah|b|ay|d|schwa|f|zh|sh|ee|zh|k|l|m|n|oh|p|ee|r|s|tay|ee|v|v|ex|ee|z'),
    'hi-IN': byLetter('अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह क्ष त्र ज्ञ श्र ड़ ढ़'.split(' '),
      `schwa|ah|sit|ee|put|food|sit|ay|eh|oh|aw|ng|h|k|k|g|g|ng|ch|ch|j|j|ny|t|t|d|d|n|t|t|d|d|n|
      p|p|b|b|m|y|r|l|v|sh|sh|s|h|sh|t|g|sh|r|r`),
    'ta-IN': byLetter('அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன் ஃ'.split(' '),
      `cup|ah|sit|ee|put|food|eh|ay|eye|oh|oh|ow|ik|ing|ich|ny|it|in|it|in|ip|im|y|r|il|iv|r|il|r|in|`)
  };
  const vowelBeats = {
    'ta-IN': {அ:1,ஆ:2,இ:1,ஈ:2,உ:1,ஊ:2,எ:1,ஏ:2,ஐ:2,ஒ:1,ஓ:2,ஔ:2}
  };
  // Parent-friendly respellings in the lesson language when English lacks the sound.
  const nativeExamples = {
    'de-DE': {E:'[eh]lehfant', R:'[r]aygensheerm', Ö:'[ö]l', Ü:'[ü]berrashung', Y:'[ü]psilon'},
    'es-ES': {G:'[kh]enteh', J:'[kh]eeraafah', Ñ:'[ny]oo', R:'[rr]aanah'},
    'fr-FR': {E:'[eu]h', Q:'t[u]', R:'[r]ayzan', U:'[u]zeen'},
    'hi-IN': {
      ऋ:'[ri]shi', ए:'[e]k', अं:'a[ng]goor', अः:'praata[h]',
      ख:'[kh]argosh', घ:'[gh]ar', छ:'[chh]aata', झ:'[jh]anda', ञ:'a[nj]an',
      ट:'[ṭ]amaatar', ठ:'[ṭh]ela', ड:'[ḍ]amaru', ढ:'[ḍh]ol', ण:'hira[ṇ]',
      त:'[t]arbooz', थ:'[th]aali', द:'[d]oodh', ध:'[dh]anush',
      फ:'[ph]ool', भ:'[bh]aaloo', र:'[r]aani', व:'[v]an', ष:'[ṣh]atkon',
      क्ष:'ka[ksh]aa', त्र:'[tr]ikon', ज्ञ:'[gy]aan', श्र:'[shr]am', ड़:'pe[ṛ]', ढ़:'pa[ṛh]naa'
    },
    'ta-IN': {
      'ஏ':'[ē]ni', 'ஒ':'[o]ttagachivingi', 'ஓ':'[ō]naai',
      'ஞ்':'ma[nj]al', 'ட்':'pa[ṭṭ]am', 'ண்':'ka[ṇ]', 'த்':'pu[tth]agam', 'ந்':'pa[n]dhu',
      'ர்':'kaa[r]', 'வ்':'a[vv]ai', 'ழ்':'tami[zh]', 'ள்':'pa[ḷḷ]i', 'ற்':'kaa[tr]u', 'ஃ':'e[ḵ]ku'
    }
  };
  const nativeLabels = {
    'de-DE':'German example', 'es-ES':'Spanish example', 'fr-FR':'French example',
    'hi-IN':'Hindi example', 'ta-IN':'Tamil example'
  };
  const pronunciationNotes = {
    'de-DE': {E:'Hold the vowel steady.', R:'Use the German r from Repeat Voice.', Ö:'Start with the vowel in “say” and round your lips.',
      Ü:'Say “ee” with rounded lips.', Y:'Start with a short “i” and round your lips.', ß:'The letter is named Eszett. The sound in a word is “s”.'},
    'es-ES': {C:'In much of Spain, the letter name starts like “th” in “thin”.', G:'Start with a breathier sound than English “h”.',
      J:'Start with a breathier sound than English “h”.', Ñ:'Say ny together as one nasal sound.', R:'Roll the r at the start of rana.', Z:'In much of Spain, the letter name starts like “th” in “thin”.'},
    'fr-FR': {E:'Round your lips for the name of E.', G:'Use the middle sound in “measure”.', J:'Use the middle sound in “measure”.',
      Q:'Round your lips for the final “ee” sound.', R:'Use the French r from Repeat Voice.', U:'Say “ee” with rounded lips.'},
    'hi-IN': {ऋ:'Start with a tapped r before the short vowel.', ए:'Hold the vowel steady.', अं:'Let the vowel carry a nasal sound.', अः:'Release a soft breath after the vowel.',
      ख:'Release a puff of air after k.', घ:'Release extra breath while voicing g.', छ:'Release a puff of air after ch.',
      झ:'Release extra breath while voicing j.', ञ:'In अञ्जन, listen for the nasal sound just before j.', ट:'Curl your tongue tip back for t.', ठ:'Curl your tongue tip back and add a puff of air.',
      ड:'Curl your tongue tip back for d.', ढ:'Curl your tongue tip back and add extra breath.', ण:'Curl your tongue tip back for n.',
      त:'Place your tongue tip against your upper teeth.', थ:'Place your tongue at your upper teeth and release a puff of air.',
      द:'Place your tongue tip against your upper teeth.', ध:'Place your tongue at your upper teeth and release extra breath.',
      फ:'Release a puff of air after p.', भ:'Release extra breath while voicing b.', र:'Tap the r once.',
      व:'Make a light sound between English v and w.', ष:'Curl your tongue tip back for sh.', क्ष:'Join k and sh.',
      त्र:'Join t and a tapped r.', ज्ञ:'Say g with a y sound.', श्र:'Join sh and a tapped r.',
      ड़:'Curl your tongue tip back and tap it once.', ढ़:'Curl your tongue tip back, tap it and release extra breath.'},
    'ta-IN': {ஏ:'Hold the vowel steady without the English “ay” glide.', ஒ:'Make the “oh” sound briefly.', ஓ:'Hold a steady “oh” without the English glide.',
      ஞ்:'Listen for nj in மஞ்சள் with Repeat Voice.', ட்:'Curl your tongue tip back for t.', ண்:'Curl your tongue tip back for n.',
      த்:'Touch your upper teeth with your tongue tip for t.', ந்:'Touch your upper teeth with your tongue tip for n.',
      ர்:'Tap your tongue tip once.', வ்:'Make a light sound between English v and w.',
      ழ்:'Curl your tongue tip back for the zh sound in தமிழ்.', ள்:'Curl your tongue tip back for l.',
      ற்:'The doubled ற in காற்று sounds like tr.', ஃ:'The ḵ marks ஃ in எஃகு. Listen with Repeat Voice.'}
  };

  function examples(locale, letter, food) {
    if (locale === 'ase') return null;
    if (food) {
      const alternative = locale === 'es-ES' ? spanishFoodVariants[food] : undefined;
      return alternative ? {
        label:'Spain voice',
        note:'TH as in “thin”. Latin America and parts of Spain say ' + alternative + '.'
      } : null;
    }
    const isEnglish = locale === 'en-US' || locale === 'en-GB';
    const sound = locale === 'en-GB' && letter === 'Z' ? 'zed'
      : isEnglish ? englishSounds[letter] : letterSounds[locale]?.[letter];
    const nativeWord = nativeExamples[locale]?.[letter];
    const words = !nativeWord && soundWords[sound] ? split(soundWords[sound]) : [];
    const beats = vowelBeats[locale]?.[letter];
    const note = pronunciationNotes[locale]?.[letter] || (locale === 'en-GB' && letter === 'Z' ? 'The letter name rhymes with bed.' : '');
    const timing = beats === 1 ? 'Short · 1 beat' : beats === 2 ? 'Long · 2 beats' : '';
    const phonetic = nativeWord ? '' : sound === 'put' ? '/ʊ/' : sound === 'food' ? '/uː/' : '';
    const label = nativeWord ? nativeLabels[locale] : 'Say it';
    return {words, nativeWord, label, timing, phonetic, note};
  }

  function hint(locale, {letter, number, food}) {
    if (locale === 'ase') return '';
    const isEnglish = locale === 'en-US' || locale === 'en-GB';
    if (number !== undefined) {
      const index = Number(number) - 1;
      const say = numbers[isEnglish ? 'en-US' : locale]?.[index];
      return isEnglish ? english(say, britishNumbers[number] || say) : say;
    }
    if (food) {
      const cues = foods[food];
      return isEnglish ? english(cues?.[0], cues?.[1]) : cues?.[foodLanguages.indexOf(locale)];
    }
    if (isEnglish) return letter === 'Z' ? english('zee', 'zed') : englishLetters[letter];
    return letters[locale]?.[letter];
  }

  window.SaNaReadBooksPronunciation = {hint, examples};
})();
