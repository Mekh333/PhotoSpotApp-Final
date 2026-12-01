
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { router } from 'expo-router';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { authMessage, useSession } from '../context/SessionContext';

export default function LoginScreen() {
  const { setGuest } = useSession();
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleAccountAction(reset = false) {
    if (busy) return;
    const address = email.trim();
    if (!address || (!reset && !password)) {
      Alert.alert('Missing information', reset ? 'Enter your email address.' : 'Enter your email and password.');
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
            <Ionicons name="camera-outline" size={21} color="#F1F5F9" />
          </View>
          <Text style={styles.brandName}>PhotoSpot</Text>
        </View>

        <Text style={styles.heading}>Welcome Back</Text>
        <Text style={styles.subtitle}>Your next great shot is waiting.</Text>

        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={19} color="#94A3B8" />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={19} color="#94A3B8" />
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#94A3B8"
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
              color="#94A3B8"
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
          <Text style={styles.signInText}>{busy ? 'Please wait…' : 'Sign In'}</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.orText}>or</Text>
          <View style={styles.divider} />
        </View>

        <TouchableOpacity
          style={styles.googleButton}
          disabled={busy}
          onPress={() => setGuest(true)}
        >
          <Text style={styles.googleText}>Continue as guest</Text>
        </TouchableOpacity>

        {!auth && <Text style={styles.subtitle}>Guest browsing is available. Firebase setup enables accounts.</Text>}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Don&apos;t have an account?{' '}
          </Text>
          <TouchableOpacity
            disabled={!auth || busy} onPress={() => router.push('/signup')}
          >
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 28,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 34,
  },
  logoCircle: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  brandName: {
    color: '#F1F5F9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  heading: {
    color: '#F1F5F9',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 26,
  },
  label: {
    color: '#CBD5E1',
    fontSize: 12,
    marginBottom: 7,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 11,
    height: 47,
    paddingHorizontal: 13,
    marginBottom: 19,
  },
  input: {
    flex: 1,
    color: '#F1F5F9',
    fontSize: 13,
    marginLeft: 11,
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 24,
  },
  forgotText: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '600',
  },
  signInButton: {
    height: 47,
    backgroundColor: '#38BDF8',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 27,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#1E293B',
  },
  orText: {
    color: '#94A3B8',
    fontSize: 12,
    marginHorizontal: 13,
  },
  googleButton: {
    height: 47,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 11,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleIcon: {
    color: '#F1F5F9',
    fontSize: 19,
    fontWeight: 'bold',
    marginRight: 12,
  },
  googleText: {
    color: '#F1F5F9',
    fontSize: 13,
    fontWeight: '600',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 70,
  },
  bottomText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  signupLink: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
