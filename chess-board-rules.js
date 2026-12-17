(() => {
  'use strict';

  const PAWN = 0, GUARD = 1, KNIGHT = 2, BISHOP = 3;
  const ROOK = 4, QUEEN = 5, KING = 6, SOLDIER = 7;
  const pawnLike = art => art === PAWN || art === SOLDIER;
  const pieceValues = [1, 2, 3, 3, 5, 9, 0, 1];

  function moveAt(size, pieces, lastMove, piece, square) {
    if (!piece || !Number.isInteger(square) || square < 0 || square >= size * size || square === piece.square) return null;
    const at = position => pieces.find(candidate => candidate.square === position);
    const occupant = at(square);
    if (occupant?.team === piece.team) return null;

    const row = Math.floor(piece.square / size);
    const column = piece.square % size;
    const rowStep = Math.floor(square / size) - row;
    const columnStep = square % size - column;
    const rows = Math.abs(rowStep), columns = Math.abs(columnStep);

    if (pawnLike(piece.art)) {
      const direction = piece.team === 0 ? 1 : -1;
      const firstColumn = piece.team === 0 ? 1 : size - 2;
      let captured = occupant;
      if (rows === 0 && !occupant) {
        const one = columnStep === direction;
        const two = size >= 7 && !piece.moved && column === firstColumn
          && columnStep === 2 * direction && !at(piece.square + direction);
        if (!one && !two) return null;
      } else if (rows === 1 && columnStep === direction) {
        // An immediate reply can take a pawn that just advanced past this square.
        if (!captured && lastMove?.doublePawn && lastMove.piece.square === square - direction
          && lastMove.piece.team !== piece.team) {
          captured = lastMove.piece;
        }
        if (!captured) return null;
      } else {
        return null;
      }
      return {
        captured,
        promotion: square % size === (direction === 1 ? size - 1 : 0),
        doublePawn: columns === 2
      };
    }

    if (piece.art === KNIGHT) {
      return rows * columns === 2 ? {captured: occupant} : null;
    }
    if (piece.art === KING || piece.art === GUARD) {
      return Math.max(rows, columns) === 1 ? {captured: occupant} : null;
    }

    const diagonal = rows === columns;
    const straight = rows === 0 || columns === 0;
    const valid = (diagonal && (piece.art === BISHOP || piece.art === QUEEN))
      || (straight && (piece.art === ROOK || piece.art === QUEEN));
    if (!valid) return null;

    const direction = Math.sign(rowStep) * size + Math.sign(columnStep);
    for (let middle = piece.square + direction; middle !== square; middle += direction) {
      if (at(middle)) return null;
    }
    return {captured: occupant};
  }

  function kingIsAttacked(size, pieces, king) {
    return pieces.some(piece => piece.team !== king.team && moveAt(size, pieces, null, piece, king.square));
  }

  function positionAfterMove(pieces, piece, square, captured) {
    const moved = {...piece, square, moved: true};
    const after = pieces.filter(candidate => candidate !== captured)
      .map(candidate => candidate === piece ? moved : candidate);
    return {moved, after};
  }

  function moveKeepingKingSafe(size, pieces, lastMove, piece, square, ownKing) {
    const action = moveAt(size, pieces, lastMove, piece, square);
    if (!action || action.captured?.art === KING) return null;

    const king = ownKing ?? pieces.find(candidate => candidate.team === piece.team && candidate.art === KING);
    if (!king) return null;
    const {moved, after} = positionAfterMove(pieces, piece, square, action.captured);
    return kingIsAttacked(size, after, piece === king ? moved : king) ? null : action;
  }

  function hasLegalMove(size, pieces, lastMove, team) {
    const king = pieces.find(piece => piece.team === team && piece.art === KING);
    if (!king) return false;
    for (const piece of pieces) {
      if (piece.team !== team) continue;
      for (let square = 0; square < size * size; square++) {
        if (moveKeepingKingSafe(size, pieces, lastMove, piece, square, king)) return true;
      }
    }
    return false;
  }

  function assessKingThreat(size, pieces, lastMove, team) {
    const king = pieces.find(piece => piece.team === team && piece.art === KING);
    if (!king || !kingIsAttacked(size, pieces, king)) return null;
    return {square: king.square, mate: !hasLegalMove(size, pieces, lastMove, team)};
  }

  function chooseComputerMove(size, pieces, lastMove, team) {
    const king = pieces.find(piece => piece.team === team && piece.art === KING);
    const replyKing = pieces.find(piece => piece.team !== team && piece.art === KING);
    if (!king || !replyKing) return null;

    let choice = null;
    let best = -Infinity;
    const center = (size - 1) / 2;
    const distance = square => Math.abs(Math.floor(square / size) - center) + Math.abs(square % size - center);
    for (const piece of pieces) {
      if (piece.team !== team) continue;
      for (let square = 0; square < size * size; square++) {
        const action = moveKeepingKingSafe(size, pieces, lastMove, piece, square, king);
        if (!action) continue;

        const {moved, after} = positionAfterMove(pieces, piece, square, action.captured);
        if (action.promotion) moved.art = QUEEN;
        const replyMove = {piece: moved, doublePawn: Boolean(action.doublePawn)};
        const threat = assessKingThreat(size, after, replyMove, replyKing.team);
        if (threat?.mate) return {piece, square};

        // Keep play approachable: take useful captures, guard the moved piece, and vary similar moves.
        const exposed = after.some(reply => reply.team !== team
          && moveKeepingKingSafe(size, after, replyMove, reply, square, replyKing));
        const gain = action.captured ? pieceValues[action.captured.art] : 0;
        const promotion = pieceValues[moved.art] - pieceValues[piece.art];
        const development = piece.art === KING ? 0 : (distance(piece.square) - distance(square)) * .1;
        const score = gain + promotion + development + (threat ? .35 : 0)
          - (exposed ? pieceValues[moved.art] * .8 : 0) + Math.random() * .45;
        if (score > best) {
          best = score;
          choice = {piece, square};
        }
      }
    }
    return choice;
  }

  const rules = {PAWN, GUARD, KNIGHT, BISHOP, ROOK, QUEEN, KING, SOLDIER, moveAt,
    moveKeepingKingSafe, hasLegalMove, assessKingThreat, chooseComputerMove};
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else window.SaNaChessRules = rules;
})();
