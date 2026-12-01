
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';

import { router } from 'expo-router';
import { categories, searchPlaces } from '../data/places';
import { SpotImage, SaveFeedback } from '../components/SpotTools';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  // Shared bookmark state
  const { toggleSaved, isSaved, loading, error } = useSaved();

  const filteredLocations = searchPlaces(search, category);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Explore Spots
        </Text>

        <Text style={styles.subtitle}>
          Discover beautiful places for your next photograph.
        </Text>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={20}
            color="#94A3B8"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search photography spots..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.selectedCategory,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.selectedCategoryText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>
          Discover Locations ({filteredLocations.length})
        </Text>

        <SaveFeedback />
        {filteredLocations.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="search-outline"
              size={35}
              color="#94A3B8"
            />
            <Text style={styles.emptyText}>
              No matching locations found.
            </Text>
          </View>
        ) : (
          filteredLocations.map((place) => (
            <View key={place.id} style={styles.card}>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel={'View ' + place.name} onPress={() => router.push('/spot/' + place.id)}>
                <SpotImage place={place} style={styles.cardImage} />
              </TouchableOpacity>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text style={styles.placeName}>
                    {place.name}
                  </Text>

                  {/* Shared Bookmark */}
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={(isSaved(place.id) ? 'Remove bookmark for ' : 'Save ') + place.name}
                    disabled={loading || Boolean(error)}
                    onPress={() => toggleSaved(place)}
                  >
                    <Ionicons
                      name={
                        isSaved(place.id)
                          ? 'bookmark'
                          : 'bookmark-outline'
                      }
                      size={22}
                      color={
                        isSaved(place.id)
                          ? '#38BDF8'
                          : '#94A3B8'
                      }
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={15}
                    color="#94A3B8"
                  />

                  <Text style={styles.areaText}>
                    {place.location}
                  </Text>
                </View>

                <View style={styles.categoryBadge}>
                  <Text style={styles.badgeText}>
                    {place.category}
                  </Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingBottom: 35,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 7,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 25,
  },
  searchBox: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 23,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#F1F5F9',
    fontSize: 14,
  },
  categoryRow: {
    gap: 9,
    paddingBottom: 25,
  },
  categoryButton: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  selectedCategory: {
    backgroundColor: '#38BDF8',
    borderColor: '#38BDF8',
  },
  categoryText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#0F172A',
  },
  sectionTitle: {
    color: '#F1F5F9',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 17,
  },
  card: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 19,
  },
  cardImage: {
    width: '100%',
    height: 175,
  },
  cardBody: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  placeName: {
    color: '#F1F5F9',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 12,
  },
  areaText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 50,
    gap: 12,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
  },
});
