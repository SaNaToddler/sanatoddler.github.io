(() => {
  'use strict';

  const PAWN = 0, GUARD = 1, KNIGHT = 2, BISHOP = 3;
  const ROOK = 4, QUEEN = 5, KING = 6, SOLDIER = 7;
  const pawnLike = art => art === PAWN || art === SOLDIER;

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
        const two = size === 7 && !piece.moved && column === firstColumn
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

  const rules = {PAWN, GUARD, KNIGHT, BISHOP, ROOK, QUEEN, KING, SOLDIER, moveAt};
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else window.SaNaChessRules = rules;
})();
