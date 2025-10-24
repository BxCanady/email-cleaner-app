import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Welcome back to Email Cleaner</Text>

      {/* Email Input */}
      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="hello@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#9CA3AF"
      />

      {/* Password Input */}
      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.inputSmallMargin}
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#9CA3AF"
      />
      <Text style={styles.forgot}>Forgot Password?</Text>

      {/* Keep Me Signed In */}
      <TouchableOpacity
        style={styles.checkboxRow}
        onPress={() => setKeepSignedIn(!keepSignedIn)}
      >
        <View
          style={[
            styles.checkbox,
            keepSignedIn ? styles.checkboxChecked : styles.checkboxUnchecked,
          ]}
        />
        <Text style={styles.checkboxLabel}>Keep me signed in</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      {/* Google Login */}
      <Text style={styles.orText}>or sign in with</Text>
      <TouchableOpacity style={styles.googleButton}>
        <Text style={styles.googleButtonText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Create Account */}
      <Text style={styles.createAccount}>Create an account</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24, // px-6 ~ 24
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24, // text-2xl
    fontWeight: '700',
    marginBottom: 8,
    color: '#1F2937', // gray-800
  },
  subtitle: {
    fontSize: 16, // text-base
    color: '#6B7280', // gray-500
    marginBottom: 24,
  },
  label: {
    fontSize: 14, // text-sm
    color: '#4B5563', // gray-600
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB', // gray-300
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16,
    color: '#111827',
  },
  inputSmallMargin: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 8,
    color: '#111827',
  },
  forgot: {
    fontSize: 12, // text-xs
    color: '#3B82F6', // blue-500
    marginBottom: 16,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    width: 16,
    height: 16,
    marginRight: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  checkboxChecked: {
    backgroundColor: '#3B82F6',
  },
  checkboxUnchecked: {
    backgroundColor: '#FFFFFF',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151', // gray-700
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  loginButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  orText: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 8,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 24,
  },
  googleButtonText: {
    color: '#374151',
    fontWeight: '500',
  },
  createAccount: {
    textAlign: 'center',
    color: '#3B82F6',
  },
});
