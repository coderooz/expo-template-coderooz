/**@format
 * @coderooz
 * @author (Ranit Saha) <coderooz.dev@gmail.com>
 * @filePath src/navigation/AppNavigation.tsx
 * @accessPath @/navigation/AppNavigation
 * @description Main app stack. Every `src/screens/**<Name>Screen.tsx` file is
 *              registered automatically by `npm run nav:sync` (see
 *              `@/navigation/screens.generated`). Do not register screens here.
 * @created 2025-11-21
 * @lastModified 2026-01-14
 * @version 1.1.0 - Auto-register screens from src/screens via screens.generated.
 */

import { createStackNavigator } from '@react-navigation/stack';
import HeaderComponent from '@/components/Header';
import { appScreens } from '@/navigation/screens.generated';

const Stack = createStackNavigator();

/**
 * AppNavigationContainer
 * ----------------------
 * The container that stores the navigation stack of the major pages of the application.
 * Screens are discovered from `src/screens/**<Name>Screen.tsx` and injected by
 * `scripts/generate-navigation.js` into `screens.generated.tsx`.
 *
 * @returns React.ReactNode
 */

export default function AppNavigationContainer() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: (props) => <HeaderComponent {...props} />,
      }}
    >
      {appScreens.map((screen) => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          component={screen.component}
          options={{ title: screen.title }}
        />
      ))}
    </Stack.Navigator>
  );
}
