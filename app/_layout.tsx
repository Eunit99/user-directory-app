import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: 'UserList',
};

export default function RootLayout() {

  const colorScheme = useColorScheme();

  return (

    <>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

        <Stack
          screenOptions={{
            headerShown: false
          }}>
          <Stack.Screen name="UserList" options={{
            title: "User Directory",
            headerShown: false,
          }} />
          <Stack.Screen name="UserDetail" options={{
            title: "User Details",
            headerShown: false,
          }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </>
  );
}
