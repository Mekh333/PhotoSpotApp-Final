
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, editorialFont } from '../components/Design';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.canvas}
      />

      <View style={styles.content}>
        <View style={styles.cameraCircle}>
          <Ionicons
            name="camera-outline"
            size={38}
            color={colors.ink}
          />
        </View>

        <Text style={styles.title}>PhotoSpot</Text>

        <Text style={styles.tagline}>
          Explore. Capture. Remember.
        </Text>

        <View style={styles.loading}>
          <ActivityIndicator
            size="small"
            color={colors.accent}
          />
          <Text style={styles.loadingText}>
            LOADING...
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginTop: -35,
  },
  cameraCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },
  title: {
    fontFamily: editorialFont,
    fontSize: 38,
    fontWeight: 'bold',
    color: colors.ink,
  },
  tagline: {
    fontSize: 16,
    color: colors.muted,
    marginTop: 8,
  },
  loading: {
    marginTop: 50,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 1,
  },
});
