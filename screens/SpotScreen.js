import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, Alert, KeyboardAvoidingView, Linking, Platform,
  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { places } from '../data/places';
import { useSession } from '../context/SessionContext';
import { useSaved } from '../context/SavedContext';
import { SaveFeedback, SpotImage } from '../components/SpotTools';

async function openLink(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open the link', 'Check your connection and try again.');
  }
}

function Action({ label, onPress, disabled }) {
  return (
    <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={[styles.button, disabled && styles.disabled]}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}

function Reviews({ spotId, uid }) {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState('loading');
  const [retry, setRetry] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const own = reviews.find((review) => review.id === uid);

  useEffect(() => {
    return onSnapshot(collection(db, 'places', spotId, 'reviews'), (snapshot) => {
      setReviews(snapshot.docs.map((item) => ({ ...item.data(), id: item.id })).sort(
        (a, b) => (b.updatedAt?.seconds ?? 0) - (a.updatedAt?.seconds ?? 0)
      ));
      setStatus('ready');
    }, () => setStatus('error'));
  }, [spotId, retry]);

  async function writeReview(remove) {
    if (busy) return;
    setBusy(true);
    const ref = doc(db, 'places', spotId, 'reviews', uid);
    try {
      if (remove) await deleteDoc(ref);
      else await setDoc(ref, { rating, comment: comment.trim(), updatedAt: serverTimestamp() });
      setRating(0);
      setComment('');
    } catch {
      Alert.alert('Could not update your review', 'Check your connection or Firebase setup and try again.');
    } finally {
      setBusy(false);
    }
  }

  if (status === 'loading') return <ActivityIndicator color="#38BDF8" accessibilityLabel="Loading reviews" />;
  if (status === 'error') return (
    <Action label="Could not load reviews. Retry" onPress={() => {
      setStatus('loading');
      setRetry((value) => value + 1);
    }} />
  );

  const average = reviews.length ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length : 0;
  return (
    <View style={styles.group}>
      <Text style={styles.body}>
        {reviews.length ? average.toFixed(1) + ' / 5 · ' + reviews.length + (reviews.length === 1 ? ' review' : ' reviews') : 'Be the first to rate this spot.'}
      </Text>
      {reviews.map((review) => (
        <View key={review.id} style={styles.review}>
          <Text style={styles.accent}>{review.rating} / 5 · {review.id === uid ? 'Your review' : 'PhotoSpot member'}</Text>
          {review.comment ? <Text style={styles.body}>{review.comment}</Text> : null}
        </View>
      ))}
      {own && !rating ? (
        <View style={styles.row}>
          <Action label="Edit review" disabled={busy} onPress={() => {
            setRating(own.rating);
            setComment(own.comment);
          }} />
          <Action label="Delete review" disabled={busy} onPress={() => Alert.alert(
            'Delete your review?', 'Your rating and comment will be removed from this spot.',
            [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => writeReview(true) }]
          )} />
        </View>
      ) : (
        <>
          <Text style={styles.body}>Choose a rating</Text>
          <View style={styles.row}>
            {[1, 2, 3, 4, 5].map((value) => (
              <TouchableOpacity key={value} accessibilityRole="button" accessibilityState={{ selected: rating === value }}
                accessibilityLabel={value + ' out of 5'} style={[styles.star, rating === value && styles.selected]}
                onPress={() => setRating(value)} disabled={busy}>
                <Text style={styles.accent}>{value}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput style={styles.input} value={comment} onChangeText={setComment} editable={!busy}
            accessibilityLabel="Review comment" placeholder="Photography tips (optional)" placeholderTextColor="#94A3B8"
            multiline maxLength={500} />
          <Action label={busy ? 'Saving…' : 'Submit review'} disabled={!rating || busy} onPress={() => writeReview(false)} />
        </>
      )}
    </View>
  );
}

export default function SpotScreen() {
  const { id } = useLocalSearchParams();
  const place = places.find((item) => item.id === id);
  const { user } = useSession();
  const { isSaved, toggleSaved, loading, error } = useSaved();

  if (!place) return <View style={styles.missing}><Text style={styles.body}>This photography spot is unavailable.</Text></View>;

  const destination = encodeURIComponent(place.destination);
  const directions = Platform.OS === 'ios'
    ? 'https://maps.apple.com/?daddr=' + destination
    : 'https://www.google.com/maps/dir/?api=1&destination=' + destination;
  const attribution = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(place.file);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={80}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <SpotImage key={place.id} place={place} style={styles.photo} />
          <TouchableOpacity onPress={() => openLink(attribution)} accessibilityRole="link">
            <Text style={styles.accent}>{place.credit}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{place.name}</Text>
          <Text style={styles.accent}>{place.location} · {place.category}</Text>
          <Text style={styles.body}>{place.description}</Text>
          <Text style={styles.body}>Start at {place.destination}</Text>
          <View style={styles.row}>
            <Action label="Directions" onPress={() => openLink(directions)} />
            <Action label={isSaved(place.id) ? 'Remove bookmark' : 'Save spot'} disabled={loading || Boolean(error)}
              onPress={() => toggleSaved(place)} />
          </View>
          <SaveFeedback />
          <Text style={styles.heading}>Ratings and reviews</Text>
          {user ? <Reviews key={place.id + user.uid} spotId={place.id} uid={user.uid} />
            : <Text style={styles.body}>Sign in from Profile to read and write reviews.</Text>}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, gap: 14, width: '100%', maxWidth: 720, alignSelf: 'center' },
  missing: { flex: 1, padding: 24 },
  photo: { width: '100%', aspectRatio: 1.65, borderRadius: 16, backgroundColor: '#1E293B' },
  title: { fontSize: 30, fontWeight: '800', color: '#F1F5F9' },
  heading: { fontSize: 22, fontWeight: '700', color: '#F1F5F9', marginTop: 8 },
  body: { color: '#CBD5E1', lineHeight: 22 },
  accent: { color: '#38BDF8', fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  group: { gap: 12 },
  button: { backgroundColor: '#38BDF8', padding: 12, borderRadius: 10, justifyContent: 'center', minHeight: 44 },
  buttonText: { color: '#0F172A', fontWeight: '700' },
  disabled: { opacity: 0.55 },
  review: { backgroundColor: '#1E293B', borderRadius: 12, padding: 12, gap: 5 },
  input: { minHeight: 85, backgroundColor: '#1E293B', borderRadius: 12, padding: 12, color: '#F1F5F9', textAlignVertical: 'top' },
  star: { minWidth: 44, minHeight: 44, borderRadius: 10, backgroundColor: '#1E293B', alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: '#334155', borderColor: '#38BDF8', borderWidth: 1 },
});
