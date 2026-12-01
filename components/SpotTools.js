import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';

export function SpotImage({ place, style }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <View style={[style, styles.placeholder]} accessibilityLabel="Photo unavailable">
      <Ionicons name="image-outline" size={24} color="#94A3B8" />
    </View>
  ) : (
    <Image source={place.image} style={style} accessibilityLabel={place.name}
      onError={() => setFailed(true)} />
  );
}

export function SaveFeedback() {
  const { loading, error, retry } = useSaved();
  if (loading) return <ActivityIndicator color="#38BDF8" accessibilityLabel="Loading saved spots" />;
  if (!error) return null;
  return (
    <TouchableOpacity onPress={retry} accessibilityRole="button">
      <Text style={styles.error}>{error} Tap to retry.</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#334155' },
  error: { color: '#FCA5A5', paddingVertical: 12 },
});
