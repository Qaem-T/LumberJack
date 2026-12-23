import { CONFIG } from './config.js';
import { Tree } from './Tree.js';
import { Player } from './Player.js';
import { storage } from '../utils/storage.js';

const MS_PER_FRAME_60 = 1000 / 60;

/**
 * Game orchestrator.
 *
 * Per-input order (preserved from the original prototype):
 *   1. chop the bottom branch,
 *   2. move the character to the pressed side,
 *   3. check the death condition against the log now next to Jack.
 */
export class Game {
  constructor({ inputEl, treeRoot, jackEl, hud, panel, sfx }) {
    this.inputEl = inputEl;
    this.hud = hud;
    this.panel = panel;
    this.sfx = sfx;

    this.tree = new Tree(treeRoot);
    this.player = new Player(jackEl);

    this.running = false;
    this.over = false;
    this.score = 0;
    this.best = 0;
    this.tokenTotal = 0;
    this.tokenCollected = 0;
    this.tokenStep = CONFIG.token.start;
    this.time = 0;

    this._raf = 0;
    this._lastTs = 0;
    this._loop = this._loop.bind(this);

    this.#bindInput();
  }

  start() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;

    this.tree.reset(CONFIG.initialPieces);
    this.score = 0;
    this.best = storage.readNumber(CONFIG.storage.best, 0);
    this.tokenTotal = storage.readNumber(CONFIG.storage.token, 0);
    this.tokenCollected = 0;
    this.tokenStep = CONFIG.token.start;
    this.time = 0;
    this.over = false;

    this.#placeJackForStart();

    this.hud.setScore(0);
    this.hud.setBest(this.best);
    this.hud.setToken(this.tokenTotal);
    this.hud.setTime(0);

    this.panel.hide();

    this.running = true;
    this._lastTs = 0;
    this._raf = requestAnimationFrame(this._loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  handleInput(side) {
    if (!this.running || this.over) return;

    // 1. chop the bottom branch
    this.tree.chopBottom();

    // 2. move the character
    this.player.set(side);

    // 3. death condition: a branch on the side Jack just moved to
    if (this.tree.bottomSide === this.player.side) {
      this.#end();
      return;
    }

    // Survived: push a new log on top, score and top up the clock.
    this.tree.addTop();
    this.score += 1;
    this.hud.setScore(this.score, true);
    this.#updateBest();
    this.#awardToken();
    this.#addTime();
  }

  #placeJackForStart() {
    const side = this.tree.bottomSide;
    if (side === 'left') this.player.set('right');
    else if (side === 'right') this.player.set('left');
    else this.player.set('right');
  }

  #updateBest() {
    if (this.score > this.best) {
      this.best = this.score;
      storage.writeNumber(CONFIG.storage.best, this.best);
    }
    this.hud.setBest(this.best);
  }

  #awardToken() {
    if (this.score % this.tokenStep !== 0) return;
    this.tokenTotal += 1;
    this.tokenCollected += 1;
    this.tokenStep += CONFIG.token.step;
    storage.writeNumber(CONFIG.storage.token, this.tokenTotal);
    this.hud.setToken(this.tokenTotal);
  }

  #addTime() {
    let step = CONFIG.addTime.default;
    for (const tier of CONFIG.addTime.tiers) {
      if (this.score > tier.minScore) {
        step = tier.value;
        break;
      }
    }
    this.time = Math.max(0, this.time - step);
    this.hud.setTime(this.time);
  }

  #end() {
    this.running = false;
    this.over = true;
    cancelAnimationFrame(this._raf);
    this._raf = 0;

    this.#updateBest();
    this.hud.setScore(this.score);
    this.panel.show({ score: this.score, best: this.best, tokens: this.tokenCollected });
  }

  _loop(ts) {
    if (!this.running) return;

    if (!this._lastTs) this._lastTs = ts;
    let delta = ts - this._lastTs;
    this._lastTs = ts;
    if (delta > CONFIG.maxFrameDelta) delta = CONFIG.maxFrameDelta;

    // Frame-rate independent: same speed on 60Hz, 120Hz or 144Hz screens.
    this.time += CONFIG.timeGainPerSecond * (delta / 1000);
    this.hud.setTime(this.time);

    if (this.time > CONFIG.maxTime) {
      this.#end();
      return;
    }

    this._raf = requestAnimationFrame(this._loop);
  }

  #bindInput() {
    window.addEventListener('keydown', (event) => {
      if (event.repeat) return;
      const key = event.key;
      let side = null;
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') side = 'left';
      else if (key === 'ArrowRight' || key === 'd' || key === 'D') side = 'right';
      if (!side) return;
      event.preventDefault();
      this.handleInput(side);
    });

    // Touch / mouse: tap the left or right half of the play area.
    this.inputEl.addEventListener(
      'pointerdown',
      (event) => {
        if (!this.running || this.over) return;
        if (event.target.closest('button, .gameover')) return;
        const side = event.clientX < window.innerWidth / 2 ? 'left' : 'right';
        this.handleInput(side);
      },
      { passive: true },
    );
  }
}
