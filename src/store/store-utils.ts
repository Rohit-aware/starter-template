import {
    Reducer,
    PreloadedStateShapeFromReducersMapObject,
    StateFromReducersMapObject,
    ReducerFromReducersMapObject,
    ActionFromReducer,
} from '@reduxjs/toolkit';

/**
 * Type representing a Redux reducer that supports persisted state.
 *
 * @typeParam Slices - An object map of Redux slice names to their corresponding reducers.
 *
 * This type infers:
 * - The combined state shape from the provided slice reducers.
 * - The action types derived from all reducers.
 * - Support for partial preloaded state (as used in persisted Redux setups).
 *
 * @example
 * ```ts
 * type Slices = {
 *   auth: typeof authReducer;
 *   user: typeof userReducer;
 * };
 *
 * const rootReducer: PersistedReducer<Slices> = combineReducers({
 *   auth: authReducer,
 *   user: userReducer,
 * });
 * ```
 */
export type PersistedReducer<Slices extends Record<string, Reducer>> = Reducer<
    StateFromReducersMapObject<Slices> | Partial<PreloadedStateShapeFromReducersMapObject<Slices>>,
    ActionFromReducer<ReducerFromReducersMapObject<Slices>>
>;
