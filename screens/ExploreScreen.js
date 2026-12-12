import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { categories, searchPlaces } from '../data/places';
import { Chips, Header, Page, Search, SpotCard, TextAction, styles } from '../components/Design';
import { SaveFeedback } from '../components/SpotTools';

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const results = searchPlaces(search, category);

  return <Page tab>
    <Header title="Explore" />
    <Search value={search} onChangeText={setSearch} />
    <Chips options={categories} value={category} onChange={setCategory} />
    <View style={styles.spread}>
      <Text style={[styles.body, styles.fill]}>{results.length} {results.length === 1 ? 'place' : 'places'} in NSW</Text>
      <TextAction title="Map" icon="map-outline"
        onPress={() => router.push({ pathname: '/map', params: { search, category } })} />
    </View>
    <SaveFeedback />
    {results.length === 0 && <Text style={styles.body}>No matching spots found.</Text>}
    {results.map((place) => <SpotCard key={place.id} place={place} large />)}
  </Page>;
}
