import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Header, Page, TextAction, colors, styles } from '../components/Design';
import { useSession } from '../context/SessionContext';
import { removeReview, useReviews } from '../context/ReviewsContext';
import { places } from '../data/places';

export function Stars({ rating, size = 16 }) {
  return <View style={reviewStyles.stars} accessible accessibilityLabel={rating + ' out of 5'}>
    {[1, 2, 3, 4, 5].map((value) =>
      <Ionicons key={value} name={rating >= value ? 'star' : rating >= value - 0.5 ? 'star-half' : 'star-outline'}
        size={size} color={colors.accent} />)}
  </View>;
}

export default function ReviewsScreen() {
  const { id } = useLocalSearchParams();
  const place = places.find((item) => item.id === id);
  const { user } = useSession();
  const { reviews, status, average, retry } = useReviews(id);
  const [deleting, setDeleting] = useState(false);
  const own = reviews.find((review) => review.id === user.uid);

  function confirmDelete() {
    Alert.alert('Delete your review?', 'Your rating and comment will be removed from this spot.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        setDeleting(true);
        try {
          await removeReview(id, user.uid);
        } catch {
          Alert.alert('Could not delete your review', 'Check your connection and try again.');
        } finally {
          setDeleting(false);
        }
      } },
    ]);
  }

  return <Page>
    <Header title="Reviews" backTo={place ? '/spot/' + id : '/explore'} />
    {place ? <>
      <Text style={styles.sectionHeading}>{place.name}</Text>
      {status === 'loading' && <ActivityIndicator accessibilityLabel="Loading reviews" color={colors.accent} />}
      {status === 'error' && <TextAction title="Could not load reviews. Retry" onPress={retry} />}
      {status === 'ready' && <>
        <View style={[styles.row, { gap: 18 }]}>
          {reviews.length > 0 && <Text style={reviewStyles.average}>{average.toFixed(1)}</Text>}
          <View style={{ gap: 5 }}>
            <Stars rating={average} size={22} />
            <Text style={styles.body}>{reviews.length} community {reviews.length === 1 ? 'review' : 'reviews'}</Text>
          </View>
        </View>
        {reviews.length === 0 && <View style={styles.panel}>
          <Text style={styles.cardTitle}>No reviews yet</Text>
          <Text style={styles.body}>Be the first to share photography tips for this spot.</Text>
        </View>}
        {reviews.map((review) => {
          const mine = review.id === user.uid;
          const date = review.updatedAt?.toDate();
          return <View key={review.id} style={styles.panel}>
            <View style={styles.spread}>
              <View style={[styles.row, styles.fill]}>
                <View style={reviewStyles.avatar}>
                  <Ionicons name="person-outline" size={18} color={colors.ink} />
                </View>
                <View style={styles.fill}>
                  <Text style={styles.cardTitle}>{mine ? 'Your review' : 'PhotoSpot member'}</Text>
                  {!!date && <Text style={styles.muted}>{date.toLocaleDateString()}</Text>}
                </View>
              </View>
              <Stars rating={review.rating} />
            </View>
            {!!review.comment && <Text style={styles.body}>{review.comment}</Text>}
          </View>;
        })}
        <Button title={own ? 'Edit Review' : 'Write Review'} icon="create-outline" disabled={deleting}
          onPress={() => router.push('/write-review/' + id)} />
        {own && <Button title={deleting ? 'Deleting…' : 'Delete my review'} icon="trash-outline" secondary
          disabled={deleting} onPress={confirmDelete} />}
      </>}
    </> : <Text style={styles.body}>This photography spot is unavailable.</Text>}
  </Page>;
}

const reviewStyles = StyleSheet.create({
  average: { fontSize: 48, fontWeight: '800', color: colors.ink },
  avatar: { backgroundColor: colors.border, borderRadius: 18, width: 36, height: 36,
    alignItems: 'center', justifyContent: 'center' },
  stars: { flexDirection: 'row', gap: 3 },
});
