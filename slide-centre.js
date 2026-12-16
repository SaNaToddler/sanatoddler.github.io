(() => {
  'use strict';

  function mount({room, demoButton, hint, demoState, feedback}) {
    const names = ['Pawn', 'Guard', 'Knight', 'Bishop', 'Rook', 'Queen', 'King', 'Soldier'];
    const king = 6;
    const soldier = 7;
    const stores = [...room.querySelectorAll('.store')];
    const trays = stores.map(store => store.querySelector('.tray'));
    const board = room.querySelector('.board');
    const demoMenu = room.querySelector('.centre-demo-menu');
    const ghost = document.createElement('span');
    ghost.className = 'centre-pawn centre-drag-ghost';
    ghost.hidden = true;
    ghost.setAttribute('aria-hidden', 'true');
    document.body.append(ghost);
    const swapButton = room.querySelector('.centre-swap');
    const offerButton = room.querySelector('.centre-offer-draw');
    const drawReply = room.querySelector('.centre-draw-reply');
    const acceptButton = room.querySelector('.centre-accept-draw');
    const declineButton = room.querySelector('.centre-decline-draw');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const games = new Map();
    let cells = [];
    let slots = [];
    let age;
    let size;
    let game;
    let drag = null;
    let demo = null;

    function newGame(starter = 0, swapped = false) {
      return {
        starter, turn: starter, swapped, swapNext: false, setup: [false, false],
        pending: null, pieces: [], captured: [[], []], selected: null, drawOffer: null,
        outcome: null
      };
    }

    const playing = () => game.setup.every(Boolean);
    const at = square => game.pieces.find(piece => piece.square === square);
    const rowOf = square => Math.floor(square / size);
    const colOf = square => square % size;
    const mid = () => Math.floor(size / 2);
    const squareAt = (row, column) => row * size + column;
    const backColumn = team => team === 0 ? 0 : size - 1;
    const direction = team => team === 0 ? 1 : -1;
    const soldierColumn = team => backColumn(team) + direction(team);
    const backPieces = () => age === 4 ? [king, 0, 2, 3, 4] : [king, 0, 1, 2, 3, 4, 5];
    function usedSlots(team) {
      const deployed = game.pieces.filter(piece => piece.team === team);
      return new Set([...deployed, ...game.captured[1 - team]].map(piece => piece.slot));
    }
    const colour = team => (game.swapped ? 1 - team : team);

    function paintPawn(element, team, art) {
      const tile = colour(team) * 8 + (art === soldier ? 0 : art);
      element.style.backgroundPosition =
        (tile % 4 * 100 / 3) + '% ' + (Math.floor(tile / 4) * 100 / 3) + '%';
    }

    function pawnIcon(piece) {
      const icon = document.createElement('span');
      icon.className = 'centre-pawn';
      icon.setAttribute('aria-hidden', 'true');
      paintPawn(icon, piece.team, piece.art);
      return icon;
    }

    function canReady(team) {
      return game.pieces.some(piece => piece.team === team && piece.art === king)
        && game.pieces.some(piece => piece.team === team && piece.art !== king);
    }

    function canPlace(square) {
      if (!game.pending || at(square)) return false;
      const {team, art} = game.pending;
      return colOf(square) === (art === soldier ? soldierColumn(team) : backColumn(team));
    }

    function setupClick(square) {
      const piece = at(square);
      if (piece && !game.setup[piece.team]) {
        game.pieces.splice(game.pieces.indexOf(piece), 1);
        game.pending = {team: piece.team, art: piece.art, slot: piece.slot};
      } else if (canPlace(square)) {
        const {team, art} = game.pending;
        game.pieces.push({...game.pending, square});
        game.pending = null;
        if (art === soldier) {
          const used = usedSlots(team);
          const next = slots.findIndex((choice, slot) => choice === soldier && !used.has(slot));
          if (next !== -1) game.pending = {team, art, slot: next};
        }
        feedback('place');
      }
      refresh();
    }

    function legal(piece, square) {
      if (!piece || !cells[square] || !playing() || game.outcome
        || game.drawOffer !== null || piece.team !== game.turn) return false;
      const steps = Math.abs(rowOf(piece.square) - rowOf(square))
        + Math.abs(colOf(piece.square) - colOf(square));
      return steps === 1 && at(square)?.team !== piece.team;
    }

    function move(piece, square) {
      if (!legal(piece, square)) return false;
      const captured = at(square);
      if (captured) {
        game.pieces.splice(game.pieces.indexOf(captured), 1);
        game.captured[piece.team].push(captured);
      }
      piece.square = square;
      game.selected = null;
      if (captured?.art === king) game.outcome = {winner: piece.team};
      else game.turn = 1 - piece.team;
      feedback(captured?.art === king ? 'win' : captured ? 'capture' : 'slide');
      refresh();
      return true;
    }

    function instruction() {
      if (game.outcome) {
        return game.outcome.winner === null ? 'Draw agreed. No player wins.'
          : 'Player ' + (game.outcome.winner + 1) + ' captured the king and wins!';
      }
      if (game.drawOffer !== null) {
        return 'Player ' + (2 - game.drawOffer) + ', accept the draw or keep playing.';
      }
      if (playing()) {
        return 'Player ' + (game.turn + 1) + '’s turn. Slide one square. Catch the other King to win.';
      }
      if (game.pending) {
        const {team, art} = game.pending;
        const rank = art === soldier ? 'soldier line' : 'back line';
        return 'Player ' + (team + 1) + ', tap a lit square in your ' + rank + ' for your ' + names[art] + '.';
      }
      if (game.setup.includes(true)) {
        return 'Player ' + (game.setup.indexOf(false) + 1) + ', finish placing your pieces, then tap Ready.';
      }
      return 'Place your King and at least one other piece, then tap Ready. Soldiers go in the second line.';
    }

    function refresh() {
      const active = playing();
      hint((demo ? 'Demo · ' : '') + instruction());
      demoState(demo ? (game.outcome ? 'result' : 'playing') : demoMenu.hidden ? '' : 'menu');
      swapButton.disabled = Boolean(demo);
      swapButton.setAttribute('aria-pressed', String(game.swapNext));
      swapButton.textContent = game.swapNext ? 'Next round · Colours will swap' : 'Swap colours next round';
      offerButton.disabled = !active || Boolean(game.outcome) || Boolean(demo);
      offerButton.hidden = !active || Boolean(demo) || game.drawOffer !== null;
      drawReply.hidden = game.drawOffer === null || Boolean(demo);

      for (const [team, store] of stores.entries()) {
        const coral = colour(team) === 1;
        store.classList.toggle('coral', coral);
        store.classList.toggle('is-turn', active && !game.outcome && game.turn === team);
        const label = store.querySelector('.team-colour');
        const dot = document.createElement('span');
        dot.className = coral ? 'dot coral' : 'dot';
        dot.setAttribute('aria-hidden', 'true');
        label.replaceChildren(dot, coral ? 'Coral' : 'Blue');
        const inventory = store.querySelector('.centre-inventory');
        inventory.hidden = active;
        const used = usedSlots(team);
        inventory.textContent = (slots.length - used.size) + ' in store';
        const readyButton = store.querySelector('.ready');
        readyButton.hidden = active || Boolean(demo);
        readyButton.disabled = !canReady(team);
        readyButton.textContent = game.setup[team] ? 'Keep arranging' : 'Ready';
        const captures = game.captured[team];
        store.querySelector('.store-count').textContent = captures.length;
        store.querySelector('.captured').replaceChildren(...captures.map(piece => {
          const icon = pawnIcon(piece);
          icon.removeAttribute('aria-hidden');
          icon.setAttribute('role', 'img');
          icon.setAttribute('aria-label', 'Captured ' + names[piece.art]);
          return icon;
        }));
        for (const button of store.querySelectorAll('.pawn-choice')) {
          const art = Number(button.dataset.pawn);
          const slot = Number(button.dataset.slot);
          const placed = used.has(slot);
          paintPawn(button.firstChild, team, art);
          button.classList.toggle('placed', placed);
          button.setAttribute('aria-pressed', String(game.pending?.team === team && game.pending.slot === slot));
          button.disabled = active || Boolean(demo) || game.setup[team] || placed;
        }
      }

      for (const [square, cell] of cells.entries()) {
        const piece = at(square);
        const movable = Boolean(piece && active && !game.outcome && game.drawOffer === null && piece.team === game.turn);
        const target = active ? legal(game.selected, square) : Boolean(canPlace(square));
        cell.classList.toggle('can-slide', movable);
        cell.classList.toggle('target', target);
        cell.classList.toggle('selected', Boolean(piece && game.selected === piece));
        cell.disabled = Boolean(demo) || !(movable || target || (!active && piece && !game.setup[piece.team]));
        cell.setAttribute('aria-label', 'Row ' + (rowOf(square) + 1) + ', square ' + (colOf(square) + 1)
          + (piece ? ', Player ' + (piece.team + 1) + ' ' + names[piece.art] : ''));
        if (piece) {
          cell.dataset.colour = colour(piece.team) ? 'coral' : 'blue';
          if (!cell.firstChild) cell.append(pawnIcon(piece));
          else paintPawn(cell.firstChild, piece.team, piece.art);
        } else {
          cell.removeAttribute('data-colour');
          cell.replaceChildren();
        }
      }
    }

    function open(value) {
      stopDemo();
      clearDrag();
      room.hidden = false;
      if (age === value) {
        refresh();
        return;
      }
      age = value;
      size = age === 4 ? 5 : 7;
      if (!games.has(age)) games.set(age, newGame());
      game = games.get(age);
      board.style.setProperty('--size', size);
      board.setAttribute('aria-label', size + ' by ' + size + ' shared game board');
      cells = Array.from({length: size * size}, (_, square) => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'centre-cell';
        cell.classList.toggle('dark', (rowOf(square) + colOf(square)) % 2 === 0);
        cell.classList.toggle('neutral', colOf(square) === mid());
        cell.dataset.square = square;
        return cell;
      });
      board.replaceChildren(...cells);
      const back = backPieces();
      slots = [...back, ...Array(size).fill(soldier)];
      for (const [team, tray] of trays.entries()) {
        tray.replaceChildren(...slots.map((art, slot) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'pawn-choice';
          button.dataset.pawn = art;
          button.dataset.slot = slot;
          const label = art === soldier ? 'Soldier ' + (slot - back.length + 1) : names[art];
          button.title = label;
          button.setAttribute('aria-label', 'Player ' + (team + 1) + ' ' + label);
          button.append(pawnIcon({team, art}));
          return button;
        }));
      }
      refresh();
    }

    swapButton.addEventListener('click', () => {
      game.swapNext = !game.swapNext;
      refresh();
    });
    function newRound() {
      stopDemo();
      clearDrag();
      game = newGame(1 - game.starter, game.swapNext ? !game.swapped : game.swapped);
      games.set(age, game);
      refresh();
    }
    offerButton.addEventListener('click', () => {
      game.selected = null;
      game.drawOffer = game.turn;
      refresh();
      acceptButton.focus();
    });
    acceptButton.addEventListener('click', () => {
      game.drawOffer = null;
      game.outcome = {winner: null};
      refresh();
      offerButton.focus({preventScroll:true});
    });
    declineButton.addEventListener('click', () => {
      game.drawOffer = null;
      refresh();
      offerButton.focus({preventScroll:true});
    });

    for (const [team, store] of stores.entries()) {
      store.querySelector('.ready').addEventListener('click', () => {
        game.setup[team] = !game.setup[team];
        if (game.pending?.team === team) game.pending = null;
        refresh();
      });
      store.addEventListener('click', event => {
        const button = event.target.closest('.pawn-choice');
        if (!button || button.disabled) return;
        const art = Number(button.dataset.pawn);
        const slot = Number(button.dataset.slot);
        const picked = game.pending?.team === team && game.pending.slot === slot;
        game.pending = picked && art !== soldier ? null : {team, art, slot};
        refresh();
      });
    }

    function positionGhost(piece, origin) {
      ghost.style.width = Math.round(Math.min(origin.clientWidth, origin.clientHeight) * .9) + 'px';
      paintPawn(ghost, piece.team, piece.art);
    }

    function clearDrag() {
      if (!drag) return;
      const {pointer, origin} = drag;
      drag = null;
      ghost.hidden = true;
      origin.classList.remove('moving');
      board.querySelector('.hovered')?.classList.remove('hovered');
      if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
    }

    board.addEventListener('click', event => {
      const cell = event.target.closest('.centre-cell');
      if (!cell || cell.disabled || demo) return;
      const square = Number(cell.dataset.square);
      if (!playing()) setupClick(square);
      else if (!move(game.selected, square) && cell.classList.contains('can-slide')) {
        game.selected = at(square);
        refresh();
      }
    });

    board.addEventListener('pointerdown', event => {
      const origin = event.target.closest('.can-slide');
      if (!origin || drag || demo || event.button !== 0 || !event.isPrimary) return;
      const piece = at(Number(origin.dataset.square));
      game.selected = piece;
      refresh();
      drag = {origin, piece, pointer: event.pointerId, x: event.clientX, y: event.clientY, moving: false};
      positionGhost(piece, origin);
      board.setPointerCapture(event.pointerId);
    });
    board.addEventListener('pointermove', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      if (!drag.moving && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 5) return;
      drag.moving = true;
      drag.origin.classList.add('moving');
      ghost.hidden = false;
      ghost.style.left = event.clientX + 'px';
      ghost.style.top = event.clientY + 'px';
      board.querySelector('.hovered')?.classList.remove('hovered');
      document.elementFromPoint(event.clientX, event.clientY)?.closest('.centre-cell.target')?.classList.add('hovered');
    });
    board.addEventListener('pointerup', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const {piece, moving} = drag;
      const target = moving && document.elementFromPoint(event.clientX, event.clientY)?.closest('.centre-cell');
      clearDrag();
      if (target) move(piece, Number(target.dataset.square));
    });
    for (const name of ['pointercancel', 'lostpointercapture']) {
      board.addEventListener(name, event => {
        if (drag?.pointer === event.pointerId) clearDrag();
      });
    }

    function cancelDemo() {
      if (!demo) return;
      const session = demo;
      demo = null;
      session.animation?.cancel();
      session.origin?.classList.remove('moving');
      ghost.hidden = true;
      game = games.get(age);
    }

    async function demoSlide(session, piece, square) {
      if (!legal(piece, square)) return false;
      game.selected = piece;
      refresh();
      const origin = cells[piece.square];
      const target = cells[square];
      const centre = cell => {
        const box = cell.getBoundingClientRect();
        return {left: box.x + box.width / 2 + 'px', top: box.y + box.height / 2 + 'px'};
      };
      positionGhost(piece, origin);
      origin.classList.add('moving');
      session.origin = origin;
      ghost.hidden = false;
      session.animation = ghost.animate([centre(origin), centre(target)], {
        duration: reducedMotion.matches ? 20 : 350, easing: 'ease-in-out', fill: 'both'
      });
      try { await session.animation.finished; } catch { return false; }
      if (demo !== session) return false;
      session.animation.cancel();
      origin.classList.remove('moving');
      ghost.hidden = true;
      return move(piece, square);
    }

    const pause = () => new Promise(resolve => setTimeout(resolve, reducedMotion.matches ? 10 : 310));

    async function playDemo(result) {
      clearDrag();
      cancelDemo();
      demoMenu.hidden = true;
      const session = {result};
      demo = session;
      game = newGame(0, game.swapped);
      game.setup = [true, true];
      const formation = backPieces().filter(art => art !== king);
      formation.splice(mid(), 0, king);
      for (const team of [0, 1]) {
        for (const [row, art] of formation.entries()) {
          game.pieces.push({team, art, slot: slots.indexOf(art), square: squareAt(row, backColumn(team))});
          game.pieces.push({team, art: soldier, slot: formation.length + row, square: squareAt(row, soldierColumn(team))});
        }
      }
      const lead = [0, 1].map(team => at(squareAt(mid(), soldierColumn(team))));
      const scouts = [at(squareAt(0, soldierColumn(0))), at(squareAt(size - 1, soldierColumn(1)))];
      refresh();
      const draw = result === 'draw';
      const winner = Number(result);
      for (let turn = 0; turn < size * 4 && demo === session && !game.outcome; turn++) {
        await pause();
        if (demo !== session) return;
        if (draw && turn === 6) {
          game.drawOffer = game.turn;
          refresh();
          await pause();
          if (demo !== session) return;
          game.drawOffer = null;
          game.outcome = {winner: null};
          refresh();
          return;
        }
        const team = game.turn;
        const advances = !draw && team === winner;
        const piece = advances ? lead[team] : scouts[team];
        const row = rowOf(piece.square);
        const col = colOf(piece.square);
        const farRow = team === 0 ? 0 : size - 1;
        const nearRow = farRow + direction(team);
        const target = advances || col !== mid()
          ? squareAt(row, col + direction(team))
          : squareAt(row === farRow ? nearRow : farRow, col);
        if (!await demoSlide(session, piece, target)) return;
      }
    }

    for (const button of demoMenu.querySelectorAll('[data-result]')) {
      button.addEventListener('click', () => {
        demoButton.focus({preventScroll: true});
        void playDemo(button.dataset.result);
      });
    }

    function stopDemo() {
      if (!demo && demoMenu.hidden) return false;
      demoMenu.hidden = true;
      cancelDemo();
      refresh();
      return true;
    }

    function toggleDemo() {
      if (stopDemo()) return;
      clearDrag();
      demoMenu.hidden = false;
      refresh();
      demoMenu.querySelector('button').focus({preventScroll: true});
    }

    function leave() {
      stopDemo();
      clearDrag();
      room.hidden = true;
    }

    return {open, leave, newRound, toggleDemo, stopDemo, cancelDrag: clearDrag};
  }

  window.SaNaSlideCentre = {mount};
})();
