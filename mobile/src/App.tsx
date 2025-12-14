import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState } from './store';
import { AuthNavigator, AppNavigator } from './navigation';
import { auth } from './config/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { setUser, setLoading } from './store/slices/authSlice';
import { getCurrentUserData } from './services/authService';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      dispatch(setLoading(true));
      try {
        if (user) {
          // User is signed in, fetch their profile
          const userData = await getCurrentUserData(user.uid);
          dispatch(setUser(userData || {
            uid: user.uid,
            email: user.email,
            phone: user.phoneNumber,
            displayName: user.displayName || '',
            photoURL: user.photoURL || '',
            createdAt: new Date(),
          }));
        } else {
          dispatch(setUser(null));
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        dispatch(setUser(null));
      } finally {
        dispatch(setLoading(false));
        setInitializing(false);
      }
    });

    return unsubscribe;
  }, [dispatch]);

  if (initializing || loading) {
    return (
      <View style={styles.splashContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="App" component={AppNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export const App = () => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F5',
  },
});
