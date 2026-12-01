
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

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const { toggleSaved, isSaved, loading, error } = useSaved();

  const filteredPlaces = searchPlaces(search, category);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Ionicons
                name="camera-outline"
                size={22}
                color="#38BDF8"
              />
            </View>

            <Text style={styles.brandText}>
              PhotoSpot
            </Text>
          </View>

          <TouchableOpacity
            style={styles.profileIcon}
            onPress={() => router.navigate('/profile')}
          >
            <Ionicons
              name="person-outline"
              size={22}
              color="#F1F5F9"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.heading}>
          Explore Photo Spots
        </Text>

        <Text style={styles.subtitle}>
          Discover beautiful places for your next shot.
        </Text>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#94A3B8"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search locations..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.activeCategory,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.activeCategoryText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Featured Spots
          </Text>

          <TouchableOpacity
            onPress={() => router.navigate('/explore')}
          >
            <Text style={styles.seeAll}>
              See All
            </Text>
          </TouchableOpacity>
        </View>

        <SaveFeedback />
        {filteredPlaces.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={40}
              color="#94A3B8"
            />
            <Text style={styles.emptyText}>
              No matching spots found.
            </Text>
          </View>
        ) : (
          filteredPlaces.map((place) => (
            <View key={place.id} style={styles.card}>
              <View style={styles.imageContainer}>
                <SpotImage place={place} style={styles.image} />

                <TouchableOpacity
                  style={styles.bookmark}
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
                        : '#FFFFFF'
                    }
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.cardContent}>
                <View style={styles.cardTitleRow}>
                  <Text style={styles.placeName}>
                    {place.name}
                  </Text>

                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {place.category}
                    </Text>
                  </View>
                </View>

                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={16}
                    color="#94A3B8"
                  />

                  <Text style={styles.locationText}>
                    {place.location}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.detailsButton}
                  onPress={() => router.push('/spot/' + place.id)}
                >
                  <Text style={styles.detailsText}>
                    View Details
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color="#38BDF8"
                  />
                </TouchableOpacity>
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
    paddingTop: 24,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    color: '#F1F5F9',
    fontSize: 21,
    fontWeight: 'bold',
  },
  profileIcon: {
    backgroundColor: '#1E293B',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    color: '#F1F5F9',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 25,
  },
  searchBox: {
    backgroundColor: '#1E293B',
    borderRadius: 13,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 23,
  },
  searchInput: {
    flex: 1,
    color: '#F1F5F9',
    marginLeft: 12,
    fontSize: 14,
  },
  categories: {
    gap: 10,
    paddingBottom: 28,
  },
  categoryButton: {
    backgroundColor: '#1E293B',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeCategory: {
    backgroundColor: '#38BDF8',
    borderColor: '#38BDF8',
  },
  categoryText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#0F172A',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  sectionTitle: {
    color: '#F1F5F9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 20,
  },
  imageContainer: {
    height: 175,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  bookmark: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(15,23,42,0.85)',
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    padding: 16,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },
  placeName: {
    color: '#F1F5F9',
    fontSize: 18,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  badge: {
    backgroundColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  badgeText: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
  },
  detailsText: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: 'bold',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
  },
});
