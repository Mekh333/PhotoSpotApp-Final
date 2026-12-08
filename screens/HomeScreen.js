import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { categories, places, searchPlaces } from '../data/places';
import { useSession } from '../context/SessionContext';
import { Chips, IconButton, Page, Search, SpotCard, TextAction, colors, styles } from '../components/Design';
import { SaveFeedback, SpotImage } from '../components/SpotTools';

const hero = places.find(({ id }) => id === '8');
const featured = places.filter(({ id }) => ['2', '7'].includes(id));
const nearby = places.filter(({ id }) => ['6', '10', '11', '12'].includes(id));
const highlights = new Set([...featured, ...nearby, hero].map(({ id }) => id));

export default function HomeScreen() {
  const { user } = useSession();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const results = searchPlaces(search, category);
  const filtering = Boolean(search.trim()) || category !== 'All';
  const hours = new Date().getHours();
  const greeting = hours < 12 ? 'Good morning' : hours < 18 ? 'Good afternoon' : 'Good evening';

  return <Page tab>
    <View style={styles.spread}>
      <View style={styles.fill}>
        <Text style={styles.body}>{greeting}, {user.displayName.trim().split(/\s+/)[0]}</Text>
        <Text accessibilityRole="header" style={styles.heading}>Find your next perspective.</Text>
        <Text style={styles.body}>Explore. Capture. Remember.</Text>
      </View>
      <IconButton icon="camera-outline" label="Open camera" color={colors.ink}
        style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.card }}
        onPress={() => router.navigate('/camera')} />
    </View>
    {!filtering && <TouchableOpacity accessibilityRole="button"
      accessibilityLabel={'Explore ' + hero.name} onPress={() => router.push('/spot/' + hero.id)}
      style={homeStyles.hero}>
      <SpotImage place={hero} style={[styles.hero, homeStyles.photo]} />
      <View style={homeStyles.caption}>
        <Text style={homeStyles.region}>{hero.location}</Text>
        <Text style={[styles.sectionHeading, homeStyles.name]}>{hero.name}</Text>
      </View>
    </TouchableOpacity>}
    <Search placeholder="Search locations..." value={search} onChangeText={setSearch} />
    <Chips options={categories} value={category} onChange={setCategory} />
    <View style={styles.spread}>
      <Text style={styles.sectionHeading}>{filtering ? 'Matching spots' : 'Featured destinations'}</Text>
      <TextAction title="View all" onPress={() => router.navigate('/explore')} />
    </View>
    <SaveFeedback />
    {results.length === 0 && <Text style={styles.body}>No matching spots found.</Text>}
    {filtering ? results.map((place) => <SpotCard key={place.id} place={place} />) : <>
      {featured.map((place) => <SpotCard key={place.id} place={place} featured />)}
      <Text accessibilityRole="header" style={styles.sectionHeading}>Nearby in Sydney</Text>
      {nearby.map((place) => <SpotCard key={place.id} place={place} />)}
      <Text accessibilityRole="header" style={styles.sectionHeading}>More photography spots</Text>
      {results.filter((place) => !highlights.has(place.id)).map((place) => <SpotCard key={place.id} place={place} />)}
    </>}
  </Page>;
}

const homeStyles = StyleSheet.create({
  hero: { borderRadius: 24, overflow: 'hidden', backgroundColor: colors.secondary },
  photo: { aspectRatio: 1.17 },
  caption: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 18, backgroundColor: '#172D24DB' },
  region: { color: '#F3EFE5', fontSize: 13 },
  name: { color: colors.onAccent, fontSize: 30 },
});
