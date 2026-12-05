import { isNight, nothingDueLine, nothingLeftLine } from '../restLine';

const at = (hour: number, minute = 0) => new Date(2026, 11, 5, hour, minute);

it('says good night only in the evening and before the study day starts', () => {
  expect(isNight(at(18))).toBe(true);
  expect(isNight(at(23, 59))).toBe(true);
  expect(isNight(at(3, 59))).toBe(true);
  expect(isNight(at(4))).toBe(false);
  expect(isNight(at(12, 40))).toBe(false);
  expect(isNight(at(17, 59))).toBe(false);
});

it('fits the sign-off to the hour', () => {
  expect(nothingDueLine(at(12))).toBe('Nothing due · otsukare');
  expect(nothingDueLine(at(22))).toBe('Nothing due · oyasumi');
  expect(nothingLeftLine(at(12))).toBe('Nothing left today · otsukare');
  expect(nothingLeftLine(at(22))).toBe('Nothing left tonight · oyasumi');
});
