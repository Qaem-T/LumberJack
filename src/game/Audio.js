import menuHoverUrl from '../assets/audio/effect-menu-hover.mp3';

/**
 * Thin sound-effects helper. Kept minimal on purpose: the original prototype
 * only shipped a single menu-hover effect.
 */
export class Sfx {
  constructor() {
    this.menu = new Audio(menuHoverUrl);
    this.menu.volume = 0.3;
    this.menu.preload = 'auto';
  }

  playMenu() {
    try {
      this.menu.currentTime = 0;
      const played = this.menu.play();
      if (played && typeof played.catch === 'function') played.catch(() => {});
    } catch {
      /* autoplay restrictions - ignore */
    }
  }
}
