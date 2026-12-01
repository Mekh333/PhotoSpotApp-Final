
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';
import { router } from 'expo-router';
import { SpotImage, SaveFeedback } from '../components/SpotTools';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SavedScreen() {
  const { savedPlaces, toggleSaved, loading, error } = useSaved();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.heading}>Saved Spots</Text>
      <Text style={styles.subtitle}>
        Your favourite photography locations
      </Text>

      <ScrollView contentContainerStyle={styles.list}>
        <SaveFeedback />
        {!loading && !error && (savedPlaces.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons
              name="bookmark-outline"
              size={55}
              color="#38BDF8"
            />
            <Text style={styles.emptyTitle}>
              No saved spots yet
            </Text>
            <Text style={styles.subtitle}>
              Bookmark locations from Home or Explore.
            </Text>
          </View>
        ) : (
          savedPlaces.map((place) => (
            <View key={place.id} style={styles.card}>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel={'View ' + place.name} onPress={() => router.push('/spot/' + place.id)}>
                <SpotImage place={place} style={styles.image} />
              </TouchableOpacity>

              <View style={styles.details}>
                <Text style={styles.name}>{place.name}</Text>
                <Text style={styles.location}>
                  {place.location || place.area}
                </Text>
                <Text style={styles.category}>
                  {place.category}
                </Text>
              </View>

              <TouchableOpacity
                accessibilityLabel={'Remove ' + place.name}
                onPress={() => toggleSaved(place)}
              >
                <Ionicons
                  name="bookmark"
                  size={24}
                  color="#38BDF8"
                />
              </TouchableOpacity>
            </View>
          ))
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: 28,
    paddingHorizontal: 20,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  heading: {
    color: '#F1F5F9',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 8,
  },
  list: {
    paddingTop: 25,
    paddingBottom: 30,
  },
  empty: {
    alignItems: 'center',
    marginTop: 100,
    gap: 14,
  },
  emptyTitle: {
    color: '#F1F5F9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 10,
  },
  details: {
    flex: 1,
  },
  name: {
    color: '#F1F5F9',
    fontSize: 15,
    fontWeight: 'bold',
  },
  location: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
  },
  category: {
    color: '#38BDF8',
    fontSize: 12,
    marginTop: 7,
  },
});
