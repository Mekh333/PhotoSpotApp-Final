import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSaved } from '../context/SavedContext';
import { useReviews } from '../context/ReviewsContext';
import { SpotImage } from './SpotTools';

export const colors = {
  canvas: '#000000', slate: '#1C2636', border: '#334155', dark: '#0F172A',
  ink: '#F5F8FC', muted: '#AABACD', cyan: '#34B9E9',
};

export function Page({ children, tab = false, contentStyle }) {
  return (
    <SafeAreaView style={styles.page} edges={tab ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, contentStyle]}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function IconButton({ icon, label, onPress, color = colors.cyan, style, disabled }) {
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
  const color = secondary ? colors.ink : colors.dark;
  return <TouchableOpacity accessibilityRole="button" accessibilityState={{ disabled: Boolean(disabled) }}
    disabled={disabled} onPress={onPress} style={[styles.button, secondary && styles.secondary, disabled && styles.disabled, style]}>
    {!!icon && <Ionicons name={icon} size={20} color={color} />}
    <Text style={[styles.buttonText, { color }]}>{title}</Text>
  </TouchableOpacity>;
}

export function TextAction({ title, icon, onPress }) {
  return <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.textAction}>
    {!!icon && <Ionicons name={icon} size={18} color={colors.cyan} />}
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
    <Ionicons name="star-outline" size={16} color={colors.cyan} />
    <Text style={styles.ratingText}>{label}</Text>
    {count && reviews.length > 0 && <Text style={styles.muted}>({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</Text>}
  </View>;
}

export function SpotCard({ place, featured = false, bookmark = true }) {
  const { isSaved, toggleSaved, loading, error } = useSaved();
  const saved = isSaved(place.id);
  return <View style={[styles.card, featured && styles.featuredCard]}>
    <TouchableOpacity style={[styles.cardLink, featured && styles.featuredLink]} accessibilityRole="button"
      accessibilityLabel={'View ' + place.name} onPress={() => router.push('/spot/' + place.id)}>
      <SpotImage key={place.id} place={place} style={featured ? styles.hero : styles.thumb} />
      <View style={[styles.cardDetails, featured && styles.featuredDetails]}>
        <Text style={featured ? styles.sectionHeading : styles.cardTitle}>{place.name}</Text>
        <Text style={styles.muted}>{place.location}</Text>
        <Rating spotId={place.id} count={featured} />
      </View>
    </TouchableOpacity>
    {bookmark && <IconButton icon={saved ? 'bookmark' : 'bookmark-outline'} disabled={loading || Boolean(error)}
      style={featured ? styles.heroBookmark : undefined}
      label={(saved ? 'Remove bookmark for ' : 'Save ') + place.name} onPress={() => toggleSaved(place)} />}
  </View>;
}

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 28, gap: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  fill: { flex: 1 },
  heading: { color: colors.ink, fontSize: 31, fontWeight: '800', letterSpacing: -0.5 },
  stackHeading: { fontSize: 23 },
  sectionHeading: { color: colors.ink, fontSize: 21, fontWeight: '800' },
  body: { color: colors.muted, fontSize: 15, lineHeight: 21 },
  muted: { color: colors.muted, fontSize: 13 },
  link: { color: colors.cyan, fontSize: 14, fontWeight: '700' },
  textAction: { minHeight: 44, gap: 6, alignItems: 'center', flexDirection: 'row' },
  iconButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  button: { minHeight: 52, paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', gap: 8,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cyan, borderRadius: 14 },
  secondary: { backgroundColor: colors.slate, borderColor: colors.border, borderWidth: 1 },
  disabled: { opacity: 0.55 },
  buttonText: { fontSize: 16, fontWeight: '800', textAlign: 'center', flexShrink: 1 },
  search: { minHeight: 52, backgroundColor: colors.slate, borderColor: colors.border, borderWidth: 1, borderRadius: 14,
    paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, minHeight: 50, color: colors.ink, fontSize: 16 },
  chips: { gap: 8, flexGrow: 1 },
  chip: { backgroundColor: colors.slate, borderRadius: 24, paddingHorizontal: 15, minHeight: 39, flexGrow: 1,
    alignItems: 'center', justifyContent: 'center' },
  activeChip: { backgroundColor: colors.cyan },
  chipText: { color: colors.muted, fontSize: 14, fontWeight: '700' },
  activeChipText: { color: colors.dark },
  card: { flexDirection: 'row', alignItems: 'center', padding: 10, paddingRight: 4, backgroundColor: colors.slate,
    borderRadius: 18, overflow: 'hidden' },
  featuredCard: { padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'stretch' },
  cardLink: { flex: 1, flexDirection: 'row', gap: 12, alignItems: 'center' },
  featuredLink: { flex: 0, flexDirection: 'column', alignItems: 'stretch', gap: 0 },
  thumb: { width: 79, height: 82, borderRadius: 16 },
  hero: { width: '100%', aspectRatio: 2.04, borderRadius: 18 },
  cardDetails: { flex: 1, gap: 4 },
  featuredDetails: { flex: 0, padding: 14, paddingRight: 64 },
  cardTitle: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  heroBookmark: { position: 'absolute', bottom: 20, right: 14, borderRadius: 24, backgroundColor: colors.dark },
  rating: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 5 },
  ratingText: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  panel: { backgroundColor: colors.slate, borderRadius: 16, padding: 14, gap: 8 },
});
