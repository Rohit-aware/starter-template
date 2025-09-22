import { MMKV } from 'react-native-mmkv';
import type { Storage } from 'redux-persist';

/**
 * Internal MMKV instance used for persistent storage.
 *
 * @remarks
 * - The `id` identifies this particular MMKV storage instance.
 * - The `encryptionKey` ensures data at rest is encrypted.
 */
const mmkv = new MMKV({
  id: 'core-store',
  encryptionKey: 'secure-core-key',
});

/**
 * MMKV-powered implementation of the Redux Persist `Storage` interface.
 *
 * @remarks
 * This adapter connects `react-native-mmkv` with `redux-persist`, enabling
 * high-performance, encrypted persistence of your Redux state.
 *
 * @example
 * ```ts
 * import { mmkvStorage } from './storage/mmkv';
 *
 * const persistConfig = {
 *   key: 'root',
 *   storage: mmkvStorage,
 *   whitelist: ['auth'],
 * };
 * ```
 */
export const mmkvStorage: Storage = {
  /**
   * Stores a key/value pair in MMKV.
   *
   * @param key - The key to store.
   * @param value - The stringified value to store.
   * @returns A resolved promise to comply with `redux-persist` expectations.
   */
  setItem: (key, value) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },

  /**
   * Retrieves a value for the given key.
   *
   * @param key - The key to retrieve.
   * @returns A resolved promise with the stored string or `null` if not found.
   */
  getItem: (key) => {
    const value = mmkv.getString(key);
    return Promise.resolve(value ?? null);
  },

  /**
   * Removes the value associated with the given key.
   *
   * @param key - The key to remove.
   * @returns A resolved promise after deletion.
   */
  removeItem: (key) => {
    mmkv.delete(key);
    return Promise.resolve();
  },
};
