import React from 'react';
import { Provider } from 'react-redux';
import { Reducer } from '@reduxjs/toolkit';
import createAppStore from '../store/createStore';
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer } from '@react-navigation/native';
import { CoreNavigator, ScreenConfig } from '../navigation/CoreNavigator';

/**
 * Props for `CoreAppWrapper`.
 *
 * @typeParam T - Navigation parameter list (screen names and their route params).
 * @typeParam Slices - Object where each key is a slice name and the value is a Redux reducer.
 */
type CoreAppWrapperProps<
    T extends Record<string, object | undefined>,
    Slices extends Record<string, Reducer>
> = {
    /**
     * List of screens for the navigation stack.
     */
    screens: ScreenConfig<T>[];

    /**
     * Object of Redux slice reducers keyed by slice name.
     */
    slices: Slices;

    /**
     * Optional key used for Redux persist storage.
     * @default 'root'
     */
    persistKey?: string;

    /**
     * Optional list of slices to include in persistence.
     */
    whitelist?: (keyof Slices)[];
};

/**
 * Core application wrapper that sets up:
 * - Redux store with passed slices
 * - Redux Persist with optional whitelisting
 * - Navigation container with typed stack navigator
 *
 * Use this as the root wrapper of your app to bootstrap state and navigation.
 *
/**
 * Core application wrapper that sets up:
 * - Redux store with passed slices
 * - Redux Persist with optional whitelisting
 * - Navigation container with typed stack navigator
 *
 * Use this as the root wrapper of your app to bootstrap state and navigation.
 *
 * @example
 * ```tsx
 * import { CoreAppWrapper } from 'rn-core-lib';
 * import { screens, slices, persistKey, whitelist, AppStackParamList } from './src/core-app.config';
 * 
 * export default function App() {
 *   return (
 *     <CoreAppWrapper<AppStackParamList, typeof slices>
 *       screens={screens}
 *       slices={slices}
 *       persistKey={persistKey}
 *       whitelist={whitelist}
 *     />
 *   );
 * }
 * 
 * // core-app.config.ts
 * 
 * import { ScreenConfig } from 'rn-core-lib';
 * import HomeScreen from './screens/home/HomeScreen';
 * import ProfileScreen from './screens/profile/ProfileScreen';
 * import { authSlice } from './store/slices';
 * 
 * export type AppStackParamList = {
 *   Home: undefined;
 *   Profile: undefined;
 * };
 * 
 * export const screens: ScreenConfig<AppStackParamList>[] = [
 *   { name: 'Home', component: HomeScreen },
 *   { name: 'Profile', component: ProfileScreen },
 * ];
 * 
 * export const slices = {
 *   auth: authSlice,
 * };
 * 
 * export const persistKey = 'root';
 * 
 * export const whitelist: (keyof typeof slices)[] = ['auth'];
 * ```
 *
 * @typeParam T - Navigation parameter list (screen name to param object).
 * @typeParam Slices - Redux slice reducers keyed by name.
 */
export const CoreAppWrapper = <
    T extends Record<string, object | undefined>,
    Slices extends Record<string, Reducer>
>({
    screens,
    slices,
    persistKey = 'root',
    whitelist = [],
}: CoreAppWrapperProps<T, Slices>) => {
    const { store, persistor } = createAppStore({
        slices,
        persistKey,
        whitelist,
    });

    return (
        <Provider store={store}>
            <PersistGate persistor={persistor}>
                <NavigationContainer>
                    <CoreNavigator<T> screens={screens} />
                </NavigationContainer>
            </PersistGate>
        </Provider>
    );
};
