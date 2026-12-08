import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';

export function SpotImage({ place, style }) {
  const [failures, setFailures] = useState(0);
  return failures > 1 ? (
    <View style={[style, styles.placeholder]} accessibilityLabel="Photo unavailable">
      <Ionicons name="image-outline" size={24} color="#65766A" />
    </View>
  ) : failures === 1 ? (
    <View style={[style, styles.placeholder]}>
      <Image source={require('../assets/splash-icon.png')} style={styles.fallback}
        accessibilityLabel={place.name + ' photo unavailable'} onError={() => setFailures(2)} />
    </View>
  ) : (
    <Image source={place.image} style={style} accessibilityLabel={place.name}
      onError={() => setFailures(1)} />
  );
}

export function SaveFeedback() {
  const { loading, error, retry } = useSaved();
  if (loading) return <ActivityIndicator color="#52765D" accessibilityLabel="Loading saved spots" />;
  if (!error) return null;
  return (
    <TouchableOpacity onPress={retry} accessibilityRole="button">
      <Text style={styles.error}>{error} Tap to retry.</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#E5DFD2' },
  fallback: { width: 48, height: 48, resizeMode: 'contain' },
  error: { color: '#8A382D', paddingVertical: 12 },
});
