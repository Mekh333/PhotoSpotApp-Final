import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';

const landscapeRatios = [3 / 2, 16 / 9];

export function SpotImage({ place, style, landscape = false, accessible }) {
  const [failures, setFailures] = useState(0);
  const asset = Image.resolveAssetSource(place.image);
  const originalRatio = asset?.width && asset?.height ? asset.width / asset.height : 3 / 2;
  // Use standard card proportions only when the crop removes at most 5% of the frame.
  const cardRatio = landscape && landscapeRatios.find((ratio) =>
    Math.min(ratio, originalRatio) / Math.max(ratio, originalRatio) >= 0.95
  );
  const frame = [styles.frame, style, { aspectRatio: cardRatio || originalRatio }];

  return failures > 1 ? (
    <View style={[frame, styles.placeholder]} accessible={accessible} accessibilityLabel="Photo unavailable">
      <Ionicons name="image-outline" size={24} color="#65766A" />
    </View>
  ) : failures === 1 ? (
    <View style={[frame, styles.placeholder]}>
      <Image source={require('../assets/splash-icon.png')} style={styles.fallback}
        accessible={accessible} accessibilityLabel={place.name + ' photo unavailable'} onError={() => setFailures(2)} />
    </View>
  ) : (
    <View style={frame}>
      <Image source={place.image} style={styles.photo} resizeMode={cardRatio ? 'cover' : 'contain'}
        accessible={accessible} accessibilityLabel={place.name} onError={() => setFailures(1)} />
    </View>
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
  frame: { width: '100%', overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  placeholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#E5DFD2' },
  fallback: { width: 48, height: 48, resizeMode: 'contain' },
  error: { color: '#8A382D', paddingVertical: 12 },
});
