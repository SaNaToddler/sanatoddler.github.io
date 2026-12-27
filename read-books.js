(() => {
  'use strict';

  const catalogue = window.SaNaReadBooksCatalogue;
  const numbers = window.SaNaReadBooksNumbers;
  const preference = 'sanaReadBooksLanguageV1';
  const bookTitles = {alphabet: 'Read Books - A To Z', numbers: 'Read Books - 1 To 26'};

  function mount(room, {speak, stopSpeaking, demoState, enableSound, setTitle}) {
    const find = id => room.querySelector('#' + id);
    const preview = find('read-books-preview');
    const reader = find('read-books-reader');
    const picture = find('read-books-picture');
    const caption = find('read-books-caption');
    const heading = find('read-books-heading');
    const firstLink = find('read-books-first-link');
    const secondLink = find('read-books-second-link');
    const word = find('read-books-word');
    const announcement = find('read-books-announcement');
    const previous = find('read-books-previous');
    const next = find('read-books-next');
    const jump = find('read-books-letter');
    const language = find('read-books-language');
    const book = find('read-books-book');
    const countingScene = find('read-books-counting');
    const counters = find('read-books-counters');
    const signPanel = find('read-books-number-sign');
    const signVideo = find('read-books-sign-video');
    const signSource = find('read-books-sign-source');
    const repeat = find('read-books-repeat');
    const readAloud = find('read-books-aloud');
    let locale = 'en-US';
    let page = 0;
    let playback = '';
    let timer;

    try {
      const saved = localStorage.getItem(preference);
      if (Object.hasOwn(catalogue, saved)) locale = saved;
    } catch { /* Reading is available without saved settings. */ }
    language.value = locale;

    const isCounting = () => book.value === 'numbers';
    const course = () => (isCounting() ? numbers : catalogue)[locale];
    const currentPage = () => course().pages[page];
    const voiceLocale = () => course().voiceLocale || locale;

    function phrase() {
      const [letter, example, , bridge = course().bridge, countPhrase] = currentPage();
      if (isCounting()) return example + ', ' + countPhrase + '.';
      if (course().signed) return letter + '. ' + example + '.';
      return [letter, ...bridge, example].join(' ') + '.';
    }

    function speakPage() {
      const text = phrase();
      const narrationLanguage = voiceLocale();
      speak(text, narrationLanguage, course().pack);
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
      counters.dataset.quantity = number;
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
        art.append(picture, badge);
        tile.append(art);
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

    function show(index) {
      page = index;
      const [letter, example, source, detail = course().bridge] = currentPage();
      const signed = Boolean(course().signed);
      const counting = isCounting();
      const movement = course().movement?.[letter];
      caption.lang = announcement.lang = voiceLocale();
      heading.textContent = letter;
      firstLink.hidden = signed;
      secondLink.hidden = signed || counting;
      word.hidden = signed && !movement;
      if (counting) {
        firstLink.textContent = example.toLocaleUpperCase(voiceLocale());
        word.textContent = detail;
        showCount(letter, source, detail);
      } else if (signed) {
        word.textContent = movement || '';
      } else {
        firstLink.textContent = detail[0].toLocaleUpperCase(locale);
        secondLink.textContent = detail[1].toLocaleUpperCase(locale);
        caption.style.setProperty('--reader-word-length', String(Math.max(example.length, 9)));
        word.textContent = letter === 'ß' ? example : example.toLocaleUpperCase(locale);
      }
      if (!counting) picture.src = './' + source;
      announcement.textContent = counting ? letter + ' ' + detail : movement ? phrase() + ' ' + movement : phrase();
      jump.value = String(page);
      previous.disabled = page === 0;
      const last = page === course().pages.length - 1;
      next.textContent = last ? 'Start Again' : 'Next →';
      next.setAttribute('aria-label', last ? (counting ? 'Start again at 1' : 'Start again at A') : (counting ? 'Next number' : 'Next letter'));
      if (!last) {
        const upcoming = new Image();
        upcoming.src = './' + course().pages[page + 1][2];
      }
    }

    function startCourse(index = 0) {
      const signed = Boolean(course().signed);
      const counting = isCounting();
      const numberSigns = Boolean(course().numberSigns);
      reader.toggleAttribute('data-signed', signed);
      reader.toggleAttribute('data-counting', counting);
      reader.toggleAttribute('data-number-signs', numberSigns);
      setTitle(bookTitles[book.value]);
      picture.hidden = counting;
      countingScene.hidden = !counting;
      signPanel.hidden = !numberSigns;
      if (!numberSigns) signVideo.pause();
      jump.setAttribute('aria-label', counting ? 'Jump to a number' : 'Jump to a letter');
      previous.setAttribute('aria-label', counting ? 'Previous number' : 'Previous letter');
      jump.lang = voiceLocale();
      jump.replaceChildren(...course().pages.map(([letter], index) => new Option(letter, String(index))));
      show(index);
      speakPage();
    }

    function turn(index) {
      stopReading();
      show(index);
      speakPage();
    }

    function readPage() {
      const readingTime = speakPage();
      timer = setTimeout(() => {
        if (!playback) return;
        if (page === course().pages.length - 1) {
          stopReading();
          return;
        }
        show(page + 1);
        readPage();
      }, course().numberSigns ? Math.max(4200, readingTime + 850) : readingTime + 850);
    }

    previous.addEventListener('click', () => turn(page - 1));
    next.addEventListener('click', () => turn((page + 1) % course().pages.length));
    jump.addEventListener('change', () => turn(Number(jump.value)));
    book.addEventListener('change', () => {
      stopReading();
      startCourse();
    });
    find('read-books-replay-sign').addEventListener('click', playSign);
    language.addEventListener('change', () => {
      stopReading();
      locale = language.value;
      try { localStorage.setItem(preference, locale); }
      catch { /* The selected language still applies in this session. */ }
      if (locale === 'ase') enableSound();
      startCourse(isCounting() ? page : 0);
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

    return {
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
        const available = age === 2;
        room.classList.toggle('read-books-active', available);
        reader.hidden = !available;
        preview.hidden = available;
        if (available) {
          startCourse();
        } else {
          signVideo.pause();
          book.value = 'alphabet';
          setTitle('Read Books');
          find('read-books-age').textContent = 'Age ' + age;
        }
      },
      leave() {
        if (room.hidden) return;
        stopReading();
        signVideo.pause();
        book.value = 'alphabet';
        room.hidden = true;
      }
    };
  }

  window.SaNaReadBooks = {mount};
})();
