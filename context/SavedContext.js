import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { Alert } from 'react-native';
import { db } from '../firebaseConfig';
import { places } from '../data/places';

const SavedContext = createContext(null);
const guestKey = 'photospot:guest:saved';

export function SavedProvider({ children, uid }) {
  const [ids, setIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const pending = useRef(new Set());

  useEffect(() => {
    let active = true;
    const loaded = (nextIds) => {
      if (!active) return;
      setIds(nextIds);
      setLoading(false);
    };
    const failed = () => {
      if (!active) return;
      setError('Could not load saved spots. Check your connection or Firebase setup and retry.');
      setLoading(false);
    };

    if (uid) {
      const unsubscribe = onSnapshot(collection(db, 'users', uid, 'saved'), (snapshot) => {
        const byRecentSave = snapshot.docs.map((item) => ({
          id: item.id,
          savedAt: item.data({ serverTimestamps: 'estimate' }).savedAt?.toMillis() ?? 0,
        })).sort((a, b) => b.savedAt - a.savedAt);
        loaded(byRecentSave.map((item) => item.id));
      }, failed);
      return () => { active = false; unsubscribe(); };
    }

    AsyncStorage.getItem(guestKey).then((value) => {
      const stored = value ? JSON.parse(value) : [];
      loaded(Array.isArray(stored) ? stored : []);
    }).catch(failed);
    return () => { active = false; };
  }, [uid, retryCount]);

  const isSaved = (id) => ids.includes(id);

  async function toggleSaved(place) {
    const id = place.id;
    const operation = uid ? id : guestKey;
    if (loading || error || pending.current.has(operation)) return;
    pending.current.add(operation);
    const remove = isSaved(id);

    try {
      if (uid) {
        const ref = doc(db, 'users', uid, 'saved', id);
        await (remove ? deleteDoc(ref) : setDoc(ref, { savedAt: serverTimestamp() }));
      } else {
        const nextIds = remove ? ids.filter((item) => item !== id) : [...ids, id];
        await AsyncStorage.setItem(guestKey, JSON.stringify(nextIds));
        setIds(nextIds);
      }
    } catch {
      Alert.alert('Could not update saved spots', 'Please try again.');
    } finally {
      pending.current.delete(operation);
    }
  }

  return (
    <SavedContext.Provider value={{
      savedPlaces: ids.map((id) => places.find((place) => place.id === id)).filter(Boolean), isSaved, toggleSaved,
      loading, error, retry: () => {
        setLoading(true);
        setError('');
        setRetryCount((count) => count + 1);
      },
    }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
