import UserDetailScreen from '@/src/screens/UserDetailScreen';
import UserListScreen from '@/src/screens/UserListScreen';
import { RootStackParamList } from '@/src/types/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';



const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="UserList"
          component={UserListScreen}
          options={{ title: 'User Directory' }}
        />
        <Stack.Screen
          name="UserDetail"
          component={UserDetailScreen}
          options={{ title: 'User Details' }}
        />
      </Stack.Navigator>
  );
};

export default AppNavigator;