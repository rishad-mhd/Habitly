import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { HomeScreen } from '../features/habits/components/HomeScreen';
import { HabitFormScreen } from '../features/habits/components/HabitFormScreen';
import { SettingsScreen } from '../features/habits/components/SettingsScreen';
import { useTheme } from '../theme/ThemeContext';
import { Habit } from '../features/habits/types';

export type RootStackParamList = {
  Home: undefined;
  HabitForm: { habit?: Habit };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.background,
          },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Habitly' }}
        />
        <Stack.Screen
          name="HabitForm"
          component={HabitFormScreen}
          options={({ route }) => ({
            title: route.params?.habit ? 'Edit Habit' : 'New Habit',
          })}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
