import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Button, Header, IconButton, Page, Search, SpotCard, TextAction, colors, styles } from '../components/Design';
import { openDirections } from '../components/directions';
import { categories, searchPlaces } from '../data/places';

const markerSize = 44;

function markerPositions(spots, size) {
  const positions = [];
  spots.forEach((spot) => {
    const x = size * (0.12 + (spot.longitude - 150.28) * 0.72);
    const y = size * (0.13 + (-33.57 - spot.latitude) * 0.68);
    const offsets = [[0, 0], [-48, 0], [0, -48], [0, 48], [-48, -48], [-48, 48],
      [48, 0], [48, -48], [48, 48], [-96, 0], [-96, -48], [-96, 48], [0, -96], [0, 96]];
    const candidates = offsets.map(([dx, dy]) => ({
      x: Math.min(size - markerSize / 2, Math.max(markerSize / 2, x + dx)),
      y: Math.min(size - markerSize / 2, Math.max(markerSize / 2, y + dy)),
    }));
    const position = candidates.find((candidate) => positions.every((other) =>
      Math.hypot(candidate.x - other.x, candidate.y - other.y) >= markerSize
    )) ?? candidates[0];
    positions.push({ ...position, spot });
  });
  return positions;
}

export default function MapScreen() {
  const { id, search: initialSearch, category } = useLocalSearchParams();
  const [search, setSearch] = useState(typeof initialSearch === 'string' ? initialSearch : '');
  const [selectedId, setSelectedId] = useState(id);
  const [showList, setShowList] = useState(false);
  const [size, setSize] = useState(0);
  const results = searchPlaces(search, categories.includes(category) ? category : 'All');
  const selected = results.find((place) => place.id === selectedId) ?? results[0];

  return <Page>
    <Header title="Photo spots map" backTo="/explore" action={
      <IconButton icon={showList ? 'map-outline' : 'list-outline'} label={showList ? 'Show map' : 'Show locations list'}
        onPress={() => setShowList((value) => !value)} />
    } />
    <Search value={search} onChangeText={setSearch} />
    {showList ? <View style={mapStyles.list}>
      {results.map((place) => <TouchableOpacity key={place.id} accessibilityRole="button"
        accessibilityState={{ selected: selected?.id === place.id }} style={[styles.panel, styles.row]}
        onPress={() => { setSelectedId(place.id); setShowList(false); }}>
        <Ionicons name="location-outline" size={20} color={colors.accent} />
        <Text style={[styles.cardTitle, styles.fill]}>{place.name}</Text>
      </TouchableOpacity>)}
    </View> : <View style={mapStyles.map} onLayout={(event) => setSize(event.nativeEvent.layout.width)}>
      <View style={mapStyles.ocean} pointerEvents="none" />
      <View style={mapStyles.park} pointerEvents="none" />
      <View style={[mapStyles.road, { left: '10%', top: '34%', width: '67%', transform: [{ rotate: '15deg' }] }]} />
      <View style={[mapStyles.road, { left: '38%', top: '51%', width: '39%', transform: [{ rotate: '36deg' }] }]} />
      <Text style={mapStyles.sydney}>Sydney</Text>
      <Text style={mapStyles.compass}>N{'\n'}↑</Text>
      <Text style={mapStyles.oceanLabel}>PACIFIC{'\n'}OCEAN</Text>
      <Text style={mapStyles.legend}>Regional overview · approximate markers</Text>
      {!!size && markerPositions(results, size).map(({ spot, x, y }) => {
        const active = selected?.id === spot.id;
        return <TouchableOpacity key={spot.id} accessibilityRole="button" accessibilityLabel={spot.name}
          accessibilityState={{ selected: active }} onPress={() => setSelectedId(spot.id)}
          style={[mapStyles.marker, { left: x - markerSize / 2, top: y - markerSize / 2 }, active && mapStyles.activeMarker]}>
          <Ionicons name="camera-outline" size={22} color={active ? colors.onAccent : colors.accent} />
        </TouchableOpacity>;
      })}
    </View>}
    {selected ? <View style={styles.panel}>
      <SpotCard key={selected.id} place={selected} bookmark={false} />
      {!!selected.warning && <TextAction title="Read access and safety advice" icon="warning-outline"
        onPress={() => router.push('/spot/' + selected.id)} />}
      <Button title="Get Directions" icon="navigate-outline" onPress={() => openDirections(selected)} />
    </View> : <Text style={styles.body}>No matching spots found.</Text>}
  </Page>;
}

const mapStyles = StyleSheet.create({
  map: { backgroundColor: '#E5DFD2', aspectRatio: 1, borderRadius: 18, overflow: 'hidden' },
  list: { gap: 8 },
  ocean: { backgroundColor: '#BCD3D2', width: '39%', height: '120%', position: 'absolute', right: '-17%',
    top: '-8%', borderTopLeftRadius: 80, borderBottomLeftRadius: 100, transform: [{ rotate: '12deg' }] },
  park: { backgroundColor: '#C8D4BC', width: '23%', height: '23%', position: 'absolute', right: '21%', bottom: '9%',
    borderRadius: 28, transform: [{ rotate: '-13deg' }] },
  road: { position: 'absolute', height: 2, backgroundColor: '#AB9C83', opacity: 0.65 },
  sydney: { position: 'absolute', right: '24%', top: '54%', color: colors.ink, fontSize: 12 },
  compass: { position: 'absolute', right: 20, top: 12, color: colors.accent, fontWeight: '800', textAlign: 'center' },
  oceanLabel: { position: 'absolute', right: 8, bottom: '16%', color: colors.ink, fontSize: 10, textAlign: 'center' },
  legend: { position: 'absolute', bottom: 10, left: 12, color: colors.ink, fontSize: 11 },
  marker: { position: 'absolute', width: markerSize, height: markerSize, borderRadius: markerSize / 2,
    backgroundColor: '#FAF8F2', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.accent },
  activeMarker: { backgroundColor: colors.accent, zIndex: 1 },
});
