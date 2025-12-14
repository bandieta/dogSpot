import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Button, TextInput as PaperInput } from 'react-native-paper';

interface LoginScreenProps {
  onPhoneLogin: () => void;
  onGoogleLogin: () => void;
  onFacebookLogin: () => void;
  onEmailLogin: () => void;
  loading: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onPhoneLogin,
  onGoogleLogin,
  onFacebookLogin,
  onEmailLogin,
  loading,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>DogSpot</Text>
        <Text style={styles.subtitle}>Discover Dog-Friendly Places</Text>
      </View>

      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#FF6B6B" />
        </View>
      )}

      <View style={styles.buttonsContainer}>
        <Button
          mode="contained"
          onPress={onPhoneLogin}
          style={styles.button}
          disabled={loading}
          buttonColor="#FF6B6B">
          Phone Number
        </Button>

        <Button
          mode="outlined"
          onPress={onGoogleLogin}
          style={styles.button}
          disabled={loading}>
          <Text>Sign in with Google</Text>
        </Button>

        <Button
          mode="outlined"
          onPress={onFacebookLogin}
          style={styles.button}
          disabled={loading}>
          <Text>Sign in with Facebook</Text>
        </Button>

        <Button
          mode="outlined"
          onPress={onEmailLogin}
          style={styles.button}
          disabled={loading}>
          <Text>Sign in with Email</Text>
        </Button>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  loaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  buttonsContainer: {
    gap: 12,
    marginVertical: 40,
  },
  button: {
    paddingVertical: 8,
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
