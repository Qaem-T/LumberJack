/**
 * Small, safe wrapper around localStorage.
 *
 * Reading never returns NaN (the original code displayed "NaN" for a missing
 * T counter) and every call is guarded so a disabled storage does not crash
 * the game.
 */
export const storage = {
  readNumber(key, fallback = 0) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      const value = Number(raw);
      return Number.isFinite(value) ? value : fallback;
    } catch {
      return fallback;
    }
  },

  writeNumber(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      /* storage unavailable - the game still runs, just without persistence */
    }
  },
};
