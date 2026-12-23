/**
 * Central tuning values for the game.
 *
 * The gameplay rules are intentionally kept identical to the original
 * prototype (chop the bottom branch -> move the character -> check death),
 * only re-expressed in one place so they are easy to tune later.
 */
export const CONFIG = Object.freeze({
  // Logical design resolution. Everything inside #stage is authored at this
  // size and then uniformly scaled to fit the actual viewport.
  design: { width: 480, height: 960 },

  // How many logs the tree starts with.
  initialPieces: 6,

  // The time bar fills 12 units per second (0.2 per 60fps frame, as before).
  timeGainPerSecond: 12,
  // Reaching this value ends the run.
  maxTime: 100,
  // Ignore unusually large frame gaps (e.g. returning to a background tab).
  maxFrameDelta: 100,

  // A T-token is awarded every `start` points, then every `step` points after.
  token: { start: 60, step: 60 },

  // Each chop removes time. The value shrinks as the score climbs.
  addTime: {
    default: 5,
    tiers: [
      { minScore: 150, value: 2 },
      { minScore: 100, value: 3 },
      { minScore: 50, value: 4 },
    ],
  },

  // localStorage keys kept the same as the original so saved data carries over.
  storage: { best: 'bestScore', token: 'T' },
});
