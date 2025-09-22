/**
 * Core library exports: storage, navigation, store, and hooks.
 * Provides building blocks to integrate core functionalities in your app.
 */

/**
 * Storage abstraction using MMKV.
 * Exported storage instance for persisting key/value data efficiently.
 *
 * @remarks
 * This uses MMKV under the hood. Use it to store small persistent data.
 */
export { mmkvStorage } from './storage/mmkv';

/**
 * Type definition for configuration of a screen in navigation stack.
 * Defines a screen name, component, and optional navigation options.
 *
 * @typeParam T - The param list type mapping screen names to their route params.
 */
export type { ScreenConfig } from './navigation/CoreNavigator';

/**
 * Wrapper component for setting up core providers such as Redux store,
 * persisted storage, and navigation context.
 *
 * Use this to wrap your application root so all core services are available.
 *
 * @example
 * ```tsx
 * import { CoreAppWrapper } from 'rn-core-lib';
 * import { CoreNavigator } from 'rn-core-lib';
 * import { HomeScreen, ProfileScreen } from './screens';
 *
 * const screens = [
 *   { name: 'Home', component: HomeScreen },
 *   { name: 'Profile', component: ProfileScreen }
 * ];
 *
 * const App = () => (
 *   <CoreAppWrapper>
 *     <CoreNavigator screens={screens} />
 *   </CoreAppWrapper>
 * );
 * ```
 */
export { CoreAppWrapper } from './wrapper/CoreAppWrapper';

/**
 * Component that creates a navigation stack given a list of screen configurations.
 *
 * @typeParam T - The type mapping screen names to their params. Must extend a record of screen names to param objects or undefined.
 *
 * @param screens - Array of screen configurations: each has name, component, optional screen options.
 * @param withContainer - Whether to wrap with NavigationContainer. Default is `true`.
 *
 * @example
 * ```ts
 * type AppStackParamList = {
 *   Home: undefined;
 *   Profile: { userId: string };
 * };
 * const screens: ScreenConfig<AppStackParamList>[] = [
 *   { name: 'Home', component: HomeScreen },
 *   { name: 'Profile', component: ProfileScreen }
 * ];
 *
 * <CoreNavigator<AppStackParamList> screens={screens} />
 * ```
 */
export { CoreNavigator } from './navigation/CoreNavigator';

/**
 * Function to create the app’s Redux store (and possibly its persistor or any other middleware).
 *
 * Call this to get a configured store for the core features.
 *
 * @returns The Redux store instance (and any accompanying helpers if implemented, e.g., persistor).
 *
 * @example
 * ```ts
 * import { createAppStore } from 'rn-core-lib';
 * const { store, persistor } = createAppStore();
 * ```
 */
export { default as createAppStore } from './store/createStore';

/**
 * Hooks to access typed navigation and route objects.
 *
 * - `useCoreNavigation<T>()` gives you a navigation prop typed with your stack param list
 * - `useCoreRoute<T, K>()` gives you the current route, typed with the matching route params
 *
 * @typeParam T - The navigation param list type for your app.
 * @typeParam K - (for `useCoreRoute`) the specific route name key you expect.
 *
 * @example
 * ```ts
 * import { useCoreNavigation, useCoreRoute } from 'rn-core-lib';
 *
 * type AppParams = {
 *   Home: undefined;
 *   Profile: { userId: string };
 * };
 *
 * const navigation = useCoreNavigation<AppParams>();
 * navigation.navigate('Profile', { userId: 'abc' });
 *
 * const route = useCoreRoute<AppParams, 'Profile'>();
 * console.log(route.params.userId); // typed as string
 * ```
 */
export { useCoreNavigation, useCoreRoute } from './navigation/useCoreNavigation';
