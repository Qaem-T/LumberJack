const SIDES = ['left', 'right', 'none'];

/**
 * The tree is a stack of logs. The first element in `pieces` is the top log,
 * the last element is the bottom log (the one standing next to Jack).
 *
 * New logs are pushed on top and the bottom log is chopped, exactly like the
 * original prototype.
 */
export class Tree {
  constructor(root) {
    this.root = root;
    this.pieces = [];
    this.nextId = 0;
  }

  reset(count) {
    this.root.replaceChildren();
    this.pieces = [];
    this.nextId = 0;
    for (let i = 0; i < count; i += 1) this.addTop();
  }

  /** Adds a freshly randomised log at the top of the tree. */
  addTop() {
    const piece = { id: this.nextId, side: this.#randomSide(), el: null };
    this.nextId += 1;

    const el = this.#createElement(piece);
    piece.el = el;

    this.pieces.unshift(piece);
    this.root.prepend(el);
    return piece;
  }

  /** Removes and returns the bottom log (the chop target). */
  chopBottom() {
    const piece = this.pieces.pop();
    if (piece && piece.el) piece.el.remove();
    return piece;
  }

  /** Branch side of the log currently next to Jack, or 'none'. */
  get bottomSide() {
    const piece = this.pieces[this.pieces.length - 1];
    return piece ? piece.side : 'none';
  }

  #randomSide() {
    return SIDES[Math.floor(Math.random() * SIDES.length)];
  }

  #createElement(piece) {
    const el = document.createElement('div');
    el.className = 'trunk';
    el.dataset.id = String(piece.id);

    const branch = document.createElement('div');
    branch.className = `branch branch--${piece.side}`;
    el.appendChild(branch);

    return el;
  }
}
