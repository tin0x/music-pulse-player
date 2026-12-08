import { translations } from '@shared/constants/lang';
import { describe, expect, test } from 'vitest';
import { getTranslate } from './getTranslate';

describe('getTranslate', () => {
  test.each([
    ['en', translations['en']],
    ['ua', translations['ua']],
    [undefined, translations['en']],
  ] as const)('returns translations for key %s', (key, expected) => {
    expect(getTranslate(key)).toEqual(expected);
  });
});
