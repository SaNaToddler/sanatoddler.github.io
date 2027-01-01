(() => {
  'use strict';

  // Complete practice games, alternating turns from Player 1.
  // Each pair gives a starting and ending square in chess coordinates.
  const demoRoutes = {
    4: {
      0: `
        b2c3 b3c2 b1c2 c4b3 c3d4 b4c3 d4d3 c3d2 d1d2 a4b4 d3c4 b3c2
        c4c3 c2c3 c1b2 b4b3 a2b3 c3c4 b3b4 c4b4 b2a3 b4b3 a3b3
      `.trim().split(/\s+/),
      1: `
        c2b3 c3d2 d1d2 b4b3 b1c2 b3b2 c1b2 c4c3 d2d3 c3d3 c2b1 d3c2
        b2a3 d4b4 b1b4 a4b4 a3b4 c2b3 a1c1 b3a2 b4c4 a2b3 c4b4 b3a2
        c1c3 a2a3 b4c4 a3a2 c3d3 a2a3 c4d4 a3b3 d3d1 b3b4 d1d2 b4b3
        d2d3 b3a4 d3d2 a4a3 d2c2 a3b4 c2c1 b4c3 c1a1 c3b4 a1c1 b4a3
        c1c3 a3a2 d4c4 a2a1 c3a3 a1b1 a3b3 b1c2 c4d4 c2b3 d4c4 b3c4
      `.trim().split(/\s+/),
      draw: `
        b2a3 d3c2 a3b4 b3a2 b1c2 c3d2 c1d2 c4b4 c2c1 a4a3 a1a2 a3a2
        c1b1 a2a1 b1a1 b4a4
      `.trim().split(/\s+/),
    },
    5: {
      0: `
        e2e3 b5a3 d1e2 a3c2 e2d1 d4e3 d1c2 d5d3 c2b3 d3d2 e1d2 c4b3
        b1c3 b3a2 a1a2 b4c3 a2a4 c3b2 a4e4 b2c1 e4e3 e5d5 d2d1 a5a1
        d1c1 d5d4 e3e2 c5a3 c1d2 d4d3 d2d1 a3c1 d1c1 d3e2 c1b2 e2d1
        b2a1 d1d2 a1b1 d2c3 b1b2 c3b3 b2b3
      `.trim().split(/\s+/),
      1: `
        b2b3 a4b3 e2e3 a5a3 e1e2 b3a2 b1a3 b5a3 c1a3 b4a3 a1a2 d4e3
        d2e3 d5d1 e2d1 c5b4 d1e1 b4a5 a2a3 e5d5 e1d2 c4c3 d2c3 d5c4
        a3a1 a5b4 c3b4 c4d5 b4b3 d5e5 a1b1 e5d5 b3a2 d5d4 b1c1 d4e3
        a2b1 e3e2 b1a2 e2e3 a2b1 e3d3 c1e1 d3c2 e1e4 c2d3 e4e2 d3e2
        b1b2 e2d1 b2c2 d1c2
      `.trim().split(/\s+/),
      draw: `
        b1a3 c4c3 a1b1 d5a2 e2e3 a2b2 a3b5 d4e3 d2c3 b2c1 d1d4 c1c2
        b1b2 e5d5 d4c5 b4c3 c5e3 c2b2 e3d3 d5e5
      `.trim().split(/\s+/),
    },
    7: {
      0: `
        b1c3 a6a5 b2b3 b6b5 a1b1 c6c5 d2d3 a7a6 c1g5 a6a7 b1b2 f6g5
        d1a1 e6e5 c3b5 f7b3 b5a7 d7c6 f2f3 c6b6 g2g3 e7f7 b2b3 b6a7
        a1e5 d6e5 d3d4 g7e6 b3b7 c5d4 b7c7 f7e7 c7a7 e6c5 f3f4 d4d3
        e2e3 g5f4 e3f4 e5f4 g3f4 c5e4 e1d1 a5a4 a7a4 e7f6 c2d3 g6g5
        d1c1 e4f2 f4g5 f6e5 c1d2 e5f4 d2c1 f2d3 c1d2 d3f2 f1a6 f4e4
        a4c4 e4d5 g1f3 f2d1 d2d1 d5c4 a6c4
      `.trim().split(/\s+/),
      1: `
        a2a3 d6d5 d2d3 d7d6 b1d2 b6b5 a1a2 b7a5 b2b3 a5b3 c2b3 d6e5
        c1b2 c7a5 d1b1 e7d7 b2e5 d7e7 e5f6 e7f6 f2f4 a5d2 b1d1 d2f4
        g2g4 f6f5 e1d2 d5d4 d1a1 f4e5 a1b1 f5g4 a2b2 b5b4 f1g2 b4a3
        g1f3 g4f3 b1g1 a6a4 g1d4 a7a6 d4e5 a3b2 e5e6 g6g4 b3a4 g7e6
        a4a5 f3e2 g2c6 a6a5 c6b7 e2d3 b7f3 g4f3 d2c2 d3c2
      `.trim().split(/\s+/),
      draw: `
        c2c4 d6d5 d1c2 d5d4 c2g6 b7a5 g6f7 e7f7 b1c3 d4d3 b2b4 d3e2
        c1a3 c7g3 e1e2 e6e5 b4a5 g3f4 a1e1 d7d2 e2d2 f4g5 e1d1 a7b7
        d1e1 b6a5 e1e5 b7b5
      `.trim().split(/\s+/),
    },
    8: {
      0: `
        b2b4 h7h5 e2e4 a7a5 f1b5 a8a6 b1c3 d7d5 f2f3 c8d7 g2g4 a5b4
        c3d5 d7g4 b5a6 e8d7 d5c7 g4h3 e1f2 d8c7 g1h3 b7b6 a2a3 b8a6
        h1e1 a6c5 a3b4 c5e4 e1e4 c7c2 d1e1 c2a2 e4e7 g8h6 e7f7 a2a1
        f2e3 h6f5 f7f8 a1a2 f8h8 a2d2 e3d2 f5e3 e1e3 g7g5 e3g5 d7d8
        h3f4 d8c8 h8h5 c8b8 b4b5 b8a8 g5h6 a8b8 h5f5 b8c7 h6b6 c7b6
        f4d5 b6c5 d2c3 c5c6 b5c6
      `.trim().split(/\s+/),
      1: `
        f2f4 b8c6 b1c3 b7b5 b2b4 d7d5 e2e3 c8h3 f1e2 h3g2 h2h3 c6b4
        a2a3 d8b8 a3a4 b4c2 d1c2 b5a4 g1f3 g2h1 e1f1 g7g6 e2a6 h1f3
        c2g6 f7g6 f1f2 b8b1 c3d5 e8f7 a1a4 a8e8 a4c4 b1c1 e3e4 f3e4
        f2f3 c1c4 d5e7 f8g7 e7g6 e4g6 a6b5 c4f4 b5e8 f7e8 f3g2 f4d2
        g2f1 g7h6 h3h4 g6f5 f1g1 e8e7 h4h5 h6g5 g1g2 e7e6 g2h2 g8f6
        h2g3 f5b1 g3f3 e6f7 h5h6 b1a2 f3g2 g5h6 g2h2 d2h2
      `.trim().split(/\s+/),
      draw: `
        g1h3 g8f6 e2e4 c7c5 f1b5 f6g4 h3g5 b8c6 g5f7 g7g5 b5e2 e7e6
        e2a6 g4h2 b2b4 c5b4 d1f3 d8f6 a6b7 h8g8 f3g4 h7h5 f7g5 f8g7
        e1e2 c8b7 h1h2 h5h4 e2e3 d7d5 h2h4 f6d8
      `.trim().split(/\s+/),
    },
  };

  function mount({room, demoButton, newButton, hint, demoState, feedback}) {
    const names = ['Pawn', 'Guard', 'Knight', 'Bishop', 'Rook', 'Queen', 'King', 'Pawn'];
    const {KNIGHT, BISHOP, ROOK, QUEEN, KING: king, SOLDIER: soldier, moveAt, moveKeepingKingSafe, hasLegalMove, assessKingThreat, chooseComputerMove} = window.SaNaChessRules;
    const englishMeanings = {[king]: 'King', [QUEEN]: 'Queen', [ROOK]: 'Elephant', [BISHOP]: 'Camel', [KNIGHT]: 'Horse', [soldier]: 'Soldier'};
    const backRanks = {
      4: [ROOK, QUEEN, king, ROOK],
      5: [ROOK, KNIGHT, BISHOP, QUEEN, king],
      7: [ROOK, KNIGHT, BISHOP, QUEEN, king, BISHOP, KNIGHT],
      8: [ROOK, KNIGHT, BISHOP, QUEEN, king, BISHOP, KNIGHT, ROOK],
    };
    const boardSizes = {2: 4, 3: 5, 4: 7, 5: 8};
    const stores = [...room.querySelectorAll('.store')];
    const nameInputs = stores.map(store => store.querySelector('.centre-player-name'));
    const scores = [false, true].map(() => stores.map(() => ({wins: 0, draws: 0})));
    const opponentChoices = document.createElement('div');
    opponentChoices.className = 'centre-opponents';
    opponentChoices.setAttribute('role', 'group');
    opponentChoices.setAttribute('aria-label', 'Player 2 opponent');
    const [personButton, computerButton] = ['Person', 'Computer'].map(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'soft-button';
      button.textContent = label;
      opponentChoices.append(button);
      return button;
    });
    const computerName = document.createElement('div');
    computerName.className = 'centre-player-name centre-computer-name';
    computerName.textContent = 'Computer';
    computerName.hidden = true;
    stores[1].prepend(opponentChoices, computerName);
    const scoreDisplays = stores.map((store, team) => {
      const score = document.createElement('div');
      score.className = 'centre-score';
      score.setAttribute('role', 'group');
      score.setAttribute('aria-label', 'Round tally');
      score.innerHTML = '<span>Wins <strong>0</strong></span><span>Draws <strong>0</strong></span>';
      const anchor = nameInputs[team];
      if (anchor) anchor.after(score);
      else store.querySelector('.centre-store-line').before(score);
      return score.querySelectorAll('strong');
    });
    const shuffleButtons = stores.map(store => {
      // A cached Play page may still show the previous release's choice menu.
      store.querySelector('.centre-shuffle-options')?.remove();
      const button = store.querySelector('.ready');
      for (const attribute of ['aria-pressed', 'aria-expanded', 'aria-controls']) button.removeAttribute(attribute);
      return button;
    });
    const trays = stores.map(store => store.querySelector('.tray'));
    const board = room.querySelector('.board');
    const award = document.createElement('div');
    award.className = 'centre-award';
    award.hidden = true;
    award.setAttribute('aria-hidden', 'true');
    award.innerHTML = '<span class="centre-award-cup">&#x1F3C6;</span><strong></strong>';
    board.parentElement.append(award);
    let awardTimer;
    const stage = room.querySelector('.centre-stage');
    const demoMenu = room.querySelector('.centre-demo-menu');
    const ghost = document.createElement('span');
    ghost.className = 'centre-pawn centre-drag-ghost';
    ghost.hidden = true;
    ghost.setAttribute('aria-hidden', 'true');
    document.body.append(ghost);
    const turnTags = [...room.querySelectorAll('[data-turn-colour]')];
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
    let scrollFrame = 0;
    let ignoreStoreClick = null;
    let demo = null;
    let computerTimer = null;

    function newGame(starter = 0, swapped = false, computer = false) {
      return {
        starter, turn: starter, swapped, computer, swapNext: false, setup: [false, false], started: false,
        pending: null, missedPlacement: false, pieces: [], captured: [[], []], selected: null, drawOffer: null,
        outcome: null, checkedSquare: null, lastMove: null, promotion: null
      };
    }

    const computerSide = team => !demo && game.computer && team === 1;
    const playerName = team => computerSide(team) ? 'Computer'
      : (!demo && nameInputs[team]?.value.trim()) || 'Player ' + (team + 1);
    const activeScores = () => scores[Number(game.computer)];
    const bothReady = () => game.setup.every(Boolean);
    const playing = () => game.started;
    const at = square => game.pieces.find(piece => piece.square === square);
    // The rules store squares by file, with rank one at offset zero in each file.
    const fileOf = square => Math.floor(square / size);
    const rankOf = square => square % size;
    const squareAt = (file, rank) => file * size + rank;
    const coordinate = square => String.fromCharCode(97 + fileOf(square)) + (rankOf(square) + 1);
    const backRank = team => team === 0 ? 0 : size - 1;
    const pawnRank = team => team === 0 ? 1 : size - 2;
    function pieceName(art) {
      const meaning = englishMeanings[art];
      return meaning && meaning !== names[art] ? names[art] + ' (' + meaning + ')' : names[art];
    }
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

    function pieceCaption(art) {
      const caption = document.createElement('span');
      caption.className = 'centre-piece-caption';
      caption.setAttribute('aria-hidden', 'true');
      const chessName = document.createElement('span');
      chessName.textContent = names[art];
      caption.append(chessName);
      if (englishMeanings[art]) {
        const meaning = document.createElement('span');
        meaning.textContent = englishMeanings[art];
        caption.append(meaning);
      }
      return caption;
    }

    function startingFormation(team) {
      return backRanks[size].flatMap((art, file) => [
        {team, art, slot: file, square: squareAt(file, backRank(team))},
        {team, art: soldier, slot: size + file, square: squareAt(file, pawnRank(team))}
      ]);
    }

    function placeRemaining(team) {
      const used = usedSlots(team);
      const formation = startingFormation(team);
      const remaining = formation.filter(piece => !used.has(piece.slot));
      for (const target of formation) {
        if (at(target.square)) continue;
        const index = remaining.findIndex(piece => piece.art === target.art);
        const [piece] = remaining.splice(index, 1);
        game.pieces.push({...piece, square: target.square});
      }
    }

    function finishSetup(team) {
      const complete = startingFormation(team).every(({square, art}) => {
        const piece = at(square);
        return piece?.team === team && piece.art === art;
      });
      if (!complete) return false;
      game.setup[team] = true;
      if (game.pending?.team === team) game.pending = null;
      return true;
    }

    function focusSetupAction(team) {
      const control = stores[team].querySelector('.ready:not(:disabled)')
        || stores[1 - team].querySelector('.ready:not(:disabled)');
      control?.focus({preventScroll: true});
    }

    function canPlace(square) {
      if (!game.pending || at(square)) return false;
      const {team, art} = game.pending;
      if (art === soldier) return rankOf(square) === pawnRank(team);
      return rankOf(square) === backRank(team) && backRanks[size][fileOf(square)] === art;
    }

    function setupClick(square, chainPawns = true) {
      let completedTeam = null;
      const piece = at(square);
      game.missedPlacement = false;
      if (piece && !game.setup[piece.team]) {
        game.pieces.splice(game.pieces.indexOf(piece), 1);
        game.pending = {team: piece.team, art: piece.art, slot: piece.slot};
      } else if (canPlace(square)) {
        const {team, art} = game.pending;
        game.pieces.push({...game.pending, square});
        game.pending = null;
        if (finishSetup(team)) {
          completedTeam = team;
        } else if (chainPawns && art === soldier) {
          const used = usedSlots(team);
          const next = slots.findIndex((choice, slot) => choice === soldier && !used.has(slot));
          if (next !== -1) game.pending = {team, art, slot: next};
        }
        feedback('place');
      }
      refresh();
      if (completedTeam !== null) focusSetupAction(completedTeam);
    }

    function legal(piece, square) {
      if (!piece || !cells[square] || !playing() || game.outcome
        || game.drawOffer !== null || game.promotion || piece.team !== game.turn) return null;
      const testMove = demo ? moveAt : moveKeepingKingSafe ?? moveAt;
      return testMove(size, game.pieces, game.lastMove, piece, square);
    }

    function hideAward() {
      clearTimeout(awardTimer);
      award.hidden = true;
    }

    function finishRound(outcome) {
      if (game.outcome) return;
      game.outcome = outcome;
      if (demo) return;
      if (outcome.winner === null) {
        for (const score of activeScores()) score.draws++;
        return;
      }
      activeScores()[outcome.winner].wins++;
      award.lastElementChild.textContent = 'Well played, ' + playerName(outcome.winner) + '!';
      award.hidden = false;
      awardTimer = setTimeout(hideAward, 3000);
    }

    function setNewLabel(label) {
      if (!newButton) return;
      newButton.setAttribute('aria-label', label);
      newButton.querySelector('.button-label').textContent = label;
    }

    function endTurn() {
      game.turn = 1 - game.turn;
      // Practice demos have scripted moves and their own result.
      const threat = !demo && assessKingThreat?.(size, game.pieces, game.lastMove, game.turn);
      game.checkedSquare = threat?.square ?? null;
      if (threat?.mate) {
        finishRound({winner: 1 - game.turn, mateSquare: threat.square});
        return;
      }
      if (threat) return;
      const canMove = !demo && hasLegalMove
        ? hasLegalMove(size, game.pieces, game.lastMove, game.turn)
        : game.pieces.some(piece => piece.team === game.turn
          && cells.some((_, square) => moveAt(size, game.pieces, game.lastMove, piece, square)));
      if (!canMove) finishRound({winner: null, stalled: true});
    }

    function move(piece, square) {
      const action = legal(piece, square);
      if (!action) {
        if (!demo && playing() && !game.outcome && !game.promotion && game.drawOffer === null
          && piece?.team === game.turn && moveAt(size, game.pieces, game.lastMove, piece, square)) {
          hint(playerName(game.turn) + ', choose a lit square that keeps your King safe.');
        }
        return false;
      }
      const {captured, promotion, doublePawn} = action;
      if (captured) {
        game.pieces.splice(game.pieces.indexOf(captured), 1);
        game.captured[piece.team].push(captured);
      }
      piece.square = square;
      piece.moved = true;
      game.lastMove = {piece, art: piece.art, captured, doublePawn: Boolean(doublePawn)};
      game.selected = null;
      game.checkedSquare = null;
      if (captured?.art === king) finishRound({winner: piece.team});
      else if (promotion && !demo && !computerSide(piece.team)) game.promotion = piece;
      else {
        if (promotion) piece.art = QUEEN;
        endTurn();
      }
      feedback(game.outcome?.winner != null ? 'win' : captured ? 'capture' : 'slide');
      refresh();
      if (game.promotion) promotionOptions.querySelector('button').focus();
      return true;
    }

    function instruction() {
      if (game.outcome) {
        if (game.outcome.stalled) return 'No legal moves. The game is a draw.';
        if (game.outcome.mateSquare !== undefined) return 'Checkmate! ' + playerName(game.outcome.winner) + ' wins.';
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
        const check = game.checkedSquare === null ? '' : 'Check! ';
        const turn = check + (computerSide(game.turn) ? 'Computer is thinking.' : playerName(game.turn) + '’s turn.');
        if (game.selected) {
          const canMove = cells.some((_, square) => legal(game.selected, square));
          return turn + (canMove ? ' Move the ' + pieceName(game.selected.art) + ' to a lit square.' : ' Choose another piece.');
        }
        if (!game.lastMove) return computerSide(game.turn) ? turn : turn + ' Tap a piece to see its moves.';
        const {piece, art, captured} = game.lastMove;
        const mover = playerName(piece.team);
        const status = captured ? 'Nice capture, ' + mover + '!'
          : mover + ' moved a ' + names[art].toLowerCase() + '.';
        return status + ' ' + turn;
      }
      if (bothReady()) return 'Both sides are ready. Tap Play to take turns moving your pieces.';
      if (game.pending) {
        const {team, art} = game.pending;
        const piece = names[art];
        if (game.missedPlacement) return 'Your ' + piece + ' is still in the store. Drop it on a lit square, or tap that square.';
        return playerName(team) + ', drop your ' + piece + ' on a lit square, or tap that square.';
      }
      if (game.setup.includes(true)) {
        const waiting = game.setup.indexOf(false);
        if (computerSide(waiting)) return 'Shuffle or place the Computer’s remaining pieces.';
        return playerName(waiting) + ', shuffle or place your remaining pieces.';
      }
      return 'Tap Shuffle or drag a piece from your store to its starting square.';
    }

    function stopComputer() {
      clearTimeout(computerTimer);
      computerTimer = null;
    }

    function computerCanMove() {
      return !room.hidden && demoMenu.hidden && computerSide(game.turn) && playing()
        && !game.outcome && !game.promotion && game.drawOffer === null;
    }

    function scheduleComputer() {
      if (!computerCanMove()) {
        stopComputer();
        return;
      }
      if (computerTimer !== null) return;
      computerTimer = setTimeout(() => {
        computerTimer = null;
        if (!computerCanMove()) return;
        const next = chooseComputerMove(size, game.pieces, game.lastMove, game.turn);
        if (next) move(next.piece, next.square);
      }, 500);
    }

    function chooseOpponent(computer) {
      if (playing() || demo || computer === game.computer) return;
      cancelDrag();
      game.computer = computer;
      refresh();
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }

    personButton.addEventListener('click', () => chooseOpponent(false));
    computerButton.addEventListener('click', () => chooseOpponent(true));

    function refresh() {
      const active = playing();
      opponentChoices.hidden = !chooseComputerMove || active || Boolean(demo);
      personButton.setAttribute('aria-pressed', String(!game.computer));
      computerButton.setAttribute('aria-pressed', String(game.computer));
      computerName.hidden = !computerSide(1);
      if (nameInputs[1]) nameInputs[1].hidden = computerSide(1);
      const roundScores = activeScores();
      setNewLabel(game.outcome && !demo ? 'Next Game' : 'New');
      const turnTeam = (active || bothReady()) && !game.outcome && game.drawOffer === null ? game.turn : null;
      const turnColour = turnTeam === null ? null : colour(turnTeam) === 1 ? 'coral' : 'blue';
      for (const tag of turnTags) {
        if (tag.dataset.turnColour === turnColour) tag.setAttribute('aria-current', 'true');
        else tag.removeAttribute('aria-current');
      }
      hint((demo ? 'Demo · ' : '') + instruction());
      demoState(demo ? (game.outcome ? 'result' : 'playing') : demoMenu.hidden ? '' : 'menu');
      const shownSwapped = game.swapped !== game.swapNext;
      const placement = shownSwapped ? 'Coral at the bottom, blue at the top.' : 'Blue at the bottom, coral at the top.';
      swapButton.disabled = Boolean(demo);
      swapButton.setAttribute('aria-pressed', String(shownSwapped));
      swapButton.setAttribute('aria-label', 'Pawn Colors. ' + (game.swapNext ? 'Next round. ' : '') + placement);
      swapNextLabel.hidden = !game.swapNext;
      swapPawns.forEach((icon, team) => paintPawn(icon, team, soldier, shownSwapped));
      promotionOptions.hidden = !game.promotion;
      offerButton.disabled = !active || Boolean(game.outcome) || Boolean(demo);
      offerButton.hidden = offerButton.disabled || game.drawOffer !== null || Boolean(game.promotion);
      if (computerSide(game.turn)) offerButton.disabled = true;
      drawReply.hidden = game.drawOffer === null || Boolean(demo);

      for (const [team, store] of stores.entries()) {
        if (nameInputs[team]) nameInputs[team].readOnly = active || Boolean(demo);
        const [wins, draws] = scoreDisplays[team];
        wins.textContent = roundScores[team].wins;
        draws.textContent = roundScores[team].draws;
        const coral = colour(team) === 1;
        store.classList.toggle('coral', coral);
        store.classList.toggle('is-turn', turnTeam === team);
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
        const readyButton = shuffleButtons[team];
        const complete = game.setup[team];
        readyButton.hidden = active || Boolean(demo);
        readyButton.disabled = complete && !bothReady();
        readyButton.textContent = complete ? 'Play' : 'Shuffle';
        readyButton.classList.toggle('centre-play', complete);
        const captures = game.captured[team];
        store.querySelector('.store-count').textContent = captures.length;
        store.querySelector('.captured').replaceChildren(...captures.map(piece => {
          const tile = document.createElement('span');
          tile.className = 'centre-captured-piece';
          tile.setAttribute('role', 'img');
          tile.setAttribute('aria-label', 'Captured ' + pieceName(piece.art));
          tile.append(pawnIcon(piece), pieceCaption(piece.art));
          return tile;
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
          && !game.promotion && !computerSide(game.turn) && piece.team === game.turn);
        const action = active ? legal(game.selected, square) : null;
        const target = active ? Boolean(action) : canPlace(square);
        cell.classList.toggle('can-slide', movable);
        cell.classList.toggle('target', target);
        cell.classList.toggle('selected', Boolean(piece && game.selected === piece));
        const mated = square === game.outcome?.mateSquare;
        const checked = !game.outcome && square === game.checkedSquare;
        cell.classList.toggle('is-check', checked);
        cell.classList.toggle('is-checkmate', mated);
        const canEditSetup = !active && piece && !game.setup[piece.team];
        cell.disabled = Boolean(demo) || !(movable || target || canEditSetup);
        cell.setAttribute('aria-label', coordinate(square)
          + (piece ? ', ' + (computerSide(piece.team) ? 'Computer' : 'Player ' + (piece.team + 1)) + ' ' + pieceName(piece.art) : '')
          + (mated ? ', checkmated' : checked ? ', in check' : action?.captured ? ', capture' : ''));
        if (piece) {
          cell.dataset.colour = colour(piece.team) ? 'coral' : 'blue';
          if (cell.dataset.art !== String(piece.art)) {
            cell.dataset.art = piece.art;
            cell.replaceChildren(pawnIcon(piece), pieceCaption(piece.art));
          } else {
            paintPawn(cell.firstChild, piece.team, piece.art);
          }
        } else {
          cell.removeAttribute('data-colour');
          cell.removeAttribute('data-art');
          cell.replaceChildren();
        }
      }
      scheduleComputer();
    }

    function open(value) {
      if (value !== age) hideAward();
      stopDemo();
      stopComputer();
      cancelDrag();
      room.hidden = false;
      if (age === value) {
        refresh();
        return;
      }
      age = value;
      size = boardSizes[age];
      if (!games.has(age)) games.set(age, newGame(0, false, game?.computer));
      game = games.get(age);
      board.style.setProperty('--size', size);
      board.setAttribute('aria-label', size + ' by ' + size + ' shared game board');
      cells = Array.from({length: size * size}, (_, square) => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'centre-cell';
        cell.classList.toggle('dark', (fileOf(square) + rankOf(square)) % 2 === 0);
        cell.dataset.square = square;
        cell.dataset.coordinate = coordinate(square);
        return cell;
      });
      // Draw the highest rank first. Keep cells indexed by the rules' square number.
      board.replaceChildren(...Array.from({length: size * size}, (_, position) =>
        cells[squareAt(position % size, size - 1 - Math.floor(position / size))]));
      slots = [...backRanks[size], ...Array(size).fill(soldier)];
      for (const [team, tray] of trays.entries()) {
        tray.replaceChildren(...slots.map((art, slot) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'pawn-choice';
          button.dataset.pawn = art;
          button.dataset.slot = slot;
          const label = pieceName(art);
          button.setAttribute('aria-label', 'Player ' + (team + 1) + ' ' + label + ', file ' + String.fromCharCode(97 + slot % size));
          button.append(pawnIcon({team, art}), pieceCaption(art));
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
      hideAward();
      stopDemo();
      stopComputer();
      cancelDrag();
      game = newGame(1 - game.starter, game.swapNext ? !game.swapped : game.swapped, game.computer);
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
        if (game.outcome?.mateSquare !== undefined) feedback('win');
        refresh();
        cells.find(cell => !cell.disabled)?.focus({preventScroll: true});
      });
    }
    offerButton.addEventListener('click', () => {
      game.selected = null;
      if (game.computer) {
        finishRound({winner: null});
        refresh();
        newButton?.focus({preventScroll: true});
        return;
      }
      game.drawOffer = game.turn;
      refresh();
      acceptButton.focus();
    });
    acceptButton.addEventListener('click', () => {
      if (game.drawOffer === null) return;
      game.drawOffer = null;
      finishRound({winner: null});
      refresh();
      newButton?.focus({preventScroll: true});
    });
    declineButton.addEventListener('click', () => {
      game.drawOffer = null;
      refresh();
      offerButton.focus({preventScroll:true});
    });

    function onStoreAction(button, activate) {
      let touch = null;
      let fallback = 0;
      let handled = false;
      button.addEventListener('pointerdown', event => {
        clearTimeout(fallback);
        handled = false;
        touch = event.isPrimary && event.pointerType === 'touch'
          ? {id: event.pointerId, x: event.clientX, y: event.clientY} : null;
      });
      function moved(event) {
        return Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 8;
      }
      button.addEventListener('pointermove', event => {
        if (touch?.id === event.pointerId && moved(event)) touch = null;
      });
      button.addEventListener('pointercancel', () => { touch = null; });
      button.addEventListener('pointerup', event => {
        if (touch?.id !== event.pointerId || moved(event)) return;
        touch = null;
        // A tap after a store drag can reach pointerup without a synthesized click.
        fallback = setTimeout(() => {
          if (button.disabled || !button.getClientRects().length) return;
          handled = true;
          activate();
        }, 80);
      });
      button.addEventListener('click', event => {
        clearTimeout(fallback);
        if (!handled || event.detail === 0) activate();
      });
    }

    for (const [team, store] of stores.entries()) {
      const readyButton = shuffleButtons[team];
      const choice = button => ({team, art: Number(button.dataset.pawn), slot: Number(button.dataset.slot)});

      onStoreAction(readyButton, () => {
        if (bothReady()) {
          startRound();
          return;
        }
        placeRemaining(team);
        finishSetup(team);
        refresh();
        focusSetupAction(team);
      });
      store.addEventListener('click', event => {
        const button = event.target.closest('.pawn-choice');
        if (!button || button.disabled) return;
        if (button === ignoreStoreClick && event.detail > 0) {
          ignoreStoreClick = null;
          return;
        }
        game.pending = choice(button);
        game.missedPlacement = false;
        refresh();
      });
      store.addEventListener('pointerdown', event => {
        const button = event.target.closest('.pawn-choice');
        if (!button || button.disabled || !canDrag(event)) return;
        ignoreStoreClick = null;
        beginDrag(event, button, button, choice(button), true);
      });
    }

    function positionGhost(piece, origin) {
      ghost.style.width = Math.round(Math.min(origin.clientWidth, origin.clientHeight) * .9) + 'px';
      paintPawn(ghost, piece.team, piece.art);
    }

    function canDrag(event) {
      return !drag && !demo && event.button === 0 && event.isPrimary;
    }

    function beginDrag(event, owner, origin, piece, setup = false) {
      drag = {
        owner, origin, piece, setup, pointer: event.pointerId, moving: false,
        startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY,
        previousPending: game.pending
      };
      positionGhost(piece, origin);
      owner.setPointerCapture(event.pointerId);
    }

    function clearDrag() {
      if (!drag) return;
      const current = drag;
      const {pointer, owner, origin} = current;
      drag = null;
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      ghost.hidden = true;
      origin.classList.remove('moving');
      board.querySelector('.hovered')?.classList.remove('hovered');
      if (owner.hasPointerCapture(pointer)) owner.releasePointerCapture(pointer);
      return current;
    }

    function cancelDrag() {
      const current = clearDrag();
      if (!current?.setup || !current.moving) return;
      ignoreStoreClick = current.origin;
      game.pending = current.previousPending;
      refresh();
    }

    function dropSquare(x, y) {
      const hit = document.elementFromPoint(x, y);
      const cell = hit?.closest('.centre-cell');
      if (cell && board.contains(cell)) return Number(cell.dataset.square);
      if (!hit || !stage.contains(hit)) return null;

      // Use the rendered squares if the browser reports the board or its inset as the hit.
      const {left, top} = cells[squareAt(0, size - 1)].getBoundingClientRect();
      const {right, bottom} = cells[squareAt(size - 1, 0)].getBoundingClientRect();
      if (x < left || x >= right || y < top || y >= bottom) return null;
      const file = Math.floor((x - left) * size / (right - left));
      const rank = size - 1 - Math.floor((y - top) * size / (bottom - top));
      return squareAt(file, rank);
    }

    function highlightDrop(x, y) {
      board.querySelector('.hovered')?.classList.remove('hovered');
      const cell = cells[dropSquare(x, y)];
      if (cell?.classList.contains('target')) cell.classList.add('hovered');
    }

    function scrollToDrop() {
      scrollFrame = 0;
      if (!drag?.setup || !drag.moving) return;
      const {top, bottom, left, right} = stage.getBoundingClientRect();
      const {x, y} = drag;
      if (x < left || x > right || y < top - 24 || y > bottom + 24) return;
      const step = y < top + 40 ? -9 : y > bottom - 40 ? 9 : 0;
      if (!step) return;
      const previous = stage.scrollTop;
      stage.scrollTop += step;
      if (stage.scrollTop === previous) return;
      highlightDrop(x, y);
      scrollFrame = requestAnimationFrame(scrollToDrop);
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
      if (!origin || !canDrag(event)) return;
      const piece = at(Number(origin.dataset.square));
      game.selected = piece;
      refresh();
      beginDrag(event, board, origin, piece);
    });

    room.addEventListener('pointermove', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      drag.x = event.clientX;
      drag.y = event.clientY;
      if (!drag.moving) {
        if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 5) return;
        drag.moving = true;
        if (drag.setup) {
          game.pending = drag.piece;
          game.missedPlacement = false;
          refresh();
        }
        drag.origin.classList.add('moving');
        ghost.hidden = false;
      }
      ghost.style.left = drag.x + 'px';
      ghost.style.top = drag.y + 'px';
      highlightDrop(drag.x, drag.y);
      if (drag.setup && !scrollFrame && stage.scrollHeight > stage.clientHeight) {
        scrollFrame = requestAnimationFrame(scrollToDrop);
      }
    });

    room.addEventListener('pointerup', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const {piece, moving, setup, origin, startX, startY} = clearDrag();
      if (!moving && Math.hypot(event.clientX - startX, event.clientY - startY) < 5) return;
      const square = dropSquare(event.clientX, event.clientY);
      if (setup) {
        ignoreStoreClick = origin;
        game.pending = piece;
        if (square !== null && canPlace(square)) setupClick(square, false);
        else {
          game.missedPlacement = true;
          refresh();
        }
      } else if (square !== null) move(piece, square);
    });
    for (const name of ['pointercancel', 'lostpointercapture']) {
      room.addEventListener(name, event => {
        if (drag?.pointer === event.pointerId) cancelDrag();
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
    const demoSquare = (file, rank) => squareAt(file.charCodeAt(0) - 97, Number(rank) - 1);

    async function playDemo(result) {
      hideAward();
      cancelDrag();
      cancelDemo();
      demoMenu.hidden = true;
      const session = {result, moves: demoRoutes[size][result], winner: result === 'draw' ? null : Number(result), played: 0};
      demo = session;
      game = newGame(0, game.swapped, game.computer);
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
      finishRound({winner: null});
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
      cancelDrag();
      demoMenu.hidden = false;
      refresh();
      demoMenu.querySelector('button').focus({preventScroll: true});
    }

    function leave() {
      hideAward();
      stopDemo();
      stopComputer();
      cancelDrag();
      setNewLabel('New');
      room.hidden = true;
    }

    function bookPages(){
      const pages=chooseComputerMove?[false,true].map(computer=>({
        key:String(computer),
        label:computer?'Play the Computer':'Play a Person',
        open(){
          if(game.computer===computer)return;
          if(playing())newRound();
          else stopDemo();
          chooseOpponent(computer);
        }
      })):[];
      return {pages,current:String(game.computer)};
    }
    return {open, leave, newRound, toggleDemo, stopDemo, cancelDrag, bookPages};
  }

  window.SaNaSlideCentre = {mount};
})();
