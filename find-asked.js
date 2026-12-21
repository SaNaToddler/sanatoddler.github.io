(() => {
  'use strict';

  // Hit regions use the coordinates of the original 1792 × 1344 town artwork.
  const objects = [
    {id:'sun', name:'the sun', region:[25,12,235,230]},
    {id:'bird', name:'the blue bird', region:[690,52,113,90]},
    {id:'blue-house', name:'the blue house', region:[191,304,235,202]},
    {id:'pink-house', name:'the pink house', region:[447,313,175,184]},
    {id:'yellow-house', name:'the yellow house', region:[0,416,319,324]},
    {id:'school', name:'the school', region:[735,293,386,351]},
    {id:'hospital', name:'the hospital', region:[1303,385,410,237]},
    {id:'bus', name:'the yellow school bus', region:[498,566,190,148]},
    {id:'ambulance', name:'the ambulance', region:[1231,565,194,137]},
    {id:'green-car', name:'the green car', region:[624,716,119,92]},
    {id:'taxi', name:'the yellow taxi', region:[407,793,208,134]},
    {id:'blue-car', name:'the blue car', region:[30,897,288,187]},
    {id:'bridge', name:'the wooden bridge', region:[280,928,499,220]},
    {id:'swings', name:'the swings', region:[900,710,169,129]},
    {id:'slide', name:'the playground slide', region:[1025,676,180,186]},
    {id:'bench', name:'the bench', region:[816,849,140,104]},
    {id:'gazebo', name:'the garden gazebo', region:[1161,774,208,225]},
    {id:'picnic-basket', name:'the picnic basket', region:[1031,942,77,72]},
    {id:'umbrella', name:'the blue beach umbrella', region:[1235,999,248,112]},
    {id:'palm', name:'the palm tree', region:[1480,914,163,252]},
    {id:'bucket', name:'the red bucket', region:[1428,1167,106,109]},
    {id:'starfish', name:'the starfish', region:[1550,1251,106,76]},
    {id:'sailboat', name:'the big sailboat', region:[1605,742,162,185]},
    {id:'swan', name:'the white swan', region:[723,1165,147,113]},
    {id:'ducklings', name:'the yellow ducklings', region:[490,1167,145,83]},
    {id:'water-lilies', name:'the pink water lilies', region:[964,1150,185,157]}
  ];
  const svgNS = 'http://www.w3.org/2000/svg';
  const artwork = './game-book-art/v556/find-asked-town.webp';

  function mount({room, hint, speak, stopSpeaking, demoState, feedback, isBlocked}) {
    const map = room.querySelector('#find-asked-map');
    const stage = room.querySelector('#find-asked-stage');
    const toolbar = room.querySelector('#find-asked-toolbar');
    const tab = room.querySelector('#find-asked-town-tab');
    const repeat = room.querySelector('#find-asked-repeat');
    const counter = room.querySelector('#find-asked-counter');
    const localQuestion = room.querySelector('#find-asked-question');
    const targets = room.querySelector('#find-asked-targets');
    const nodes = new Map();

    for (const object of objects) {
      const node = document.createElementNS(svgNS, 'rect');
      const [x, y, width, height] = object.region;
      for (const [key, value] of Object.entries({x,y,width,height,rx:14})) node.setAttribute(key, value);
      node.setAttribute('class','find-asked-target');
      node.setAttribute('data-find-object',object.id);
      node.setAttribute('role','button');
      node.setAttribute('aria-label',object.name);
      node.setAttribute('tabindex','0');
      targets.append(node);
      nodes.set(object.id,node);
    }

    let active = false, age = 0, queue = [], current = null, found = 0;
    let advancing = false, advanceTimer = null, demoTimer = null, demoActive = false;
    let wrongTimer = null, lastWrong = 0;
    const playable = () => active && age === 3;
    const question = () => current ? 'Where is ' + current.name + '?' : '';
    const say = (message, aloud) => {
      localQuestion.textContent = message;
      hint(message);
      if (aloud && !isBlocked() && !document.hidden) return speak(message);
      return 0;
    };
    function shuffledQuestions() {
      const result = objects.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }
    function clearHighlights() {
      clearTimeout(wrongTimer);
      for (const node of nodes.values()) node.classList.remove('correct','incorrect','demo-target');
    }
    function updateCounter() {
      counter.textContent = found + ' / ' + objects.length + ' found';
    }
    function nextQuestion(aloud = true) {
      clearTimeout(advanceTimer);
      advancing = false;
      clearHighlights();
      if (!queue.length) {
        const previous = current;
        queue = shuffledQuestions();
        if (queue[0] === previous) queue.push(queue.shift());
        found = 0;
      }
      current = queue.shift();
      updateCounter();
      lastWrong = 0;
      say(question(), aloud);
    }
    function stopDemo() {
      if (!demoActive) return false;
      clearTimeout(demoTimer);
      demoActive = false;
      nodes.get(current?.id)?.classList.remove('demo-target');
      demoState(false);
      stopSpeaking();
      if (playable() && !advancing) say(question(), false);
      return true;
    }
    function newRound() {
      if (!active) return;
      stopDemo();
      stopSpeaking();
      clearTimeout(advanceTimer);
      clearHighlights();
      advancing = false;
      queue = [];
      current = null;
      found = 0;
      if (playable()) nextQuestion();
      else say('', false);
    }
    function start(selectedAge) {
      const nextAge = Number(selectedAge);
      if (active && age === nextAge && !room.hidden) {
        newRound();
        return;
      }
      active = true;
      age = nextAge;
      room.hidden = false;
      const available = playable();
      map.toggleAttribute('hidden', !available);
      repeat.hidden = !available;
      counter.hidden = !available;
      tab.disabled = !available;
      tab.setAttribute('aria-selected', String(available));
      stage.classList.toggle('has-town', available);
      toolbar.classList.toggle('has-town', available);
      if (available) {
        map.querySelector('image').setAttribute('href', artwork);
      }
      newRound();
    }
    function leave() {
      stopDemo();
      clearTimeout(advanceTimer);
      clearHighlights();
      active = false;
      advancing = false;
      room.hidden = true;
    }
    function pause() {
      stopDemo();
      if (playable() && advancing) nextQuestion(false);
    }
    function select(id) {
      if (!playable() || isBlocked() || advancing || !current) return;
      stopDemo();
      if (id === current.id) {
        advancing = true;
        clearHighlights();
        nodes.get(id).classList.add('correct');
        found++;
        updateCounter();
        feedback('success');
        stopSpeaking();
        const duration = say('Well done! You found ' + current.name + '!', true);
        advanceTimer = setTimeout(() => {
          if (playable()) nextQuestion(!isBlocked());
        }, Math.max(1700, Number(duration) || 0));
      } else {
        if (id) {
          clearHighlights();
          nodes.get(id)?.classList.add('incorrect');
          wrongTimer = setTimeout(clearHighlights, 600);
        }
        const now = performance.now();
        const aloud = now - lastWrong > 1200 || !lastWrong;
        if (aloud) {
          lastWrong = now;
          feedback('retry');
        }
        say('Try again. ' + question(), aloud);
      }
    }
    function playDemo() {
      if (stopDemo() || !playable() || advancing || isBlocked()) return;
      demoActive = true;
      demoState(true);
      clearHighlights();
      nodes.get(current.id).classList.add('demo-target');
      stopSpeaking();
      const duration = say('Here is ' + current.name + '. Your turn!', true);
      demoTimer = setTimeout(stopDemo, Math.max(2300, Number(duration) || 0));
    }
    function tappedObject(event) {
      const direct = event.target.closest('[data-find-object]');
      if (direct) return direct.dataset.findObject;
      // A little extra touch tolerance helps on compact screens.
      if (event.pointerType !== 'touch') return undefined;
      let nearest, distance = 10;
      for (const [id, node] of nodes) {
        const rect = node.getBoundingClientRect();
        const dx = Math.max(rect.left - event.clientX, event.clientX - rect.right, 0);
        const dy = Math.max(rect.top - event.clientY, event.clientY - rect.bottom, 0);
        const gap = Math.hypot(dx, dy);
        if (gap < distance) {
          nearest = id;
          distance = gap;
        }
      }
      return nearest;
    }
    map.addEventListener('click', event => select(tappedObject(event)));
    map.addEventListener('keydown', event => {
      const target = event.target.closest('[data-find-object]');
      if (!target || !['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      select(target.dataset.findObject);
    });
    repeat.addEventListener('click', () => {
      if (!playable() || isBlocked() || advancing) return;
      stopDemo();
      stopSpeaking();
      say(question(), true);
    });
    tab.addEventListener('click', () => {
      if (!playable() || isBlocked() || advancing) return;
      say(question(), false);
    });
    return {start, leave, newRound, pause, playDemo, stopDemo};
  }
  window.SaNaFindAsked = {mount};
})();
