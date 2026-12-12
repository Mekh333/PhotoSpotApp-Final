import { Alert, Linking, Platform } from 'react-native';

export async function openLink(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open the link', 'Check your connection and try again.');
  }
}

export function openDirections(place, provider = Platform.OS === 'ios' ? 'apple' : 'google') {
  const destination = encodeURIComponent(place.destination);
  return openLink(provider === 'apple'
    ? 'https://maps.apple.com/?daddr=' + destination
    : 'https://www.google.com/maps/dir/?api=1&destination=' + destination);
}
