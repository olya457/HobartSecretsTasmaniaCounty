import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import MainTabs from './MainTabs';

import StoryOpenedScreen from '../screens/StoryOpenedScreen';
import CrosswordScreen from '../screens/CrosswordScreen'; 

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="StoryOpened" component={StoryOpenedScreen} />
      <Stack.Screen name="Crossword" component={CrosswordScreen} /> 
    </Stack.Navigator>
  );
}
