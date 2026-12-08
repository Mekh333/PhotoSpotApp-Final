
import React, { useEffect, useState } from 'react';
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
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, editorialFont } from '../components/Design';

import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { authMessage, useSession } from '../context/SessionContext';
import { saveUserProfile } from '../context/userProfile';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { user, setRegistering } = useSession();
  const account = user;
  const [returnToLogin, setReturnToLogin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (returnToLogin && !account) router.replace('/login');
  }, [returnToLogin, account]);

  const handleRegister = async () => {
    if (busy || !auth) return;
    if (!name.trim() || (!account && (!email.trim() || !password || !confirmPassword))) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (!account && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!account && password.length < 8) {
      Alert.alert('Invalid Password', 'Use at least 8 characters.');
      return;
    }

    if (!account && password !== confirmPassword) {
      Alert.alert('Passwords do not match', 'Enter the same password in both fields.');
      return;
    }

    setBusy(true);
    setRegistering(true);
    let profileUser = auth.currentUser;
    try {
      if (!profileUser) {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        profileUser = credential.user;
        setPassword('');
        setConfirmPassword('');
      }
      await saveUserProfile(profileUser, name.trim());
    } catch (error) {
      Alert.alert(profileUser ? 'Could not save your profile' : 'Could not create your account', authMessage(error));
    } finally {
      setBusy(false);
      setRegistering(false);
    }
  };

  async function goToLogin() {
    if (busy) return;
    if (!account) {
      if (router.canGoBack()) router.back();
      else router.replace('/login');
      return;
    }

    setBusy(true);
    try {
      await signOut(auth);
      setReturnToLogin(true);
    } catch (error) {
      Alert.alert('Could not sign out', authMessage(error));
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
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            disabled={busy}
            onPress={goToLogin}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={colors.ink}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>{account ? 'Finish Profile' : 'Sign Up'}</Text>
        </View>

        {/* PhotoSpot Branding */}
        <View style={styles.brand}>
          <View style={styles.logoCircle}>
            <Ionicons
              name="camera-outline"
              size={24}
              color={colors.ink}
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
        <Text style={styles.label}>Full name</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="person-outline"
            size={19}
            color={colors.muted}
          />
          <TextInput
            style={styles.input}
            placeholder="Your full name"
            placeholderTextColor={colors.muted}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            maxLength={80}
            editable={!busy}
          />
        </View>

        {!account && <>
        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="mail-outline"
            size={19}
            color={colors.muted}
          />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
            editable={!busy}
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={19}
            color={colors.muted}
          />
          <TextInput
            style={styles.input}
            placeholder="Create a password"
            placeholderTextColor={colors.muted}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            autoComplete="new-password"
            editable={!busy}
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

        <Text style={styles.passwordHint}>
          Use at least 8 characters.
        </Text>

        <Text style={styles.label}>Confirm password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={19} color={colors.muted} />
          <TextInput
            style={styles.input}
            placeholder="Re-enter your password"
            placeholderTextColor={colors.muted}
            secureTextEntry={!showPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            autoComplete="new-password"
            editable={!busy}
          />
        </View>
        </>}

        {account && <Text style={styles.subtitle}>Finish setting up your profile for {account.email}.</Text>}
        {!auth && <Text style={styles.subtitle}>Firebase is not configured. Set the project values and restart PhotoSpot.</Text>}

        {/* Register Button */}
        <TouchableOpacity
          style={styles.registerButton}
          disabled={busy || !auth} onPress={handleRegister}
        >
          {busy ? <ActivityIndicator color={colors.onAccent} /> : (
            <Text style={styles.registerText}>{account ? 'Save Profile' : 'Register'}</Text>
          )}
        </TouchableOpacity>



        {/* Bottom Sign In */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            {!account && 'Already have an account? '}
          </Text>

          <TouchableOpacity
            disabled={busy}
            onPress={goToLogin}
          >
            <Text style={styles.signInLink}>
              {account ? 'Sign Out' : 'Sign In'}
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
    backgroundColor: colors.canvas,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 470,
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
    color: colors.ink,
    fontSize: 23,
    fontWeight: 'bold',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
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
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 19,
    marginBottom: 25,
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
  passwordHint: {
    color: colors.muted,
    fontSize: 11,
    marginTop: -7,
    marginBottom: 20,
  },
  registerButton: {
    backgroundColor: colors.accent,
    minHeight: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    color: colors.onAccent,
    fontSize: 14,
    fontWeight: 'bold',
  },
  terms: {
    color: colors.muted,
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
    color: colors.muted,
    fontSize: 14,
  },
  signInLink: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
