
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, editorialFont } from '../components/Design';
import { SpotImage } from '../components/SpotTools';
import { places } from '../data/places';

import { router } from 'expo-router';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { authMessage } from '../context/SessionContext';

const coverPlace = places.find(({ id }) => id === '8');

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleAccountAction(reset = false) {
    if (busy || !auth) return;
    const address = email.trim();
    if (!address || (!reset && !password)) {
      Alert.alert('Missing information', reset ? 'Enter your email address.' : 'Enter your email and password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return;
    }
    setBusy(true);
    try {
      if (reset) {
        await sendPasswordResetEmail(auth, address);
        Alert.alert('Check your email', 'If an account exists for this address, you will receive a reset link.');
      } else {
        await signInWithEmailAndPassword(auth, address, password);
      }
    } catch (error) {
      Alert.alert('Account request failed', authMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brand}>
          <View style={styles.logoCircle}>
            <Ionicons name="camera-outline" size={24} color={colors.ink} />
          </View>
          <Text style={styles.brandName}>PhotoSpot</Text>
        </View>

        <SpotImage place={coverPlace} style={styles.cover} accessible={false} />
        <Text style={styles.heading}>Welcome Back</Text>
        <Text style={styles.subtitle}>Your next great shot is waiting.</Text>

        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={19} color={colors.muted} />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={19} color={colors.muted} />
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor={colors.muted}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.forgotContainer}
          disabled={!auth || busy}
          onPress={() => handleAccountAction(true)}
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signInButton}
          disabled={!auth || busy}
          onPress={() => handleAccountAction()}
        >
          {busy ? <ActivityIndicator color={colors.onAccent} /> : <Text style={styles.signInText}>Sign In</Text>}
        </TouchableOpacity>

        {!auth && <Text style={styles.subtitle}>Firebase is not configured. Set the project values and restart PhotoSpot.</Text>}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Don&apos;t have an account?{' '}
          </Text>
          <TouchableOpacity
            disabled={busy} onPress={() => router.push('/signup')}
          >
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  cover: { borderRadius: 22, backgroundColor: colors.secondary, marginBottom: 18 },
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 470,
    paddingTop: 42,
    paddingBottom: 28,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 34,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  brandName: {
    color: colors.ink,
    fontSize: 23,
    fontWeight: 'bold',
  },
  heading: {
    color: colors.ink,
    fontFamily: editorialFont,
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    marginBottom: 26,
  },
  label: {
    color: colors.muted,
    fontSize: 14,
    marginBottom: 7,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    minHeight: 52,
    paddingHorizontal: 13,
    marginBottom: 19,
  },
  input: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    marginLeft: 11,
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 24,
  },
  forgotText: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  signInButton: {
    minHeight: 52,
    backgroundColor: colors.accent,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInText: {
    color: colors.onAccent,
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 24,
  },
  bottomText: {
    color: colors.muted,
    fontSize: 14,
  },
  signupLink: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
