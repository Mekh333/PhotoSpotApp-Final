import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { categories, searchPlaces } from '../data/places';
import { useSession } from '../context/SessionContext';
import { Chips, IconButton, Page, Search, SpotCard, TextAction, colors, styles } from '../components/Design';
import { SaveFeedback } from '../components/SpotTools';

export default function HomeScreen() {
  const { user } = useSession();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const results = searchPlaces(search, category);
  const hours = new Date().getHours();
  const greeting = hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening';

  return <Page tab>
    <View style={styles.spread}>
      <View style={styles.fill}>
        <Text style={styles.body}>{greeting}, {user.displayName.trim().split(/\s+/)[0]}</Text>
        <Text accessibilityRole="header" style={styles.heading}>Find your next photo spot</Text>
      </View>
      <IconButton icon="camera-outline" label="Open camera" color={colors.ink}
        style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.slate }}
        onPress={() => router.navigate('/camera')} />
    </View>
    <Search placeholder="Search locations..." value={search} onChangeText={setSearch} />
    <Chips options={categories} value={category} onChange={setCategory} />
    <View style={styles.spread}>
      <Text style={styles.sectionHeading}>{search.trim() || category !== 'All' ? 'Matching spots' : 'Popular Spots'}</Text>
      <TextAction title="View all" onPress={() => router.navigate('/explore')} />
    </View>
    <SaveFeedback />
    {results.length === 0 && <Text style={styles.body}>No matching spots found.</Text>}
    {results.map((place, index) => <SpotCard key={place.id} place={place}
      featured={index === 0 && place.id === '1' && !search.trim() && category === 'All'} />)}
  </Page>;
}
