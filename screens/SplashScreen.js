
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0F172A"
      />

      <View style={styles.content}>
        <View style={styles.cameraCircle}>
          <Ionicons
            name="camera-outline"
            size={28}
            color="#F1F5F9"
          />
        </View>

        <Text style={styles.title}>PhotoSpot</Text>

        <Text style={styles.tagline}>
          Discover. Capture. Remember.
        </Text>

        <View style={styles.loading}>
          <ActivityIndicator
            size="small"
            color="#38BDF8"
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
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginTop: -35,
  },
  cameraCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F1F5F9',
  },
  tagline: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 8,
  },
  loading: {
    marginTop: 40,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 10,
    color: '#94A3B8',
    letterSpacing: 1,
  },
});
