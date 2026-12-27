(() => {
  'use strict';

  const words = [
    'Apple', 'Bee', 'Car', 'Duck', 'Elephant', 'Fish', 'Grapes', 'House', 'Ice Cream',
    'Jellyfish', 'Koala', 'Ladybug', 'Milk', 'Nest', 'Octopus', 'Pizza', 'Queen',
    'Rabbit', 'Sun', 'Tree', 'Umbrella', 'Volcano', 'Watermelon', 'Xylophone', 'Yarn', 'Zebra'
  ];
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const picturePath = index => './read-books-art/v612/' + letters[index].toLowerCase() + '.webp';

  function mount(room, {speak, stopSpeaking, enableSound}) {
    const find = id => room.querySelector('#' + id);
    const preview = find('read-books-preview');
    const reader = find('read-books-reader');
    const picture = find('read-books-picture');
    const heading = find('read-books-heading');
    const word = find('read-books-word');
    const previous = find('read-books-previous');
    const next = find('read-books-next');
    const jump = find('read-books-letter');
    const repeat = find('read-books-repeat');
    const readAloud = find('read-books-aloud');
    let page = 0;
    let playing = false;
    let timer;

    for (const [index, letter] of Array.from(letters).entries()) {
      jump.add(new Option(letter, String(index)));
    }

    const phrase = () => letters[page] + ' is for ' + words[page] + '.';

    function stopReading() {
      clearTimeout(timer);
      playing = false;
      readAloud.setAttribute('aria-pressed', 'false');
      readAloud.textContent = 'Read Aloud';
      stopSpeaking();
    }

    function show(index) {
      page = index;
      heading.textContent = letters[page] + ' ' + letters[page].toLowerCase();
      word.textContent = words[page];
      picture.src = picturePath(page);
      reader.style.setProperty('--reader-art', 'url("' + picturePath(page) + '")');
      find('read-books-announcement').textContent = phrase();
      jump.value = String(page);
      previous.disabled = page === 0;
      next.textContent = page === words.length - 1 ? 'Start Again' : 'Next →';
      next.setAttribute('aria-label', page === words.length - 1 ? 'Start again at A' : 'Next letter');
      if (page < words.length - 1) {
        const upcoming = new Image();
        upcoming.src = picturePath(page + 1);
      }
    }

    function turn(index) {
      stopReading();
      show(index);
      speak(phrase());
    }

    function readPage() {
      const caption = phrase();
      speak(caption);
      timer = setTimeout(() => {
        if (!playing) return;
        if (page === words.length - 1) {
          stopReading();
          return;
        }
        show(page + 1);
        readPage();
      }, window.SaNaVoice.duration(caption) + 850);
    }

    previous.addEventListener('click', () => turn(page - 1));
    next.addEventListener('click', () => turn((page + 1) % words.length));
    jump.addEventListener('change', () => turn(Number(jump.value)));
    repeat.addEventListener('click', () => {
      stopReading();
      enableSound();
      speak(phrase());
    });
    readAloud.addEventListener('click', () => {
      if (playing) {
        stopReading();
        return;
      }
      enableSound();
      playing = true;
      readAloud.setAttribute('aria-pressed', 'true');
      readAloud.textContent = 'Pause Reading';
      readPage();
    });
    window.addEventListener('sana-sound-change', event => {
      if (playing && !event.detail.enabled) stopReading();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !room.hidden && !reader.hidden) stopReading();
    });

    return {
      open(age) {
        stopReading();
        room.hidden = false;
        const available = age === 2;
        room.classList.toggle('read-books-active', available);
        reader.hidden = !available;
        preview.hidden = available;
        if (available) {
          show(0);
          speak(phrase());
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
