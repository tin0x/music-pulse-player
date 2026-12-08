import { formatDate } from '@shared/lib/utils/ui/formatDate';
import { expect, test } from 'vitest';

test('formatDate', () => {
  const date = '2026-08-25';

  expect(formatDate(date)).toBe('August 25, 2026 at 3 AM');
});
