(() => {
  'use strict';

  const catalogue = window.SaNaReadBooksCatalogue;
  const wordBank = window.SaNaReadBooksWords;
  const numbers = window.SaNaReadBooksNumbers;
  const tamilBlends = window.SaNaReadBooksTamilBlends;
  const foods = window.SaNaReadBooksFoods;
  const topics = window.SaNaReadBooksTopics;
  const pronunciation = window.SaNaReadBooksPronunciation;
  const preference = 'sanaReadBooksLanguageV1';
  const tamil = catalogue['ta-IN'];
  const {familyCourse, prepareFamilyPicker} = window.SaNaTamilWritingWords;
  const tamilBlendCues = new Map(tamil.pages.map(([letter, word, source]) => [letter, {word, source}]));
  tamilBlendCues.set('ஒ', {word:'ஒட்டகம்', source:'game-book-art/v585/pop/4/camel.webp'});
  const beginnerBooks = {...catalogue, 'ta-IN': tamil.beginner};
  const booksByAge = {
    2: {
      alphabet: {label: 'A to Z', title: 'A To Z', wordChoices: true, courses: beginnerBooks},
      numbers: {label: '1 to 26', title: '1 To 26', courses: numbers}
    },
    3: {
      vegetables: {label: 'Vegetables', title: 'Vegetables', courses: foods.vegetables},
      fruits: {label: 'Fruits', title: 'Fruits', courses: foods.fruits},
      greens: {label: 'Green Leaves', title: 'Green Leaves', courses: foods.greens}
    },
    4: {
      vegetableAlphabet: {label: 'Vegetables A to Z', title: 'Vegetables A To Z', courses: topics.vegetables},
      fruitAlphabet: {label: 'Fruits A to Z', title: 'Fruits A To Z', courses: topics.fruits},
      animalAlphabet: {label: 'Animals A to Z', title: 'Animals A To Z', courses: topics.animals}
    },
    5: {
      alphabet: {label: 'தமிழ் எழுத்துகள்', title: 'தமிழ் எழுத்துகள்', lang: 'ta', wordChoices: true, courses: {'ta-IN': tamil}},
      tamilConsonants: {label: 'மெய்யெழுத்துகள்', title: 'தமிழ் மெய்யெழுத்துகள்', lang: 'ta', wordChoices: true, courses: {'ta-IN': tamil.consonants}},
      tamilBlends: {label: 'உயிர்மெய்', title: 'தமிழ் உயிர்மெய்', lang: 'ta', courses: {'ta-IN': tamilBlends}},
      family: {label: 'உறவுகள்', title: 'உறவுகள்', lang: 'ta', courses: {'ta-IN': familyCourse}}
    }
  };
  const handshapes = new Map(catalogue.ase.pages.map(([letter, , source]) => [letter, source]));

  function mount(room, {speak, stopSpeaking, demoState, enableSound, setTitle}) {
    const find = id => room.querySelector('#' + id);
    const preview = find('read-books-preview');
    const reader = find('read-books-reader');
    const picture = find('read-books-picture');
    const signedPicture = find('read-books-signed-picture');
    const signingMotion = find('read-books-signing-motion');
    const blendPictures = find('read-books-blend-pictures');
    const blendParts = Array.from(blendPictures.querySelectorAll('figure'), figure => ({
      image: figure.querySelector('img'),
      label: figure.querySelector('.read-books-blend-letter'),
      word: figure.querySelector('.read-books-blend-word')
    }));
    const caption = find('read-books-caption');
    const pronunciationRow = find('read-books-pronunciation');
    const pronunciationLabel = find('read-books-pronunciation-label');
    const pronunciationSound = find('read-books-pronunciation-sound');
    const soundTiming = find('read-books-sound-timing');
    const soundExamples = find('read-books-sound-examples');
    const soundWords = find('read-books-sound-words');
    const soundNote = find('read-books-sound-note');
    const heading = find('read-books-heading');
    const firstLink = find('read-books-first-link');
    const secondLink = find('read-books-second-link');
    const word = find('read-books-word');
    const announcement = find('read-books-announcement');
    const previous = find('read-books-previous');
    const next = find('read-books-next');
    const jump = find('read-books-letter');
    const wordChoice = find('read-books-example');
    const language = find('read-books-language');
    const bookTabs = find('read-books-book');
    const countingScene = find('read-books-counting');
    const counters = find('read-books-counters');
    const signPanel = find('read-books-number-sign');
    const signVideo = find('read-books-sign-video');
    const signSource = find('read-books-sign-source');
    const foodSigns = find('read-books-food-signs');
    const foodLetters = find('read-books-food-letters');
    const repeat = find('read-books-repeat');
    const readAloud = find('read-books-aloud');
    let preferredLocale = 'en-US';
    let openAge;
    let bookId;
    let page = 0;
    let wordIndex = 0;
    let playback = '';
    let timer;

    try {
      const saved = localStorage.getItem(preference);
      if (Object.hasOwn(catalogue, saved)) preferredLocale = saved;
    } catch { /* Reading is available without saved settings. */ }
    let locale = preferredLocale;
    language.value = locale;

    const isCounting = () => bookId === 'numbers';
    const selectedBook = () => booksByAge[openAge][bookId];
    const course = () => selectedBook().courses[locale];
    const choicesAt = (index = page) => selectedBook().wordChoices
      ? wordBank.pictureWords(locale, course().pages[index])
      : [];
    const lastChoice = (index = page) => Math.max(0, choicesAt(index).length - 1);
    function cardAt(index, choice) {
      const base = course().pages[index];
      const example = choicesAt(index)[choice];
      return example && example[0] !== base[1] ? wordBank.cardWithWord(locale, course(), base, example) : base;
    }
    const currentPage = () => cardAt(page, wordIndex);
    const onLastCard = () => page === course().pages.length - 1 && wordIndex === lastChoice();
    const nextCard = () => wordIndex < lastChoice()
      ? [page, wordIndex + 1]
      : [(page + 1) % course().pages.length, 0];
    const voiceLocale = () => course().voiceLocale || locale;
    const wordLesson = ([letter, example]) => course().nativeAlphabet && example
      ? catalogue[locale].wordLesson(letter, example)
      : null;

    function phrase() {
      const card = currentPage();
      if (card !== course().pages[page]) return wordBank.phrase(locale, card);
      const [letter, example, , bridge = course().bridge, countName] = card;
      if (isCounting()) return example + ', ' + countName + ' ' + bridge + '.';
      if (course().nativeAlphabet) {
        const lesson = wordLesson(card);
        if (!lesson) return bridge + '.';
        return (lesson.link ? [bridge, lesson.link, lesson.word].join(' ') : bridge + ', ' + lesson.word) + '.';
      }
      if (course().food || course().vocabulary) return example + '.';
      if (course().topic) return course().readLetter ? letter + ', ' + example + '.' : example + '.';
      if (course().signed) return letter + '. ' + example + '.';
      return [letter, ...bridge, example].join(' ') + '.';
    }

    function speakPage() {
      const text = phrase();
      const narrationLanguage = voiceLocale();
      const card = currentPage();
      let pack = course().pack;
      if (card !== course().pages[page]) pack = wordBank.packFor(locale, card[0]);
      else if (wordLesson(card)?.link) pack = catalogue[locale].linkedPack;
      speak(text, narrationLanguage, pack);
      return window.SaNaVoice.duration(text, narrationLanguage);
    }

    function stopReading() {
      clearTimeout(timer);
      if (playback === 'demo') demoState(false);
      playback = '';
      readAloud.setAttribute('aria-pressed', 'false');
      readAloud.textContent = 'Read Continue';
      stopSpeaking();
    }

    function playSign() {
      if (signVideo.readyState > 0) signVideo.currentTime = 0;
      void signVideo.play().catch(() => {});
    }

    function showCount(number, asset, label) {
      const quantity = Number(number);
      const columns = quantity <= 2 ? quantity : quantity <= 5 ? Math.ceil(quantity / 2) : 5;
      counters.style.setProperty('--count-columns', String(columns));
      counters.style.setProperty('--count-rows', String(Math.ceil(quantity / columns)));
      counters.style.removeProperty('--count-art-ratio');
      counters.setAttribute('aria-label', number + ' ' + label);
      counters.replaceChildren(...Array.from({length: quantity}, (_, index) => {
        const tile = document.createElement('div');
        tile.className = 'read-books-counter';
        const art = document.createElement('div');
        art.className = 'read-books-counter-art';
        const picture = new Image();
        picture.alt = '';
        picture.draggable = false;
        if (index === 0) {
          picture.addEventListener('load', () => {
            if (counters.contains(picture)) {
              const ratio = picture.naturalWidth / picture.naturalHeight;
              counters.style.setProperty('--count-art-ratio', String(ratio));
            }
          }, {once: true});
        }
        picture.src = './' + asset;
        const badge = document.createElement('span');
        badge.className = 'read-books-counter-number';
        badge.setAttribute('aria-hidden', 'true');
        badge.textContent = String(index + 1);
        art.append(picture);
        tile.append(badge, art);
        return tile;
      }));
      if (course().numberSigns) {
        const sourceId = window.SaNaReadBooksNumberSigns[quantity - 1];
        signSource.href = 'https://aslsignbank.com/dictionary/gloss/' + sourceId + '.html';
        signVideo.setAttribute('aria-label', 'ASL sign for ' + number);
        signVideo.src = './read-books-art/v623/asl-numbers/' + number + '.mp4';
        playSign();
      }
    }

    function showFoodSigns(name) {
      foodSigns.setAttribute('aria-label', 'ASL fingerspelling for ' + name);
      const words = name.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase().match(/[A-Z]+/g) ?? [];
      foodLetters.replaceChildren(...words.map(word => {
        const group = document.createElement('div');
        group.className = 'read-books-food-spelling-word';
        for (const letter of word) {
          const sign = document.createElement('div');
          sign.className = 'read-books-food-letter';
          const hand = new Image();
          hand.alt = '';
          hand.draggable = false;
          hand.src = './' + handshapes.get(letter);
          const label = document.createElement('span');
          label.textContent = letter;
          sign.append(hand, label);
          group.append(sign);
        }
        return group;
      }));
    }

    function highlightedSound(word) {
      const [start, phoneme, end] = word.split(/[\[\]]/);
      const emphasis = document.createElement('strong');
      emphasis.className = 'read-books-matching-sound';
      emphasis.textContent = phoneme;
      return [start, emphasis, end];
    }

    function showPronunciation({letter, number, food, blend}, topic) {
      const guideLocale = topic && !['ase','en-GB'].includes(locale) ? 'en-US' : locale;
      const sound = pronunciation?.hint(guideLocale, {letter, number, food}) || '';
      pronunciationRow.hidden = !sound && !blend;
      const sample = sound && number === undefined ? pronunciation.examples(guideLocale, letter, food) : null;
      const spelling = blend?.roman || sample?.nativeWord;
      pronunciationLabel.textContent = blend ? 'Blend' : sample?.label || 'Say it';
      pronunciationSound.replaceChildren(...(spelling ? highlightedSound(spelling) : [sound]));
      if (blend) {
        const parts = document.createElement('span');
        parts.className = 'read-books-blend-parts';
        parts.lang = 'ta';
        parts.textContent = blend.consonant + ' + ' + blend.vowel + ' = ' + letter;
        const length = blend.beats === 1 ? 'Short · 1 beat' : 'Long · 2 beats';
        soundTiming.hidden = false;
        soundTiming.replaceChildren(parts, ' · ' + length);
      } else {
        const timing = [sample?.timing, sample?.phonetic && 'English ' + sample.phonetic].filter(Boolean).join(' · ');
        soundTiming.hidden = !timing;
        soundTiming.textContent = timing;
      }
      const note = blend?.note || sample?.note;
      soundNote.hidden = !note;
      soundNote.textContent = note || '';
      const words = sample?.words ?? [];
      soundExamples.hidden = !words.length;
      soundWords.replaceChildren(...words.map(word => {
        const item = document.createElement('li');
        item.append(...highlightedSound(word));
        return item;
      }));
    }

    function show(index, choice = 0) {
      page = index;
      wordIndex = choice;
      const card = currentPage();
      const [letter, example, source, detail = course().bridge, variant] = card;
      const lesson = wordLesson(card);
      const signed = Boolean(course().signed);
      const counting = isCounting();
      const food = Boolean(course().food);
      const vocabulary = Boolean(course().vocabulary);
      const singleWord = food || vocabulary;
      const topic = Boolean(course().topic);
      const nativeAlphabet = Boolean(course().nativeAlphabet);
      const blend = course().consonantGroups ? variant : undefined;
      const movement = course().movement?.[letter];
      caption.lang = announcement.lang = voiceLocale();
      showPronunciation({
        letter,
        number: counting ? letter : undefined,
        food: food ? source.split('/').at(-1).split('.')[0] : undefined,
        blend
      }, topic);
      heading.textContent = singleWord ? example.toLocaleUpperCase(voiceLocale()) : letter;
      firstLink.hidden = signed || singleWord || (nativeAlphabet && !lesson?.link);
      secondLink.hidden = signed || singleWord || nativeAlphabet;
      word.hidden = singleWord || (nativeAlphabet && !example);
      signingMotion.hidden = !movement;
      signingMotion.textContent = movement || '';
      if (counting) {
        firstLink.textContent = example.toLocaleUpperCase(voiceLocale());
        secondLink.textContent = variant.toLocaleUpperCase(voiceLocale());
        caption.style.setProperty('--reader-word-length', String(Math.max(detail.length, 9)));
        word.textContent = detail.toLocaleUpperCase(voiceLocale());
        showCount(letter, source, detail);
      } else if (singleWord) {
        if (course().fingerspell) showFoodSigns(example);
      } else if (topic) {
        firstLink.hidden = course().readLetter;
        firstLink.textContent = variant;
        firstLink.lang = 'en-US';
        secondLink.hidden = !detail || !course().readLetter;
        secondLink.textContent = detail ?? '';
        word.textContent = example.toLocaleUpperCase(voiceLocale());
        if (course().fingerspell) showFoodSigns(variant);
      } else if (nativeAlphabet) {
        caption.style.removeProperty('--reader-word-length');
        firstLink.textContent = lesson?.link ?? '';
        word.textContent = lesson?.word ?? example;
      } else if (signed) {
        caption.style.setProperty('--reader-word-length', String(Math.max(example.length, 9)));
        word.textContent = example.toLocaleUpperCase(voiceLocale());
      } else {
        firstLink.textContent = detail[0].toLocaleUpperCase(locale);
        secondLink.textContent = detail[1].toLocaleUpperCase(locale);
        caption.style.setProperty('--reader-word-length', String(Math.max(example.length, 9)));
        word.textContent = letter === 'ß' ? example : example.toLocaleUpperCase(locale);
      }
      if (!topic) firstLink.removeAttribute('lang');
      picture.hidden = counting || !source;
      if (!picture.hidden) {
        picture.src = './' + (signed ? course().pages[page][2] : source);
        picture.lang = signed ? 'en' : voiceLocale();
        picture.alt = signed ? 'ASL letter ' + letter : example;
      }
      signedPicture.hidden = !signed;
      if (signed) {
        signedPicture.src = './' + (wordIndex ? source : catalogue['en-US'].pages[page][2]);
        signedPicture.alt = example;
      }
      blendPictures.hidden = !blend || Boolean(source);
      if (!blendPictures.hidden) {
        [blend.consonant, blend.vowel].forEach((letterPart, index) => {
          const cue = tamilBlendCues.get(letterPart);
          const {image, label, word} = blendParts[index];
          image.src = './' + cue.source;
          label.textContent = letterPart;
          word.textContent = cue.word;
        });
      }
      announcement.textContent = counting ? letter + ' ' + detail : movement ? phrase() + ' ' + movement : phrase();
      jump.value = String(page);
      const choices = choicesAt();
      wordChoice.hidden = choices.length < 2;
      if (!wordChoice.hidden) {
        wordChoice.lang = voiceLocale();
        wordChoice.replaceChildren(...choices.map(([label], index) => new Option((index + 1) + '. ' + label, String(index))));
        wordChoice.value = String(wordIndex);
      }
      previous.disabled = page === 0 && wordIndex === 0;
      const last = onLastCard();
      next.textContent = last ? 'Start Again' : 'Next →';
      const nextPage = food ? 'Next food' : counting ? 'Next number' : vocabulary || wordIndex < lastChoice() ? 'Next picture word' : 'Next letter';
      const previousPage = food ? 'Previous food' : counting ? 'Previous number' : vocabulary || wordIndex ? 'Previous picture word' : 'Previous letter';
      previous.setAttribute('aria-label', previousPage);
      const firstPage = food ? 'Start again at the first food' : 'Start again at ' + course().pages[0][0];
      next.setAttribute('aria-label', last ? firstPage : nextPage);
      const upcomingSource = !last && cardAt(...nextCard())[2];
      if (upcomingSource) {
        const upcoming = new Image();
        upcoming.src = './' + upcomingSource;
      }
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }

    function startCourse(index = 0, choice = 0) {
      const signed = Boolean(course().signed);
      const counting = isCounting();
      const numberSigns = Boolean(course().numberSigns);
      const food = Boolean(course().food);
      const topic = Boolean(course().topic);
      const fingerspell = Boolean(course().fingerspell);
      for (const button of bookTabs.children) {
        const entry = booksByAge[openAge][button.dataset.book];
        button.hidden = !entry.courses[locale];
        button.setAttribute('aria-pressed', String(button.dataset.book === bookId));
      }
      reader.toggleAttribute('data-signed', signed);
      reader.toggleAttribute('data-counting', counting);
      reader.toggleAttribute('data-number-signs', numberSigns);
      reader.toggleAttribute('data-food', food);
      reader.toggleAttribute('data-vocabulary', Boolean(course().vocabulary));
      reader.toggleAttribute('data-topic', topic);
      reader.toggleAttribute('data-native-alphabet', Boolean(course().nativeAlphabet));
      reader.toggleAttribute('data-spoken-reader', locale !== 'ase');
      reader.toggleAttribute('data-food-signs', fingerspell);
      const alphabet = bookTabs.querySelector('[data-book="alphabet"]');
      if (alphabet) {
        const {courses, label} = booksByAge[openAge].alphabet;
        const nativeTitle = courses[locale].nativeAlphabet;
        alphabet.lang = nativeTitle ? locale : 'en-US';
        alphabet.textContent = nativeTitle || label;
      }
      setTitle('Read Books - ' + (course().nativeAlphabet || selectedBook().title));
      countingScene.hidden = !counting;
      signPanel.hidden = !numberSigns;
      foodSigns.hidden = !fingerspell;
      if (!numberSigns) signVideo.pause();
      const {consonantGroups, groupSize, sections} = course();
      const letterChoice = sections ? 'Choose a family word' : consonantGroups ? 'Jump to a Tamil combination' : 'Jump to a letter';
      jump.setAttribute('aria-label', food ? 'Choose a food' : counting ? 'Jump to a number' : letterChoice);
      jump.lang = topic ? 'en-US' : voiceLocale();
      const options = course().pages.map(([letter, , , , english], index) => new Option(
        topic ? letter + ' · ' + english : letter, String(index)
      ));
      const optionGroups = sections?.map(({label, words}) => [label, words.length])
        || consonantGroups?.map(label => [label, groupSize]);
      let start = 0;
      jump.replaceChildren(...(optionGroups ? optionGroups.map(([label, count]) => {
        const group = document.createElement('optgroup');
        group.label = label;
        group.append(...options.slice(start, start + count));
        start += count;
        return group;
      }) : options));
      show(index, choice);
      speakPage();
    }

    function turn(index, choice = 0) {
      stopReading();
      show(index, choice);
      speakPage();
    }

    function readPage() {
      const readingTime = speakPage();
      const minimumTime = course().numberSigns ? 4200 : course().fingerspell ? 4000 : 0;
      timer = setTimeout(() => {
        if (!playback) return;
        if (onLastCard()) {
          stopReading();
          return;
        }
        show(...nextCard());
        readPage();
      }, Math.max(minimumTime, readingTime + 850));
    }

    previous.addEventListener('click', () => {
      if (wordIndex) turn(page, wordIndex - 1);
      else turn(page - 1, lastChoice(page - 1));
    });
    next.addEventListener('click', () => turn(...nextCard()));
    jump.addEventListener('change', () => turn(Number(jump.value)));
    wordChoice.addEventListener('change', () => turn(page, Number(wordChoice.value)));
    bookTabs.addEventListener('click', event => {
      const button = event.target.closest('button');
      const nextBook = button?.dataset.book;
      if (!nextBook || !booksByAge[openAge][nextBook]?.courses[locale]) return;
      if (nextBook !== bookId) {
        stopReading();
        bookId = nextBook;
        startCourse();
      }
      if (bookId === 'family') {
        if (playback) stopReading();
        prepareFamilyPicker(button, jump);
      }
    });
    find('read-books-replay-sign').addEventListener('click', playSign);
    language.addEventListener('change', () => {
      if (openAge === 5) return;
      stopReading();
      locale = language.value;
      preferredLocale = locale;
      if (!selectedBook().courses[locale]) bookId = 'alphabet';
      try { localStorage.setItem(preference, locale); }
      catch { /* The selected language still applies in this session. */ }
      if (locale === 'ase') enableSound();
      startCourse(isCounting() || course().food || course().topic ? page : 0);
    });
    repeat.addEventListener('click', () => {
      stopReading();
      enableSound();
      speakPage();
    });
    function togglePlayback(mode) {
      const alreadyPlaying = playback === mode;
      stopReading();
      if (alreadyPlaying) return;
      enableSound();
      playback = mode;
      if (mode === 'demo') {
        show(0);
        demoState(true);
      } else {
        readAloud.setAttribute('aria-pressed', 'true');
        readAloud.textContent = 'Pause Read';
      }
      readPage();
    }

    readAloud.addEventListener('click', () => togglePlayback('read-aloud'));
    window.addEventListener('sana-sound-change', event => {
      if (playback && !event.detail.enabled) stopReading();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !room.hidden && !reader.hidden) {
        stopReading();
        signVideo.pause();
      }
    });

    function bookPages(){
      if(!openAge||room.hidden||reader.hidden)return {pages:[],current:''};
      const pages=Object.entries(booksByAge[openAge]).flatMap(([id,entry])=>{
        const lesson=entry.courses[locale];
        if(!lesson)return [];
        return lesson.pages.flatMap((card,index)=>{
          const examples=entry.wordChoices?wordBank.pictureWords(locale,card):[[card[0]]];
          return examples.map(([label],choice)=>({
            key:id+'/'+index+'/'+choice,
            label:entry.label+' · '+label,
            open(){
              if(id===bookId){
                if(index!==page||choice!==wordIndex)turn(index,choice);
                return;
              }
              stopReading();
              bookId=id;
              startCourse(index,choice);
            }
          }));
        });
      });
      return {pages,current:bookId+'/'+page+'/'+wordIndex};
    }

    return {
      bookPages,
      toggleDemo() {
        if (!room.hidden && !reader.hidden) togglePlayback('demo');
      },
      stopDemo() {
        if (playback !== 'demo') return false;
        stopReading();
        return true;
      },
      open(age) {
        stopReading();
        room.hidden = false;
        const books = booksByAge[age];
        const available = Boolean(books);
        room.classList.toggle('read-books-active', available);
        reader.hidden = !available;
        preview.hidden = available;
        if (available) {
          if (openAge !== age) {
            openAge = age;
            locale = age === 5 ? 'ta-IN' : preferredLocale;
            language.value = locale;
            language.hidden = age === 5;
            bookId = Object.keys(books)[0];
            bookTabs.replaceChildren(...Object.entries(books).map(([id, entry]) => {
              const button = document.createElement('button');
              button.type = 'button';
              button.dataset.book = id;
              button.textContent = entry.label;
              if (entry.lang) button.lang = entry.lang;
              if (id === 'family') button.setAttribute('popovertarget', 'tamil-family-picker');
              button.setAttribute('aria-controls', 'read-books-layout');
              return button;
            }));
          }
          startCourse();
        } else {
          signVideo.pause();
          openAge = undefined;
          setTitle('Read Books');
          find('read-books-age').textContent = 'Age ' + age;
        }
        return available;
      },
      leave() {
        if (room.hidden) return;
        stopReading();
        signVideo.pause();
        openAge = undefined;
        room.hidden = true;
      }
    };
  }

  window.SaNaReadBooks = {mount};
})();
