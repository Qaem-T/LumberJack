/**
 * The "game over" overlay with the final score, best score, collected tokens
 * and the two actions (back to lobby / play again).
 */
export class GameOverPanel {
  constructor({ root, score, best, tokens, onRestart, onLobby }) {
    this.root = root;
    this.scoreEl = score;
    this.bestEl = best;
    this.tokensEl = tokens;

    root.querySelector('#go-restart').addEventListener('click', onRestart);
    root.querySelector('#go-lobby').addEventListener('click', onLobby);
  }

  show({ score, best, tokens }) {
    this.scoreEl.textContent = String(score);
    this.bestEl.textContent = `Best Score : ${best}`;
    this.tokensEl.textContent = String(tokens);
    this.root.hidden = false;
    this.root.classList.add('is-open');
  }

  hide() {
    this.root.classList.remove('is-open');
    this.root.hidden = true;
  }
}
