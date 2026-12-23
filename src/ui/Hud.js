/**
 * The in-game heads-up display: score, best score, T-token counter,
 * the time bar and the floating score that "pops" on every chop.
 */
export class Hud {
  constructor({ score, best, token, timeFill, scorePop }) {
    this.scoreEl = score;
    this.bestEl = best;
    this.tokenEl = token;
    this.timeFillEl = timeFill;
    this.scorePopEl = scorePop;
  }

  setScore(value, pop = false) {
    const text = String(value);
    this.scoreEl.textContent = text;
    this.scorePopEl.textContent = text;
    if (pop) this.#pop();
  }

  setBest(value) {
    this.bestEl.textContent = String(value);
  }

  setToken(value) {
    this.tokenEl.textContent = String(value);
  }

  /** `value` is a 0..100 percentage of time used. */
  setTime(value) {
    const pct = Math.max(0, Math.min(100, value));
    this.timeFillEl.style.width = `${pct}%`;
  }

  #pop() {
    const el = this.scorePopEl;
    el.classList.remove('is-pop');
    // Force a reflow so the animation can restart on rapid chops.
    void el.offsetWidth;
    el.classList.add('is-pop');
  }
}
