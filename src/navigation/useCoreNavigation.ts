import { useNavigation, useRoute } from '@react-navigation/native';
import {
    NativeStackNavigationProp,
    NativeStackScreenProps,
} from '@react-navigation/native-stack';

/**
 * A strongly-typed wrapper around React Navigation's `useNavigation` hook.
 *
 * @typeParam T - The full navigation parameter list (i.e., `AppStackParamList`).
 *
 * @returns A type-safe navigation object for accessing stack navigation methods like `.navigate()`, `.goBack()`, etc.
 *
 * @example
 * ```tsx
 * const navigation = useCoreNavigation<AppStackParamList>();
 * navigation.navigate('Profile');
 * ```
 */
export const useCoreNavigation = <
    T extends Record<string, object | undefined>
>() => {
    return useNavigation<NativeStackNavigationProp<T>>();
};

/**
 * A strongly-typed wrapper around React Navigation's `useRoute` hook.
 *
 * @typeParam T - The full navigation parameter list (i.e., `AppStackParamList`).
 * @typeParam K - The specific screen name you are accessing the route for.
 *
 * @returns The current route object with full type safety for params.
 *
 * @example
 * ```tsx
 * const route = useCoreRoute<AppStackParamList, 'Profile'>();
 * const { userId } = route.params;
 * ```
 */
export const useCoreRoute = <
    T extends Record<string, object | undefined>,
    K extends keyof T
>() => {
    return useRoute<NativeStackScreenProps<T, K>['route']>();
};
