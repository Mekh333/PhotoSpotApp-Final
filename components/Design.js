import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSaved } from '../context/SavedContext';
import { useReviews } from '../context/ReviewsContext';
import { SpotImage } from './SpotTools';

export const colors = {
  canvas: '#F3EFE5', secondary: '#E5DFD2', card: '#FAF8F2', border: '#D8D0C0',
  ink: '#233D32', muted: '#65766A', body: '#536559', accent: '#52765D', highlight: '#C68E52',
  onAccent: '#FFFFFF', danger: '#8A382D',
};

export const editorialFont = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });

export function Page({ children, tab = false, contentStyle }) {
  return (
    <SafeAreaView style={styles.page} edges={tab ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, contentStyle]}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function IconButton({ icon, label, onPress, color = colors.accent, style, disabled }) {
  return <TouchableOpacity accessibilityRole="button" accessibilityLabel={label} disabled={disabled}
    accessibilityState={{ disabled: Boolean(disabled) }} onPress={onPress}
    style={[styles.iconButton, style, disabled && styles.disabled]}>
    <Ionicons name={icon} size={23} color={color} />
  </TouchableOpacity>;
}

export function Header({ title, backTo, action }) {
  return <View style={styles.row}>
    {!!backTo && <IconButton icon="arrow-back" label="Go back" color={colors.ink}
      onPress={() => router.canGoBack() ? router.back() : router.replace(backTo)} />}
    <Text accessibilityRole="header" style={[styles.heading, styles.fill, backTo && styles.stackHeading]}>{title}</Text>
    {action}
  </View>;
}

export function Button({ title, icon, onPress, secondary, disabled, style }) {
  const color = secondary ? colors.ink : colors.onAccent;
  return <TouchableOpacity accessibilityRole="button" accessibilityState={{ disabled: Boolean(disabled) }}
    disabled={disabled} onPress={onPress} style={[styles.button, secondary && styles.secondary, disabled && styles.disabled, style]}>
    {!!icon && <Ionicons name={icon} size={20} color={color} />}
    <Text style={[styles.buttonText, { color }]}>{title}</Text>
  </TouchableOpacity>;
}

export function TextAction({ title, icon, onPress }) {
  return <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.textAction}>
    {!!icon && <Ionicons name={icon} size={18} color={colors.accent} />}
    <Text style={styles.link}>{title}</Text>
  </TouchableOpacity>;
}

export function Search({ value, onChangeText, placeholder = 'Search locations in NSW' }) {
  return <View style={styles.search}>
    <Ionicons name="search-outline" size={22} color={colors.muted} />
    <TextInput accessibilityLabel="Search locations" value={value} onChangeText={onChangeText}
      placeholder={placeholder} placeholderTextColor={colors.muted} autoCorrect={false}
      returnKeyType="search" style={styles.input} />
    {!!value && <IconButton icon="close-circle-outline" label="Clear search" onPress={() => onChangeText('')} />}
  </View>;
}

export function Chips({ options, value, onChange }) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
    {options.map((option) => {
      const selected = option === value;
      return <TouchableOpacity key={option} accessibilityRole="button" accessibilityState={{ selected }}
        onPress={() => onChange(option)} style={[styles.chip, selected && styles.activeChip]}>
        <Text style={[styles.chipText, selected && styles.activeChipText]}>{option === 'Coastal' ? 'Coast' : option}</Text>
      </TouchableOpacity>;
    })}
  </ScrollView>;
}

export function Rating({ spotId, count = false }) {
  const { reviews, status, average } = useReviews(spotId);
  const label = status === 'loading' ? 'Loading ratings' : status === 'error' ? 'Ratings unavailable'
    : reviews.length ? average.toFixed(1) : 'No ratings yet';
  return <View style={styles.rating}>
    <Ionicons name="star-outline" size={16} color={colors.highlight} />
    <Text style={styles.ratingText}>{label}</Text>
    {count && reviews.length > 0 && <Text style={styles.muted}>({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</Text>}
  </View>;
}

export function SpotCard({ place, featured = false, large = false, bookmark = true }) {
  const { isSaved, toggleSaved, loading, error } = useSaved();
  const saved = isSaved(place.id);
  const immersive = featured || large;
  return <View style={[styles.card, immersive && styles.featuredCard]}>
    <TouchableOpacity style={[styles.cardLink, immersive && styles.featuredLink]} accessibilityRole="button"
      accessibilityLabel={'View ' + place.name} onPress={() => router.push('/spot/' + place.id)}>
      <SpotImage key={place.id} place={place} style={immersive ? [styles.hero, featured && styles.featuredPhoto] : styles.thumb} />
      <View style={[styles.cardDetails, immersive && styles.featuredDetails]}>
        <Text style={styles.category}>{place.category}</Text>
        <Text style={immersive ? styles.sectionHeading : styles.cardTitle}>{place.name}</Text>
        <Text style={styles.muted}>{place.location}</Text>
        <Rating spotId={place.id} count={featured} />
      </View>
    </TouchableOpacity>
    {bookmark && <IconButton icon={saved ? 'bookmark' : 'bookmark-outline'} disabled={loading || Boolean(error)}
      style={immersive ? styles.heroBookmark : undefined}
      label={(saved ? 'Remove bookmark for ' : 'Save ') + place.name} onPress={() => toggleSaved(place)} />}
  </View>;
}

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 32, gap: 18, width: '100%', maxWidth: 640, alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  fill: { flex: 1 },
  heading: { color: colors.ink, fontFamily: editorialFont, fontSize: 38, letterSpacing: -1 },
  stackHeading: { fontSize: 27 },
  sectionHeading: { color: colors.ink, fontFamily: editorialFont, fontSize: 24 },
  body: { color: colors.body, fontSize: 15, lineHeight: 23 },
  muted: { color: colors.muted, fontSize: 13 },
  link: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  textAction: { minHeight: 44, gap: 6, alignItems: 'center', flexDirection: 'row' },
  iconButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  button: { minHeight: 52, paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', gap: 8,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent, borderRadius: 14 },
  secondary: { backgroundColor: colors.secondary },
  disabled: { opacity: 0.55 },
  buttonText: { fontSize: 16, fontWeight: '800', textAlign: 'center', flexShrink: 1 },
  search: { minHeight: 52, backgroundColor: colors.card, borderRadius: 18,
    paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, minHeight: 50, color: colors.ink, fontSize: 16 },
  chips: { gap: 8, flexGrow: 1 },
  chip: { backgroundColor: colors.secondary, borderRadius: 24, paddingHorizontal: 15, minHeight: 44, flexGrow: 1,
    alignItems: 'center', justifyContent: 'center' },
  activeChip: { backgroundColor: colors.accent },
  chipText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  activeChipText: { color: colors.onAccent },
  card: { flexDirection: 'row', alignItems: 'center', padding: 10, paddingRight: 4, backgroundColor: colors.card,
    borderRadius: 22, shadowColor: colors.ink, shadowOpacity: 0.09, shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  featuredCard: { padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'stretch' },
  cardLink: { flex: 1, flexDirection: 'row', gap: 12, alignItems: 'center' },
  featuredLink: { flex: 0, flexDirection: 'column', alignItems: 'stretch', gap: 0 },
  thumb: { width: 79, height: 82, borderRadius: 16 },
  hero: { width: '100%', aspectRatio: 1.65, borderRadius: 22 },
  featuredPhoto: { aspectRatio: 1.28 },
  category: { color: colors.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  cardDetails: { flex: 1, gap: 4 },
  featuredDetails: { flex: 0, padding: 17 },
  cardTitle: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  heroBookmark: { position: 'absolute', top: 12, right: 12, borderRadius: 24, backgroundColor: colors.card },
  rating: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 5 },
  ratingText: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  panel: { backgroundColor: colors.card, borderRadius: 20, padding: 16, gap: 8 },
});
