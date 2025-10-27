import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function LoginScreen() {
  const handleGoogleLogin = () => {
    Alert.alert('Google Sign-In', 'This will trigger Appwrite OAuth2 flow.');
  };

  return (
    <SafeAreaView className="flex-1 bg-mailvac-blue">
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../../assets/logo1.png')}
        className="flex-1"
        resizeMode="cover"
      >
        <View className="absolute inset-0 bg-mailvac-blue/40" />
        <View className="flex-1 justify-center items-center px-6">
          <View className="bg-white/95 p-6 rounded-2xl w-11/12 max-w-md shadow-lg">
            <Text className="text-2xl font-bold mb-2 text-mailvac-text text-center">
              Welcome to MailVac
            </Text>
            <Text className="text-sm text-mailvac-text/70 mb-6 text-center">
              Clean your inbox faster — preview, bulk-archive, and unsubscribe with one tap.
            </Text>

            <TouchableOpacity
              onPress={handleGoogleLogin}
              className="bg-mailvac-accent px-6 py-3 rounded-full mb-3 shadow"
              activeOpacity={0.9}
            >
              <Text className="text-mailvac-white text-center font-semibold">
                Continue with Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity className="border border-mailvac-accent px-6 py-3 rounded-full">
              <Text className="text-mailvac-accent text-center font-semibold">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          <Text className="text-xs text-mailvac-white/85 mt-6 text-center px-4">
            By continuing you agree to our Terms of Service and Privacy Policy.
          </Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
