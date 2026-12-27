(() => {
  'use strict';

  const catalogue = window.SaNaReadBooksCatalogue;
  const preference = 'sanaReadBooksLanguageV1';

  function mount(room, {speak, stopSpeaking, demoState, enableSound}) {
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

    const course = () => catalogue[locale];
    const currentPage = () => course().pages[page];

    function phrase() {
      const [letter, example, , bridge = course().bridge] = currentPage();
      if (course().signed) return 'Fingerspell ' + letter + '.' + (example ? ' ' + example : '');
      return [letter, ...bridge, example].join(' ') + '.';
    }

    function speakPage() {
      const {pack} = course();
      if (!pack) return 2400;
      const text = phrase();
      speak(text, locale, pack);
      return window.SaNaVoice.duration(text, locale);
    }

    function stopReading() {
      clearTimeout(timer);
      if (playback === 'demo') demoState(false);
      playback = '';
      readAloud.setAttribute('aria-pressed', 'false');
      readAloud.textContent = 'Read Continue';
      stopSpeaking();
    }

    function show(index) {
      page = index;
      const [letter, example, source, bridge = course().bridge] = currentPage();
      const signed = Boolean(course().signed);
      caption.lang = announcement.lang = signed ? 'en-US' : locale;
      heading.textContent = letter;
      firstLink.hidden = secondLink.hidden = signed;
      word.hidden = !example;
      if (signed) {
        word.textContent = example;
      } else {
        firstLink.textContent = bridge[0].toLocaleUpperCase(locale);
        secondLink.textContent = bridge[1].toLocaleUpperCase(locale);
        caption.style.setProperty('--reader-word-length', String(Math.max(example.length, 9)));
        word.textContent = letter === 'ß' ? example : example.toLocaleUpperCase(locale);
      }
      picture.src = './' + source;
      reader.style.setProperty('--reader-art', signed ? 'none' : 'url("./' + source + '")');
      announcement.textContent = phrase();
      jump.value = String(page);
      previous.disabled = page === 0;
      const last = page === course().pages.length - 1;
      next.textContent = last ? 'Start Again' : 'Next →';
      next.setAttribute('aria-label', last ? 'Start again at A' : 'Next letter');
      if (!last) {
        const upcoming = new Image();
        upcoming.src = './' + course().pages[page + 1][2];
      }
    }

    function startCourse() {
      const signed = Boolean(course().signed);
      reader.toggleAttribute('data-signed', signed);
      repeat.hidden = signed;
      jump.lang = signed ? 'en-US' : locale;
      jump.replaceChildren(...course().pages.map(([letter], index) => new Option(letter, String(index))));
      show(0);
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
      }, readingTime + 850);
    }

    previous.addEventListener('click', () => turn(page - 1));
    next.addEventListener('click', () => turn((page + 1) % course().pages.length));
    jump.addEventListener('change', () => turn(Number(jump.value)));
    language.addEventListener('change', () => {
      stopReading();
      locale = language.value;
      try { localStorage.setItem(preference, locale); }
      catch { /* The selected language still applies in this session. */ }
      startCourse();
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
      if (!course().signed) enableSound();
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
      if (playback && !course().signed && !event.detail.enabled) stopReading();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !room.hidden && !reader.hidden) stopReading();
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
          find('read-books-age').textContent = 'Age ' + age;
        }
      },
      leave() {
        if (room.hidden) return;
        stopReading();
        room.hidden = true;
      }
    };
  }

  window.SaNaReadBooks = {mount};
})();
