import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Auth Screens
import { LoginScreen } from '../screens/LoginScreen';
import { PhoneSignupScreen } from '../screens/PhoneSignupScreen';
import { PhoneVerificationScreen } from '../screens/PhoneVerificationScreen';
import { DogProfileSetupScreen } from '../screens/DogProfileSetupScreen';

// App Screens
import { MapScreen } from '../screens/MapScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { PlaceDetailsScreen } from '../screens/PlaceDetailsScreen';
import { MyDogsScreen } from '../screens/MyDogsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AddOpinionScreen } from '../screens/AddOpinionScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export type RootStackParamList = {
  Login: undefined;
  PhoneSignup: undefined;
  PhoneVerification: { phone: string; verificationId: string };
  DogSetup: undefined;
  MainApp: undefined;
};

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="PhoneSignup" component={PhoneSignupScreen} />
      <Stack.Screen name="PhoneVerification" component={PhoneVerificationScreen} />
      <Stack.Screen name="DogSetup" component={DogProfileSetupScreen} />
    </Stack.Navigator>
  );
};

// Placeholder screens for main app
// These are now imported from screens above

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        animationEnabled: true,
        headerStyle: {
          backgroundColor: '#FFF',
          elevation: 2,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: 'bold',
          color: '#333',
        },
        headerTintColor: '#FF6B6B',
      }}>
      {/* Tab Navigation Stack */}
      <Stack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      {/* Detail Screens */}
      <Stack.Screen
        name="PlaceDetails"
        component={PlaceDetailsScreen}
        options={{ title: 'Place Details' }}
      />
      <Stack.Screen
        name="AddOpinion"
        component={AddOpinionScreen}
        options={{ title: 'Add Review', headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export type AppStackParamList = {
  MainTabs: undefined;
  PlaceDetails: { placeId: string };
  AddOpinion: { placeId: string; placeName: string };
};

export type TabParamList = {
  Map: undefined;
  Search: undefined;
  Dogs: undefined;
  Profile: undefined;
};

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName = 'map';
          if (route.name === 'Map') iconName = 'map';
          else if (route.name === 'Search') iconName = 'magnify';
          else if (route.name === 'Dogs') iconName = 'dog';
          else if (route.name === 'Profile') iconName = 'account';

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#999',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#FFF',
          elevation: 2,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: 'bold',
          color: '#333',
        },
      })}>
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ title: 'Map', headerShown: false }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: 'Search', headerShown: false }}
      />
      <Tab.Screen
        name="Dogs"
        component={MyDogsScreen}
        options={{ title: 'My Dogs', headerShown: true }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile', headerShown: true }}
      />
    </Tab.Navigator>
  );
};

export const RootNavigator = ({ isAuthenticated }: { isAuthenticated: boolean }) => {
  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
