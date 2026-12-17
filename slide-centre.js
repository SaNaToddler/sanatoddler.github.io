(() => {
  'use strict';

  // Complete practice games, alternating turns from Player 1.
  // Each pair names the starting and ending squares, with a1 at the top left.
  const demoRoutes = {
    5: {
      0: `
        b5c5 d4c5 b4c4 d5c4 b3c4 d3c4 b1c1 d2c1 b2c2 d1c2 a2c1 e2c1
        a4c2 e4c2 a5c5 e5c5 a3b3 e3e2 a1b1 e1d1 b3c4 c1d3 c4d3 c2b3
        d3d4 c5a5 b1c1 a5a2 d4c3 a2a1 c3b3 a1a3 b3a3 e2d2 a3b2 d2e3
        b2c2 e3e4 c2d1 e4d3 d1e2 d3d2 c1d2
      `.trim().split(/\s+/),
      1: `
        b2c2 d3c2 b3c2 d1c2 b1c2 e4c2 b4c4 d5c4 b5c4 e5b5 a5b5 e1d1
        a4c2 e2c1 a2c1 d2c1 a3b2 e3d3 a1b1 d3c4 b2c1 c4b3 c2d1 d4c4
        b5c5 b3a2 d1e2 a2b1 c1c2 b1c1 c2d3 c1d2 c5a5 d2e2 a5e5 c4b4
        e5c5 e2e3 d3e2 e3d4 c5c3 d4c3 e2d2 c3d2
      `.trim().split(/\s+/),
      draw: `
        b2c2 d1c2 b3c2 d3c2 b1c2 d4c4 b5c4 d5c4 a5b5 e5b5 a4b5 e4c2
        a2c3 d2c3 b4c3 e2c3 a3b3 e3d3 a1b1 e1d1 b5c4 c3a2 b3c2 d1c1
        c4a2 d3d4 a2b3 d4c4 c2d2 c4c3 b3d1 c3b2 d1c2 b2a2 c2d1 a2b2
        d2c1 b2a1 d1b3 a1b1 b3a2 b1a2 c1b2 a2a1
      `.trim().split(/\s+/),
    },
    7: {
      0: `
        b1d1 f4e4 b6d6 f3d3 b7c7 f5d5 b4d4 f6e6 b5c5 g7d4 b3c3 f2e2
        b2c2 f7e7 a3c4 f1e1 a1b1 g3f5 a4a3 g5c1 a2b2 g4f3 a7b6 g2f2
        a6a7 g6g3 a5b4 g1f1 c5d4 f5d4 b6d4 d5c4 d1e2 f3e2 d4f2 g3g1
        f2f1 e1d1 c2d1 g1g4 b2c1 e7d7 f1f4 g4g5 f4g5 e2d2 g5e7 e4d4
        e7e6 d2e1 e6c4 e1e2 c3d4 e2f1 c4d3 f1g2 d3f5 g2g3 f5d7 g3f4
        b4d2 f4e5 d4e5
      `.trim().split(/\s+/),
      1: `
        b3d3 f1d1 b6d6 f4e4 b1c1 f3e3 b2c2 f7e7 b4d4 f5d5 b7c7 f2e2
        b5c5 f6e6 a6c6 g2f3 a3c4 g7d4 a5e1 g3f5 a4b4 g4f4 a7a6 g1f1
        a2b2 g6g7 a1b1 g5f6 c5d4 f6d4 d3e2 f5d6 c6d6 d1c2 c4e3 f1e2
        e1g3 g7g3 a6c4 d4b2 c7d7 f4e3 c4c3 c2b1 c3g7 g3g7 d6b6 e6d7
        b6f6 b2c1 f6e6 c1a3 e6c6 d7c6 b4c3 a3b2 c3b3 e3d4 b3c2 f3e3
        c2d2 e3d2
      `.trim().split(/\s+/),
      draw: `
        b5d5 f6e6 b3d3 f2e2 b7c7 f5e5 b6c6 f1e1 b4d4 f7e7 b2d2 f4e4
        b1c1 g5d2 a5d2 f3e3 a2b3 g2f3 a6a5 g3f5 a4b4 g1f1 a3b5 g7f6
        a7c5 g6g5 a1b1 g4f4 c5e7 f5d4 b5d4 e2d3 d4e6 f6e6 e7g5 e6c6
        g5e5 c6c7 e5e4 c7a5 e4d3 a5d5 d3e3 e1d2 e3f3 d5b3 f3b3 d2c1
        b3d1 f1e1 b4b3 f4e3 d1d2 e3d2 b3b2 e1d1 b2c1 d2c2 c1d1 c2b1
        d1c2 b1b2
      `.trim().split(/\s+/),
    },
  };

  function mount({room, demoButton, hint, demoState, feedback}) {
    const names = ['Pawn', 'Guard', 'Knight', 'Bishop', 'Rook', 'Queen', 'King', 'Soldier'];
    const {PAWN, GUARD, KNIGHT, BISHOP, ROOK, QUEEN, KING: king, SOLDIER: soldier, moveAt} = window.SaNaChessRules;
    const stores = [...room.querySelectorAll('.store')];
    const nameInputs = stores.map(store => store.querySelector('.centre-player-name'));
    const trays = stores.map(store => store.querySelector('.tray'));
    const board = room.querySelector('.board');
    const demoMenu = room.querySelector('.centre-demo-menu');
    const ghost = document.createElement('span');
    ghost.className = 'centre-pawn centre-drag-ghost';
    ghost.hidden = true;
    ghost.setAttribute('aria-hidden', 'true');
    document.body.append(ghost);
    const swapButton = room.querySelector('.centre-swap');
    const swapPawns = [...swapButton.querySelectorAll('.centre-pawn')];
    const swapNextLabel = swapButton.querySelector('.centre-swap-next');
    const promotionOptions = room.querySelector('.centre-promotion');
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
        starter, turn: starter, swapped, swapNext: false, setup: [false, false], started: false,
        pending: null, pieces: [], captured: [[], []], selected: null, drawOffer: null,
        outcome: null, lastMove: null, promotion: null
      };
    }

    const playerName = team => (!demo && nameInputs[team].value.trim()) || 'Player ' + (team + 1);
    const bothReady = () => game.setup.every(Boolean);
    const playing = () => game.started;
    const at = square => game.pieces.find(piece => piece.square === square);
    const rowOf = square => Math.floor(square / size);
    const colOf = square => square % size;
    const mid = () => Math.floor(size / 2);
    const squareAt = (row, column) => row * size + column;
    const backColumn = team => team === 0 ? 0 : size - 1;
    const direction = team => team === 0 ? 1 : -1;
    const soldierColumn = team => backColumn(team) + direction(team);
    const backPieces = () => age === 4 ? [king, PAWN, KNIGHT, BISHOP, ROOK]
      : [king, PAWN, GUARD, KNIGHT, BISHOP, ROOK, QUEEN];
    function usedSlots(team) {
      const deployed = game.pieces.filter(piece => piece.team === team);
      return new Set([...deployed, ...game.captured[1 - team]].map(piece => piece.slot));
    }
    const colour = (team, swapped = game.swapped) => (swapped ? 1 - team : team);

    function paintPawn(element, team, art, swapped) {
      const tile = colour(team, swapped) * 8 + (art === soldier ? 0 : art);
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

    function startingFormation(team) {
      const back = backPieces().filter(art => art !== king);
      back.splice(mid(), 0, king);
      return back.flatMap((art, row) => [
        {team, art, slot: slots.indexOf(art), square: squareAt(row, backColumn(team))},
        {team, art: soldier, slot: back.length + row, square: squareAt(row, soldierColumn(team))}
      ]);
    }

    function placeRemaining(team) {
      const used = usedSlots(team);
      const formation = startingFormation(team);
      const displaced = [];
      for (const piece of formation) {
        if (used.has(piece.slot)) continue;
        if (at(piece.square)) displaced.push(piece);
        else game.pieces.push({...piece, automatic: true});
      }
      // Keep hand-placed pieces and fill any gaps they left in the same line.
      for (const piece of displaced) {
        const column = colOf(piece.square);
        const {square} = formation.find(start => colOf(start.square) === column && !at(start.square));
        game.pieces.push({...piece, square, automatic: true});
      }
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
        || game.drawOffer !== null || game.promotion || piece.team !== game.turn) return null;
      return moveAt(size, game.pieces, game.lastMove, piece, square);
    }

    function endTurn() {
      game.turn = 1 - game.turn;
      const canMove = game.pieces.some(piece => piece.team === game.turn
        && cells.some((_, square) => moveAt(size, game.pieces, game.lastMove, piece, square)));
      if (!canMove) game.outcome = {winner: null, stalled: true};
    }

    function move(piece, square) {
      const action = legal(piece, square);
      if (!action) return false;
      const {captured, promotion, doublePawn} = action;
      if (captured) {
        game.pieces.splice(game.pieces.indexOf(captured), 1);
        game.captured[piece.team].push(captured);
      }
      piece.square = square;
      piece.moved = true;
      game.lastMove = {piece, art: piece.art, captured, doublePawn: Boolean(doublePawn)};
      game.selected = null;
      if (captured?.art === king) game.outcome = {winner: piece.team};
      else if (promotion && !demo) game.promotion = piece;
      else {
        if (promotion) piece.art = QUEEN;
        endTurn();
      }
      feedback(captured?.art === king ? 'win' : captured ? 'capture' : 'slide');
      refresh();
      if (game.promotion) promotionOptions.querySelector('button').focus();
      return true;
    }

    function instruction() {
      if (game.outcome) {
        if (game.outcome.stalled) return 'No legal moves. The game is a draw.';
        return game.outcome.winner === null ? 'Draw agreed. No player wins.'
          : playerName(game.outcome.winner) + ' captured the King and wins!';
      }
      if (game.drawOffer !== null) {
        return playerName(1 - game.drawOffer) + ', accept the draw or keep playing.';
      }
      if (demo) {
        const guardsRemain = game.pieces.some(piece => piece.team !== demo.winner && piece.art !== king);
        const tip = !guardsRemain ? 'The King’s guards are gone.'
          : demo.played < size * 4 ? 'Bring out your pieces.' : 'Watch for captures.';
        return 'Move ' + Math.min(demo.played + 1, demo.moves.length) + ' of ' + demo.moves.length + ' · Player ' + (game.turn + 1) + '’s turn. ' + tip;
      }
      if (game.promotion) return playerName(game.turn) + ', choose a new piece for your pawn.';
      if (playing()) {
        const turn = playerName(game.turn) + '’s turn.';
        if (game.selected) {
          const canMove = cells.some((_, square) => legal(game.selected, square));
          return turn + (canMove ? ' Tap or drag to a highlighted square.' : ' Choose another piece.');
        }
        if (!game.lastMove) return turn + ' Tap a piece to see its moves.';
        const {piece, art, captured} = game.lastMove;
        const mover = playerName(piece.team);
        const status = captured ? 'Nice capture, ' + mover + '!'
          : mover + ' moved a ' + names[art].toLowerCase() + '.';
        return status + ' ' + turn;
      }
      if (bothReady()) return 'Both sides are ready. Tap Play to take turns moving your pieces.';
      if (game.pending) {
        const {team, art} = game.pending;
        const rank = art === soldier ? 'soldier line' : 'back line';
        return playerName(team) + ', tap a lit square in your ' + rank + ' for your ' + names[art] + '.';
      }
      if (game.setup.includes(true)) {
        return playerName(game.setup.indexOf(false)) + ', tap Ready to place your remaining pieces.';
      }
      return 'Tap Ready to place your pieces, or choose their squares first. Soldiers go in the second line.';
    }

    function refresh() {
      const active = playing();
      hint((demo ? 'Demo · ' : '') + instruction());
      demoState(demo ? (game.outcome ? 'result' : 'playing') : demoMenu.hidden ? '' : 'menu');
      const shownSwapped = game.swapped !== game.swapNext;
      const placement = shownSwapped ? 'Coral on the left, blue on the right.' : 'Blue on the left, coral on the right.';
      swapButton.disabled = Boolean(demo);
      swapButton.setAttribute('aria-pressed', String(shownSwapped));
      swapButton.setAttribute('aria-label', 'Pawn Colors. ' + (game.swapNext ? 'Next round. ' : '') + placement);
      swapNextLabel.hidden = !game.swapNext;
      swapPawns.forEach((icon, team) => paintPawn(icon, team, soldier, shownSwapped));
      promotionOptions.hidden = !game.promotion;
      offerButton.disabled = !active || Boolean(game.outcome) || Boolean(demo);
      offerButton.hidden = !active || Boolean(demo) || game.drawOffer !== null || Boolean(game.promotion);
      drawReply.hidden = game.drawOffer === null || Boolean(demo);

      for (const [team, store] of stores.entries()) {
        nameInputs[team].readOnly = active || Boolean(demo);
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
        const remaining = slots.length - used.size;
        inventory.textContent = remaining + ' in store';
        const tray = trays[team];
        tray.hidden = remaining === 0;
        const readyButton = store.querySelector('.ready');
        readyButton.hidden = active || Boolean(demo);
        const canPlay = bothReady() && !active;
        readyButton.textContent = canPlay ? 'Play' : 'Ready';
        readyButton.classList.toggle('centre-play', canPlay);
        if (canPlay) readyButton.removeAttribute('aria-pressed');
        else readyButton.setAttribute('aria-pressed', String(game.setup[team]));
        const captures = game.captured[team];
        store.querySelector('.store-count').textContent = captures.length;
        store.querySelector('.captured').replaceChildren(...captures.map(piece => {
          const icon = pawnIcon(piece);
          icon.removeAttribute('aria-hidden');
          icon.setAttribute('role', 'img');
          icon.setAttribute('aria-label', 'Captured ' + names[piece.art]);
          return icon;
        }));
        for (const button of tray.querySelectorAll('.pawn-choice')) {
          const art = Number(button.dataset.pawn);
          const slot = Number(button.dataset.slot);
          const placed = used.has(slot);
          paintPawn(button.firstChild, team, art);
          button.hidden = placed;
          button.setAttribute('aria-pressed', String(game.pending?.team === team && game.pending.slot === slot));
          button.disabled = active || Boolean(demo) || game.setup[team] || placed;
        }
      }

      for (const [square, cell] of cells.entries()) {
        const piece = at(square);
        const movable = Boolean(piece && active && !game.outcome && game.drawOffer === null
          && !game.promotion && piece.team === game.turn);
        const action = active ? legal(game.selected, square) : null;
        const target = active ? Boolean(action) : canPlace(square);
        cell.classList.toggle('can-slide', movable);
        cell.classList.toggle('target', target);
        cell.classList.toggle('selected', Boolean(piece && game.selected === piece));
        cell.disabled = Boolean(demo) || !(movable || target || (!active && piece && !game.setup[piece.team]));
        cell.setAttribute('aria-label', 'Row ' + (rowOf(square) + 1) + ', square ' + (colOf(square) + 1)
          + (piece ? ', Player ' + (piece.team + 1) + ' ' + names[piece.art] : '')
          + (action?.captured ? ', capture' : ''));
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
      if (playing()) game.swapNext = !game.swapNext;
      else game.swapped = !game.swapped;
      refresh();
    });
    function newRound() {
      stopDemo();
      clearDrag();
      game = newGame(1 - game.starter, game.swapNext ? !game.swapped : game.swapped);
      games.set(age, game);
      refresh();
    }
    function startRound() {
      if (playing() || !bothReady() || demo) return;
      game.started = true;
      refresh();
      board.scrollIntoView({block: 'nearest', inline: 'nearest'});
      cells.find(cell => !cell.disabled)?.focus({preventScroll: true});
    }
    for (const art of [QUEEN, ROOK, BISHOP, KNIGHT]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'soft-button';
      button.textContent = names[art];
      promotionOptions.append(button);
      button.addEventListener('click', () => {
        const piece = game.promotion;
        if (!piece) return;
        piece.art = art;
        game.promotion = null;
        endTurn();
        refresh();
        cells.find(cell => !cell.disabled)?.focus({preventScroll: true});
      });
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
      const readyButton = store.querySelector('.ready');
      readyButton.addEventListener('click', () => {
        if (bothReady()) {
          startRound();
          return;
        }
        game.setup[team] = !game.setup[team];
        if (game.setup[team]) placeRemaining(team);
        else game.pieces = game.pieces.filter(piece => piece.team !== team || !piece.automatic);
        if (game.pending?.team === team) game.pending = null;
        refresh();
        if (bothReady()) readyButton.scrollIntoView({block: 'nearest', inline: 'nearest'});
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
      session.played++;
      return move(piece, square);
    }

    const pause = (milliseconds = 310) => new Promise(resolve => setTimeout(resolve, reducedMotion.matches ? 10 : milliseconds));
    const demoSquare = (file, rank) => squareAt(Number(rank) - 1, file.charCodeAt(0) - 97);

    async function playDemo(result) {
      clearDrag();
      cancelDemo();
      demoMenu.hidden = true;
      const session = {result, moves: demoRoutes[size][result], winner: result === 'draw' ? null : Number(result), played: 0};
      demo = session;
      game = newGame(0, game.swapped);
      game.setup = [true, true];
      game.started = true;
      game.pieces = [...startingFormation(0), ...startingFormation(1)];
      refresh();
      board.scrollIntoView({block: 'nearest', inline: 'nearest'});
      for (const [fromFile, fromRank, toFile, toRank] of session.moves) {
        await pause();
        if (demo !== session) return;
        const piece = at(demoSquare(fromFile, fromRank));
        if (!await demoSlide(session, piece, demoSquare(toFile, toRank))) {
          if (demo === session) stopDemo();
          return;
        }
      }
      if (demo !== session || session.winner !== null) return;
      game.drawOffer = game.turn;
      refresh();
      await pause(1000);
      if (demo !== session) return;
      game.drawOffer = null;
      game.outcome = {winner: null};
      refresh();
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
