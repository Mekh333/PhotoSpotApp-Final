import React, { useState } from 'react';
import {
  Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { sendPasswordResetEmail, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { authMessage, useSession } from '../context/SessionContext';
import { useSaved } from '../context/SavedContext';
import { places } from '../data/places';

function MenuItem({ icon, label, onPress, disabled }) {
  return (
    <TouchableOpacity accessibilityRole="button" style={styles.menuItem} disabled={disabled} onPress={onPress}>
      <Ionicons name={icon} size={22} color="#0891B2" />
      <Text style={styles.menuText}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { user, setGuest } = useSession();
  const { savedPlaces, loading, error } = useSaved();
  const [name, setName] = useState(user?.displayName || '');
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName);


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

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: 20, paddingBottom: 28, width: '100%', maxWidth: 720, alignSelf: 'center' }]}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>My Profile</Text>
        <Text style={styles.subtitle}>Your account and favourite photography spots</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}><Ionicons name="person" size={42} color="#FFFFFF" /></View>
          <Text style={styles.name}>{user ? displayName || 'PhotoSpot member' : 'Guest explorer'}</Text>
          <Text style={styles.member}>{user?.email || 'Bookmarks are stored on this device.'}</Text>
        </View>

        <View style={styles.statsCard}>
          <TouchableOpacity style={styles.stat} accessibilityRole="button" onPress={() => router.navigate('/explore')}>
            <Ionicons name="compass-outline" size={25} color="#0891B2" />
            <Text style={styles.statValue}>{places.length}</Text>
            <Text style={styles.statLabel}>Discover spots</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity style={styles.stat} accessibilityRole="button" onPress={() => router.navigate('/saved')}>
            <Ionicons name="bookmark-outline" size={25} color="#0891B2" />
            <Text style={styles.statValue}>{loading || error ? '—' : savedPlaces.length}</Text>
            <Text style={styles.statLabel}>Saved spots</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        {user ? (
          <>
            {editing ? (
              <View>
                <TextInput style={styles.menuItem} accessibilityLabel="Display name" placeholder="Display name"
                  value={name} onChangeText={setName} autoCapitalize="words" maxLength={80} editable={!busy} />
                <MenuItem icon="checkmark-outline" label={busy ? 'Saving…' : 'Save display name'}
                  disabled={busy || !name.trim()} onPress={() => accountAction(async () => {
                    await updateProfile(user, { displayName: name.trim() });
                    setDisplayName(name.trim());
                    setEditing(false);
                  })} />
                <MenuItem icon="close-outline" label="Cancel" disabled={busy} onPress={() => setEditing(false)} />
              </View>
            ) : (
              <MenuItem icon="person-outline" label="Edit display name" disabled={busy}
                onPress={() => { setName(displayName || ''); setEditing(true); }} />
            )}
            <MenuItem icon="key-outline" label="Send password reset email" disabled={busy || !user.email}
              onPress={() => accountAction(async () => {
                await sendPasswordResetEmail(auth, user.email);
                Alert.alert('Check your email', 'Follow the reset link to change your password.');
              })} />
            <MenuItem icon="log-out-outline" label="Sign out" disabled={busy}
              onPress={() => accountAction(() => signOut(auth))} />
          </>
        ) : (
          <MenuItem icon="log-in-outline" label={auth ? 'Go to sign in' : 'Return to welcome screen'}
            onPress={() => setGuest(false)} />
        )}

        <Text style={styles.sectionTitle}>More</Text>
        <MenuItem icon="help-circle-outline" label="Help & Support" onPress={() => Alert.alert(
          'Using PhotoSpot', 'Search in Explore, open a spot for directions, and use the bookmark to save it. The Camera tab also opens your photo library.'
        )} />
        <MenuItem icon="information-circle-outline" label="About PhotoSpot" onPress={() => Alert.alert(
          'About PhotoSpot', 'PhotoSpot v1.0 · ITC502 Assessment 3\nDiscover, capture and save photography locations around Sydney and NSW.'
        )} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
  },
  content: {
    padding: 20,
    paddingTop: 45,
    paddingBottom: 110,
  },
  heading: {
    fontSize: 29,
    fontWeight: '800',
    color: '#14263D',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    elevation: 3,
    marginBottom: 18,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#0891B2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 21,
    fontWeight: '800',
    color: '#14263D',
  },
  member: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E0F7FC',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  memberBadgeText: {
    color: '#0891B2',
    fontWeight: '700',
    fontSize: 12,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  statDivider: {
    width: 1,
    height: 50,
    backgroundColor: '#E2E8F0',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#14263D',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#14263D',
    marginBottom: 12,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    marginBottom: 10,
    gap: 14,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 24,
  },
});
