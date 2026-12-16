/**
 * Pocket Companion — room life data: outfits, habitats, jobs, play scenes,
 * colors, outside finds and seasons. Pure data with no imports, shared by the
 * rules and the native client. Used only in the open shared room.
 */

export const OUTFITS = [
  { id: 'sunhat', name: 'Sun Hat' },
  { id: 'scarf', name: 'Scarf' },
  { id: 'cape', name: 'Cape' },
  { id: 'goggles', name: 'Goggles' },
];

/** Habitats reuse the room themes. `decay` is the per-tick permille shift in that habitat. */
export const HABITATS = [
  { id: 'hearthwood', decay: {} },
  { id: 'tidepool', decay: { hygiene: -1, energy: 1 } },
  { id: 'meadow-dawn', decay: { hunger: 1, fun: -1 } },
  { id: 'starlit-den', decay: { energy: -1, fun: 1 } },
];

/** A job pays one need and tires another. */
export const JOBS = [
  { id: 'helper', name: 'Helper', effects: { hygiene: 150, energy: -120 } },
  { id: 'performer', name: 'Performer', effects: { fun: 210, energy: -140 } },
  { id: 'gardener', name: 'Gardener', effects: { hunger: 190, hygiene: -90 } },
];

/** Play scenes; `fits` names the age that plays it best (bonus Fun). */
export const SCENES = [
  { id: 'catch', name: 'Catch', fits: 'little', effects: { fun: 250, energy: -70 } },
  { id: 'hop', name: 'Hop', fits: 'young', effects: { fun: 250, energy: -90, hunger: -30 } },
  { id: 'race', name: 'Race', fits: 'grown', effects: { fun: 250, energy: -110, hunger: -50 } },
];
export const SCENE_FIT_BONUS = 90;

export const COLORS = [
  { id: 'sunny', name: 'Sunny', tint: 0xffd36b },
  { id: 'berry', name: 'Berry', tint: 0xd9577e },
  { id: 'mint', name: 'Mint', tint: 0x7fdcb0 },
  { id: 'sky', name: 'Sky', tint: 0x7fb6ee },
  { id: 'dusk', name: 'Dusk', tint: 0x9a7fdc },
  { id: 'gold', name: 'Gold', tint: 0xf2c94c, rare: true },
];

export const FINDS = [
  { id: 'pebble', name: 'Smooth Pebble' },
  { id: 'feather', name: 'Blue Feather' },
  { id: 'glowcap', name: 'Glowcap' },
  { id: 'shell', name: 'Spiral Shell' },
  { id: 'star-seed', name: 'Star Seed', rare: true },
];

/** Each season picks the snack, outfit and habitat goal that earn a Trust bonus. */
export const SEASONS = [
  { id: 'spring', name: 'Spring', outfit: 'sunhat', habitat: 'meadow-dawn' },
  { id: 'summer', name: 'Summer', outfit: 'goggles', habitat: 'tidepool' },
  { id: 'autumn', name: 'Autumn', outfit: 'scarf', habitat: 'hearthwood' },
  { id: 'winter', name: 'Winter', outfit: 'cape', habitat: 'starlit-den' },
];
export const SEASON_GOAL_BOND = 12;

/** Season for a date (northern calendar; the window shows it). */
export function seasonFor(date = new Date()) {
  const m = date.getMonth();
  return SEASONS[m === 11 || m < 2 ? 3 : m < 5 ? 0 : m < 8 ? 1 : 2].id;
}
