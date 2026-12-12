import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { sendPasswordResetEmail, signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { authMessage, useSession } from '../context/SessionContext';
import { saveUserProfile } from '../context/userProfile';
import { useSaved } from '../context/SavedContext';
import { useReviewCount } from '../context/ReviewsContext';
import { Button, Header, IconButton, Page, colors, styles } from '../components/Design';

function Setting({ icon, title, onPress, disabled }) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress} style={profileStyles.setting}>
    <Ionicons name={icon} size={22} color={colors.accent} />
    <Text style={[styles.cardTitle, styles.fill]}>{title}</Text>
    <Ionicons name="chevron-forward" size={18} color={colors.muted} />
  </TouchableOpacity>;
}

export default function ProfileScreen() {
  const { user } = useSession();
  const { savedPlaces, loading, error } = useSaved();
  const reviewCount = useReviewCount(user.uid);
  const [name, setName] = useState(user.displayName || '');
  const [displayName, setDisplayName] = useState(user.displayName || 'PhotoSpot member');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const initials = displayName.split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join('').toUpperCase();

  function editName() {
    setName(displayName);
    setEditing(true);
  }

  async function accountAction(action) {
    if (busy) return;
    setBusy(true);
    try {
      await action();
    } catch (failure) {
      Alert.alert('Account request failed', authMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  return <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <Page tab>
    <Header title="Profile" action={<IconButton icon="create-outline" label="Edit account details" onPress={editName} disabled={busy} />} />
    <View style={profileStyles.identity}>
      <View style={profileStyles.avatar}><Text style={profileStyles.initials}>{initials}</Text></View>
      <Text style={styles.sectionHeading}>{displayName}</Text>
      <Text style={styles.body}>{user.email}</Text>
    </View>
    <View style={profileStyles.stats}>
      <TouchableOpacity accessibilityRole="button" onPress={() => router.navigate('/saved')} style={profileStyles.stat}>
        <Text style={profileStyles.number}>{loading || error ? '—' : savedPlaces.length}</Text>
        <Text style={styles.muted}>Saved</Text>
      </TouchableOpacity>
      <View style={profileStyles.stat}>
        <Text style={profileStyles.number}>{reviewCount ?? '—'}</Text>
        <Text style={styles.muted}>Reviews</Text>
      </View>
    </View>
    <Text style={styles.sectionHeading}>Settings</Text>
    <View style={profileStyles.settings}>
      <Setting icon="person-outline" title="Account details" onPress={editName} disabled={busy} />
      {editing && <View style={styles.panel}>
        <Text style={styles.cardTitle}>Display name</Text>
        <TextInput accessibilityLabel="Display name" style={[styles.input, profileStyles.nameInput]} value={name}
          onChangeText={setName} autoCapitalize="words" maxLength={80} editable={!busy} />
        <View style={styles.row}>
          <Button title="Cancel" secondary onPress={() => setEditing(false)} disabled={busy} />
          <Button title="Save name" style={styles.fill} disabled={busy || !name.trim()} onPress={() => accountAction(async () => {
            await saveUserProfile(user, name.trim());
            setDisplayName(name.trim());
            setEditing(false);
          })} />
        </View>
      </View>}
      <Setting icon="shield-checkmark-outline" title="Reset password" disabled={busy || !user.email}
        onPress={() => accountAction(async () => {
          await sendPasswordResetEmail(auth, user.email);
          Alert.alert('Check your email', 'Follow the reset link to change your password.');
        })} />
      <Setting icon="help-circle-outline" title="Help & about" onPress={() => Alert.alert(
        'About PhotoSpot', 'Discover photography locations around Sydney and NSW. Save spots to your account, or use Camera to capture or preview your photos.'
      )} />
    </View>
    <Button title="Log Out" icon="log-out-outline" secondary disabled={busy} onPress={() => accountAction(() => signOut(auth))} />
    {busy && <ActivityIndicator color={colors.accent} accessibilityLabel="Working on your account" />}
    <Text style={styles.muted}>PhotoSpot 1.0</Text>
    </Page>
  </KeyboardAvoidingView>;
}

const profileStyles = StyleSheet.create({
  identity: { alignItems: 'center', gap: 9, marginBottom: 4 },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.card, borderColor: colors.border,
    borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  initials: { color: colors.accent, fontSize: 29, fontWeight: '800' },
  stats: { flexDirection: 'row', borderRadius: 18, backgroundColor: colors.card, padding: 6 },
  stat: { flex: 1, alignItems: 'center', padding: 10 },
  number: { color: colors.accent, fontSize: 28, fontWeight: '800' },
  settings: { backgroundColor: colors.card, borderRadius: 18, overflow: 'hidden', paddingVertical: 6 },
  setting: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 14, minHeight: 49 },
  nameInput: { backgroundColor: colors.secondary, borderColor: colors.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12 },
});
