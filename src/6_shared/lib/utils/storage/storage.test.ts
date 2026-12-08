import { load } from '@shared/lib/utils/storage/load';
import { remove } from '@shared/lib/utils/storage/remove';
import { save } from '@shared/lib/utils/storage/save';
import { describe, expect, test } from 'vitest';

describe('test utilities for local storage', () => {
  const data = { language: 'en', theme: 'dark' };

  test('loads data from local storage', () => {
    save('user', data);
    expect(load('user')).toEqual(data);
  });

  test('stores data in local storage', () => {
    save('user', data);
    expect(localStorage.getItem('user')).toBe(JSON.stringify(data));
  });

  test('removes data from local storage', () => {
    save('user', data);
    remove('user');
    expect(localStorage.getItem('user')).toBeNull();
  });
});
