/** The sign-off under an empty Review screen. "oyasumi" (good night) only
 *  fits the evening; the rest of the day gets "otsukare" (good work). Night
 *  runs to 4:00, when the next study day starts. */
export function isNight(now: Date = new Date()): boolean {
  const h = now.getHours();
  return h >= 18 || h < 4;
}

/** Start screen, nothing due and nothing new to learn. */
export function nothingDueLine(now?: Date): string {
  return isNight(now) ? 'Nothing due · oyasumi' : 'Nothing due · otsukare';
}

/** Finished screen, nothing more to review or learn. */
export function nothingLeftLine(now?: Date): string {
  return isNight(now) ? 'Nothing left tonight · oyasumi' : 'Nothing left today · otsukare';
}
