
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { router } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { authMessage, useSession } from '../context/SessionContext';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { setRegistering } = useSession();
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (busy || !auth) return;
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Invalid Password', 'Use at least 8 characters.');
      return;
    }

    setBusy(true);
    setRegistering(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(user, { displayName: name.trim() });
    } catch (error) {
      Alert.alert('Could not finish registration', authMessage(error));
    } finally {
      setBusy(false);
      setRegistering(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.replace('/login')}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color="#F1F5F9"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Sign Up</Text>
        </View>

        {/* PhotoSpot Branding */}
        <View style={styles.brand}>
          <View style={styles.logoCircle}>
            <Ionicons
              name="camera-outline"
              size={21}
              color="#F1F5F9"
            />
          </View>
          <Text style={styles.brandName}>PhotoSpot</Text>
        </View>

        {/* Heading */}
        <Text style={styles.heading}>
          Find your perspective.
        </Text>

        <Text style={styles.subtitle}>
          Save inspiring places. Make memories worth keeping.
        </Text>

        {/* Name */}
        <Text style={styles.label}>Name</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="person-outline"
            size={19}
            color="#94A3B8"
          />
          <TextInput
            style={styles.input}
            placeholder="Your full name"
            placeholderTextColor="#94A3B8"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            maxLength={80}
          />
        </View>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="mail-outline"
            size={19}
            color="#94A3B8"
          />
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

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={19}
            color="#94A3B8"
          />
          <TextInput
            style={styles.input}
            placeholder="Create a password"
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

        <Text style={styles.passwordHint}>
          Use at least 8 characters.
        </Text>

        {/* Register Button */}
        <TouchableOpacity
          style={styles.registerButton}
          disabled={busy || !auth} onPress={handleRegister}
        >
          <Text style={styles.registerText}>
            {busy ? 'Creating account…' : 'Register'}
          </Text>
        </TouchableOpacity>



        {/* Bottom Sign In */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Already have an account?{' '}
          </Text>

          <TouchableOpacity
            onPress={() => router.replace('/login')}
          >
            <Text style={styles.signInLink}>
              Sign In
            </Text>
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
    paddingTop: 20,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  backButton: {
    marginRight: 18,
  },
  headerTitle: {
    color: '#F1F5F9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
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
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 25,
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
  passwordHint: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: -7,
    marginBottom: 20,
  },
  registerButton: {
    backgroundColor: '#38BDF8',
    height: 47,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  terms: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 22,
    paddingHorizontal: 10,
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 18,
  },
  bottomText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  signInLink: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
