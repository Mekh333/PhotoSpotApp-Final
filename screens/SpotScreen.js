import React from 'react';
import { Alert, Platform, Share, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { places } from '../data/places';
import { useSaved } from '../context/SavedContext';
import { Button, Header, IconButton, Page, Rating, TextAction, colors, styles } from '../components/Design';
import { SaveFeedback, SpotImage } from '../components/SpotTools';
import { openDirections, openLink } from '../components/directions';

export default function SpotScreen() {
  const { id } = useLocalSearchParams();
  const place = places.find((item) => item.id === id);
  const { isSaved, toggleSaved, loading, error } = useSaved();

  async function shareSpot() {
    const url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.destination);
    try {
      await Share.share({ message: place.name + ' · ' + place.location + '\n' + url });
    } catch {
      Alert.alert('Could not share this spot', 'Please try again.');
    }
  }

  return <Page>
    <Header title="Location Details" backTo="/explore" action={place &&
      <IconButton icon="share-social-outline" label="Share location" onPress={shareSpot} />} />
    {place ? <>
      <SpotImage key={place.id} place={place} style={[styles.hero, { aspectRatio: 1.82 }]} />
      <View style={{ gap: 4 }}>
        <Text style={styles.category}>{place.category}</Text>
        <Text style={styles.heading}>{place.name}</Text>
        <Text style={styles.body}>{place.location}</Text>
        <View style={[styles.row, { flexWrap: 'wrap' }]}>
          <Rating spotId={place.id} count />
          <TextAction title="Read reviews" onPress={() => router.push('/reviews/' + place.id)} />
        </View>
      </View>
      <Text style={styles.body}>{place.description}</Text>
      {!!place.warning && <View style={[styles.panel, { backgroundColor: colors.secondary }]}>
        <View style={styles.row}>
          <Ionicons name="warning-outline" color={colors.danger} size={22} />
          <Text style={[styles.cardTitle, { color: colors.danger }]}>Access and safety</Text>
        </View>
        <Text style={[styles.body, { color: colors.ink }]}>{place.warning}</Text>
        <TextAction title="Check NSW National Parks advice" onPress={() => openLink(place.accessUrl)} />
      </View>}
      <View style={[styles.panel, styles.row]}>
        <Ionicons name="sunny-outline" color={colors.accent} size={24} />
        <View style={styles.fill}>
          <Text style={styles.cardTitle}>Best photography time</Text>
          <Text style={styles.body}>{place.bestTime}</Text>
        </View>
      </View>
      <View style={{ gap: 6 }}>
        <Text style={styles.cardTitle}>Tips &amp; safe access</Text>
        <Text style={styles.body}>{place.tips}</Text>
        {!!place.accessUrl && !place.warning && <TextAction title="Check NSW National Parks advice"
          onPress={() => openLink(place.accessUrl)} />}
      </View>
      <View style={styles.row}>
        <Button title={isSaved(id) ? 'Saved' : 'Save'} icon={isSaved(id) ? 'bookmark' : 'bookmark-outline'}
          secondary disabled={loading || Boolean(error)} onPress={() => toggleSaved(place)} />
        <Button title="Get Directions" icon="navigate-outline" style={styles.fill} onPress={() => openDirections(place)} />
      </View>
      <View style={styles.row}>
        <Button title="Map overview" secondary style={styles.fill}
          onPress={() => router.push({ pathname: '/map', params: { id } })} />
        <Button title="Google Maps" secondary style={styles.fill} onPress={() => openDirections(place, 'google')} />
        {Platform.OS === 'ios' && <Button title="Apple Maps" secondary style={styles.fill} onPress={() => openDirections(place, 'apple')} />}
      </View>
      <SaveFeedback />
      <TextAction title={place.credit} onPress={() => openLink('https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(place.file))} />
    </> : <Text style={styles.body}>This photography spot is unavailable.</Text>}
  </Page>;
}
