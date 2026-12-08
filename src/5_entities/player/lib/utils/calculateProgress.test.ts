import { calculateProgress } from '@entities/player/lib/utils/calculateProgress'
import { expect, test } from 'vitest';

test('calculateProgress', () => {
  const totalSeconds = 120;
  const currentSeconds = 30;

	expect(calculateProgress(currentSeconds, totalSeconds)).toBe(25)
});
