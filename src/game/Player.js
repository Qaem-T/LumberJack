/**
 * Jack, the lumberjack. He only ever stands on one of two sides of the tree.
 */
export class Player {
  constructor(el) {
    this.el = el;
    this.side = 'right';
  }

  set(side) {
    if (side !== 'left' && side !== 'right') return;
    this.side = side;
    this.el.classList.toggle('is-left', side === 'left');
    this.el.classList.toggle('is-right', side === 'right');
  }
}
