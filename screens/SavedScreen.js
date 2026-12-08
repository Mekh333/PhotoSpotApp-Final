import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSaved } from '../context/SavedContext';
import { Button, Header, Page, SpotCard, TextAction, styles } from '../components/Design';
import { SaveFeedback } from '../components/SpotTools';

export default function SavedScreen() {
  const { savedPlaces, loading, error } = useSaved();
  const [alphabetical, setAlphabetical] = useState(false);
  const results = alphabetical ? [...savedPlaces].sort((a, b) => a.name.localeCompare(b.name)) : savedPlaces;

  return <Page tab>
    <Header title="Saved spots" />
    <Text style={styles.body}>A little inspiration for your next adventure.</Text>
    <View style={styles.spread}>
      <Text style={styles.body}>{loading || error ? 'All saved' : `All saved · ${results.length} ${results.length === 1 ? 'place' : 'places'}`}</Text>
      <TextAction title={alphabetical ? 'Name A–Z' : 'Recently saved'} icon="swap-vertical-outline"
        onPress={() => setAlphabetical((value) => !value)} />
    </View>
    <SaveFeedback />
    {!loading && !error && results.length === 0 && <View style={styles.panel}>
      <Text style={styles.sectionHeading}>No saved spots yet</Text>
      <Text style={styles.body}>Bookmark locations from Home or Explore.</Text>
      <Button title="Explore spots" onPress={() => router.navigate('/explore')} />
    </View>}
    {results.map((place) => <SpotCard key={place.id} place={place} />)}
  </Page>;
}
