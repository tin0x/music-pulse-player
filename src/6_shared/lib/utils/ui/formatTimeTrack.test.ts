import { formatTimeTrack } from '@shared/lib/utils/ui/formatTimeTrack';
import { expect, test } from 'vitest';

test('format the time track', () => {
  const seconds = 260;
  expect(formatTimeTrack(seconds)).toBe('04:20');
});


