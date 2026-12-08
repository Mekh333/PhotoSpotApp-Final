export const places = [
  { id: '1', name: 'McMahons Point', location: 'Sydney Harbour, NSW', category: 'City',
    latitude: -33.8489, longitude: 151.2045,
    file: 'Sydney at night from McMahons Point.jpg', credit: 'Andrew Milling · Public Domain Mark', image: require('../assets/spots/mcmahons.jpg'), destination: 'Blues Point Reserve, McMahons Point NSW',
    description: 'Frame the Harbour Bridge from the waterfront at Blues Point Reserve. At blue hour, bridge lights and passing ferries give you contrasting subjects.',
    bestTime: 'Blue hour · bridge lights and ferry trails', tips: 'Use a tripod from the public paths and keep clear of the waterfront edge.' },
  { id: '2', name: 'Blue Mountains', location: 'Echo Point, Katoomba, NSW', category: 'Nature',
    latitude: -33.7320, longitude: 150.3122,
    file: 'Three Sisters from echo point.jpg', credit: 'MrActiniuM · CC BY-SA 4.0', image: require('../assets/spots/blue-mountains.jpg'), destination: 'Echo Point Lookout, Katoomba NSW',
    description: 'Photograph the Three Sisters from Echo Point. A longer lens can isolate the sandstone formations when mist settles into the Jamison Valley.',
    bestTime: 'Early morning · mist over the valley', tips: 'Keep behind the lookout barriers and check tracks for closures before walking.' },
  { id: '6', name: 'Dudley Page Reserve', location: 'Dover Heights, Sydney, NSW', category: 'City',
    latitude: -33.8702, longitude: 151.2813,
    file: 'Dudley Page Reserve.jpg', credit: 'Bengt Nyman · CC BY 2.0 · resized', image: require('../assets/spots/dudley-page.jpg'),
    destination: 'Dudley Page Reserve, Dover Heights NSW',
    description: 'Use the open lawn in Dover Heights to frame the Sydney skyline and harbour from the east.',
    bestTime: 'Sunset · skyline silhouettes', tips: 'Photograph from the public reserve and keep paths clear when setting up a tripod.' },
  { id: '7', name: 'Wedding Cake Rock', location: 'Royal National Park, NSW', category: 'Coastal',
    latitude: -34.1097, longitude: 151.1524,
    file: 'Wedding Cake Rock.jpg', credit: 'Chapman Brownlow · CC BY-SA 4.0 · resized', image: require('../assets/spots/wedding-cake.jpg'),
    destination: 'Beachcomber Avenue car park, Bundeena NSW',
    description: 'White sandstone meets the Pacific. Reach the lookout via the Coast Track from Bundeena.',
    bestTime: 'Morning light · softer coastal contrast',
    tips: 'Use a wide lens from the marked trail. Stay behind barriers and off the rock. Check park alerts before visiting.' },
  { id: '3', name: 'Bondi Beach', location: 'Sydney, NSW', category: 'Coastal',
    latitude: -33.8915, longitude: 151.2767,
    file: 'Bondi Beach.jpg', credit: 'Rabin Tuladhar · CC BY-SA 3.0', image: require('../assets/spots/bondi.jpg'), destination: 'Bondi Beach, Bondi NSW',
    description: 'Look for breaking waves and surfers along the main beach. Start at the southern headland for a higher viewpoint across the bay.',
    bestTime: 'Sunrise · light over the ocean', tips: 'Stay on marked paths at the headland and leave room for other beachgoers.' },
  { id: '4', name: 'Royal National Park', location: 'Audley, NSW', category: 'Nature',
    latitude: -34.0777, longitude: 151.0547,
    file: 'Audley Weir, Royal National Park.jpg', credit: 'Chris.sherlock2 · CC BY-SA 4.0', image: require('../assets/spots/audley.jpg'), destination: 'Audley Dance Hall, Royal National Park NSW',
    description: 'Walk the riverside picnic area at Audley to photograph reflections and bushland. Soft morning light works well around the Hacking River.',
    bestTime: 'Morning · soft riverside light', tips: 'Use marked paths and check park alerts for current access.' },
  { id: '5', name: "Wendy Whiteley's Secret Garden", location: 'Lavender Bay, NSW', category: 'Hidden Gems',
    latitude: -33.8439, longitude: 151.2066,
    file: '(1)Wendy Whiteleys Garden 101.jpg', credit: 'Sardaka · CC BY-SA 3.0', image: require('../assets/spots/secret-garden.jpg'), destination: "Wendy Whiteley's Secret Garden, Lavender Bay NSW",
    description: 'Follow the garden paths at Lavender Bay for shaded foliage, sculpture details and glimpses of the harbour.',
    bestTime: 'Bright overcast · even light on foliage', tips: 'Keep to garden paths and take care on steps and uneven surfaces.' },
];

export const categories = ['All', 'City', 'Nature', 'Coastal', 'Hidden Gems'];

export function searchPlaces(search, category = 'All') {
  const words = search.toLowerCase().trim().split(/\s+/);
  return places.filter((place) => {
    const text = [place.name, place.location, place.destination, place.category].join(' ').toLowerCase();
    return (category === 'All' || place.category === category) && words.every((word) => text.includes(word));
  });
}
