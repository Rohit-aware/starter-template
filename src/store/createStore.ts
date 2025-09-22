import { mmkvStorage } from '../storage/mmkv';
import { PersistedReducer } from './store-utils';
import { TypedUseSelectorHook, useDispatch, useSelector, } from 'react-redux';
import { configureStore, combineReducers, Reducer, } from '@reduxjs/toolkit';
import { persistReducer, persistStore, PersistConfig, } from 'redux-persist';

/**
 * Configuration object for `createAppStore`.
 *
 * @typeParam Slices - Object mapping slice names to their reducers.
 */
type StoreConfig<Slices extends Record<string, Reducer>> = {
  /**
   * Map of slice names to their reducers.
   */
  slices: Slices;

  /**
   * Optional list of slice names to include in persisted storage.
   */
  whitelist?: (keyof Slices)[];

  /**
   * Optional key used for redux-persist storage.
   * @default 'root'
   */
  persistKey?: string;
};

/**
 * Creates a fully configured Redux store with:
 * - Slice reducers
 * - MMKV persistence
 * - Typed hooks for useDispatch and useSelector
 *
 * Also returns `persistor` for use with `PersistGate`.
 *
 * @typeParam Slices - Object mapping slice names to reducers.
 *
 * @example
 * ```ts
 * const { store, persistor, createHooks } = createAppStore({
 *   slices: {
 *     auth: authReducer,
 *     settings: settingsReducer,
 *   },
 *   whitelist: ['auth'],
 *   persistKey: 'myApp',
 * });
 *
 * const { useAppSelector, useAppDispatch } = createHooks();
 * ```
 */
const createAppStore = <Slices extends Record<string, Reducer>>({
  slices,
  whitelist = [],
  persistKey = 'root',
}: StoreConfig<Slices>) => {
  const rootReducer = combineReducers(slices);

  const persistConfig: PersistConfig<any> = {
    key: persistKey,
    storage: mmkvStorage,
    whitelist: whitelist as string[],
  };

  const persistedReducer = persistReducer(
    persistConfig,
    rootReducer as PersistedReducer<Slices>
  );

  const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: false,
      }),
  });

  const persistor = persistStore(store);

  type RootState = ReturnType<typeof rootReducer>;
  type AppDispatch = typeof store.dispatch;

  return {
    /**
     * Configured Redux store instance.
     */
    store,

    /**
     * Persistor instance for `redux-persist`.
     */
    persistor,

    /**
     * Combined root reducer (non-persisted).
     */
    rootReducer,

    /**
     * Factory for typed hooks `useAppSelector` and `useAppDispatch`.
     * Call this once and export/use the returned hooks in your app.
     */
    createHooks: () => {
      const useAppDispatch: () => AppDispatch = useDispatch;
      const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
      return { useAppDispatch, useAppSelector };
    },
  };
};

export default createAppStore;
