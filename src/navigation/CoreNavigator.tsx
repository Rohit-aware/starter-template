import React from "react";
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from "@react-navigation/native-stack";

/**
 * Configuration for a single screen in the navigation stack.
 *
 * @typeParam T - The full navigation parameter list (i.e., `AppStackParamList`).
 */
export type ScreenConfig<T extends Record<string, object | undefined>> = {
  /**
   * Name of the screen (must match a key in the param list).
   */
  name: keyof T;

  /**
   * The screen component to render.
   */
  component: React.ComponentType<any>;

  /**
   * Optional navigation options (e.g., title, header config).
   */
  options?: NativeStackNavigationOptions;
};

/**
 * Props for the `CoreNavigator` component.
 *
 * @typeParam T - The navigation parameter list (e.g., `AppStackParamList`).
 */
type CoreNavigatorProps<T extends Record<string, object | undefined>> = {
  /**
   * Array of screen configurations to register with the navigator.
   */
  screens: ScreenConfig<T>[];
};

/**
 * A reusable, type-safe wrapper around `createNativeStackNavigator`.
 *
 * @remarks
 * - Intended for internal use in `rn-core-lib`-based apps.
 * - Automatically disables headers (`headerShown: false`).
 * - Ensures navigation is typed based on the given param list.
 *
 * @typeParam T - The navigation parameter list (e.g., `AppStackParamList`).
 *
 * @example
 * ```tsx
 * const screens = [
 *   { name: 'Home', component: HomeScreen },
 *   { name: 'Profile', component: ProfileScreen },
 * ];
 *
 * <CoreNavigator<AppStackParamList> screens={screens} />
 * ```
 */
export const CoreNavigator = <
  T extends Record<string, object | undefined> = Record<string, object | undefined>
>({
  screens,
}: CoreNavigatorProps<T>) => {
  const Stack = createNativeStackNavigator<T>();

  const content = (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {screens.map(({ name, component, options }) => (
        <Stack.Screen
          key={String(name)}
          name={name}
          component={component}
          options={options}
        />
      ))}
    </Stack.Navigator>
  );

  return content;
};
