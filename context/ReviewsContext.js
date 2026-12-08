import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, doc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { places } from '../data/places';

const ReviewsContext = createContext(null);
const loading = { reviews: [], status: 'loading', average: 0 };

export function ReviewsProvider({ children, uid }) {
  const [entries, setEntries] = useState({});
  const [retries, setRetries] = useState(0);

  useEffect(() => {
    if (!uid) return;
    const unsubscribes = places.map(({ id }) => onSnapshot(collection(db, 'places', id, 'reviews'), (snapshot) => {
      const reviews = snapshot.docs.map((item) => ({ ...item.data(), id: item.id })).sort(
        (a, b) => (b.updatedAt?.toMillis() ?? 0) - (a.updatedAt?.toMillis() ?? 0)
      );
      const average = reviews.length ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length : 0;
      setEntries((current) => ({ ...current, [id]: { reviews, average, status: 'ready' } }));
    }, () => {
      setEntries((current) => ({ ...current, [id]: { ...loading, status: 'error' } }));
    }));
    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, [uid, retries]);

  const retry = () => {
    setEntries({});
    setRetries((value) => value + 1);
  };

  return <ReviewsContext.Provider value={{ entries, retry }}>{children}</ReviewsContext.Provider>;
}

export function useReviews(spotId) {
  const { entries, retry } = useContext(ReviewsContext);
  return { ...(entries[spotId] ?? loading), retry };
}

export function useReviewCount(uid) {
  const { entries } = useContext(ReviewsContext);
  if (!places.every(({ id }) => entries[id]?.status === 'ready')) return null;
  return Object.values(entries).filter(({ reviews }) => reviews.some((review) => review.id === uid)).length;
}

export function saveReview(spotId, uid, rating, comment) {
  const ref = doc(db, 'places', spotId, 'reviews', uid);
  return runTransaction(db, async (transaction) => {
    transaction.set(ref, { rating, comment, updatedAt: serverTimestamp() });
  });
}

export function removeReview(spotId, uid) {
  const ref = doc(db, 'places', spotId, 'reviews', uid);
  return runTransaction(db, async (transaction) => {
    transaction.delete(ref);
  });
}
