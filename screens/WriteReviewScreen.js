import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Header, Page, SpotCard, TextAction, colors, styles } from '../components/Design';
import { useSession } from '../context/SessionContext';
import { saveReview, useReviews } from '../context/ReviewsContext';
import { places } from '../data/places';

function ReviewForm({ place, user, own }) {
  const [rating, setRating] = useState(own?.rating ?? 0);
  const [comment, setComment] = useState(own?.comment ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    if (busy) return;
    if (!rating || !comment.trim()) {
      setError('Select a star rating and enter your review.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await saveReview(place.id, user.uid, rating, comment.trim());
      router.dismissTo('/reviews/' + place.id);
      Alert.alert('Review published', 'Your rating and comment have been saved.');
    } catch {
      setError('Could not save your review. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <SpotCard place={place} />
    <Text style={styles.sectionHeading}>How was your visit?</Text>
    <View style={formStyles.ratingRow}>
      {[1, 2, 3, 4, 5].map((value) => <TouchableOpacity key={value} accessibilityRole="button"
        accessibilityLabel={value + ' out of 5'} accessibilityState={{ selected: rating === value }}
        onPress={() => setRating(value)} disabled={busy} style={formStyles.star}>
        <Ionicons name={value <= rating ? 'star' : 'star-outline'} size={34} color={colors.cyan} />
      </TouchableOpacity>)}
    </View>
    <Text style={[styles.link, formStyles.center]}>{rating ? rating + ' out of 5' + (rating === 5 ? ' · Loved it' : '') : 'Choose a rating'}</Text>
    <Text style={styles.cardTitle}>Your review</Text>
    <View style={formStyles.commentBox}>
      <TextInput accessibilityLabel="Your review" style={formStyles.comment} value={comment} onChangeText={setComment}
        editable={!busy} multiline maxLength={500} placeholder="Share what helped you get the shot"
        placeholderTextColor={colors.muted} />
      <Text style={formStyles.counter}>{comment.length} / 500</Text>
    </View>
    <Text style={styles.body}>Share helpful photography tips and respect local access rules.</Text>
    {!!error && <Text accessibilityLiveRegion="polite" style={formStyles.error}>{error}</Text>}
    <Button title={busy ? 'Submitting…' : own ? 'Save Changes' : 'Submit'} disabled={busy} onPress={submit} />
  </>;
}

export default function WriteReviewScreen() {
  const { id } = useLocalSearchParams();
  const place = places.find((item) => item.id === id);
  const { user } = useSession();
  const { reviews, status, retry } = useReviews(id);
  const own = reviews.find((review) => review.id === user.uid);

  return <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <Page>
      <Header title={own ? 'Edit Review' : 'Write Review'} backTo={place ? '/reviews/' + id : '/explore'} />
      {!place && <Text style={styles.body}>This photography spot is unavailable.</Text>}
      {place && status === 'loading' && <ActivityIndicator accessibilityLabel="Loading review" color={colors.cyan} />}
      {place && status === 'error' && <TextAction title="Could not load reviews. Retry" onPress={retry} />}
      {place && status === 'ready' && <ReviewForm key={id + (own?.id ?? '')} place={place} user={user} own={own} />}
    </Page>
  </KeyboardAvoidingView>;
}

const formStyles = StyleSheet.create({
  ratingRow: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
  star: { minWidth: 46, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  commentBox: { backgroundColor: colors.slate, borderColor: colors.cyan, borderWidth: 1, borderRadius: 15, padding: 14 },
  comment: { minHeight: 130, textAlignVertical: 'top', color: colors.ink, fontSize: 16 },
  counter: { color: colors.muted, textAlign: 'right', marginTop: 8 },
  error: { color: '#FCA5A5', fontSize: 14 },
});
