export const places = [
  { id: '1', name: 'McMahons Point', location: 'North Sydney, NSW', category: 'City',
    file: 'Sydney at night from McMahons Point.jpg', credit: 'Andrew Milling · Public Domain Mark', image: require('../assets/spots/mcmahons.jpg'), destination: 'Blues Point Reserve, McMahons Point NSW',
    description: 'Frame the Harbour Bridge from the waterfront at Blues Point Reserve. At blue hour, bridge lights and passing ferries give you contrasting subjects.' },
  { id: '2', name: 'Blue Mountains', location: 'Katoomba, NSW', category: 'Nature',
    file: 'Three Sisters from echo point.jpg', credit: 'MrActiniuM · CC BY-SA 4.0', image: require('../assets/spots/blue-mountains.jpg'), destination: 'Echo Point Lookout, Katoomba NSW',
    description: 'Photograph the Three Sisters from Echo Point. A longer lens can isolate the sandstone formations when mist settles into the Jamison Valley.' },
  { id: '3', name: 'Bondi Beach', location: 'Sydney, NSW', category: 'Coastal',
    file: 'Bondi Beach.jpg', credit: 'Rabin Tuladhar · CC BY-SA 3.0', image: require('../assets/spots/bondi.jpg'), destination: 'Bondi Beach, Bondi NSW',
    description: 'Look for breaking waves and surfers along the main beach. Start at the southern headland for a higher viewpoint across the bay.' },
  { id: '4', name: 'Royal National Park', location: 'Audley, NSW', category: 'Nature',
    file: 'Audley Weir, Royal National Park.jpg', credit: 'Chris.sherlock2 · CC BY-SA 4.0', image: require('../assets/spots/audley.jpg'), destination: 'Audley Dance Hall, Royal National Park NSW',
    description: 'Walk the riverside picnic area at Audley to photograph reflections and bushland. Soft morning light works well around the Hacking River.' },
  { id: '5', name: "Wendy Whiteley's Secret Garden", location: 'Lavender Bay, NSW', category: 'Hidden Gems',
    file: '(1)Wendy Whiteleys Garden 101.jpg', credit: 'Sardaka · CC BY-SA 3.0', image: require('../assets/spots/secret-garden.jpg'), destination: "Wendy Whiteley's Secret Garden, Lavender Bay NSW",
    description: 'Follow the garden paths at Lavender Bay for shaded foliage, sculpture details and glimpses of the harbour.' },
];

export const categories = ['All', 'Nature', 'City', 'Coastal', 'Hidden Gems'];

export function searchPlaces(search, category) {
  const words = search.toLowerCase().trim().split(/\s+/);
  return places.filter((place) => {
    const text = [place.name, place.location, place.destination, place.category].join(' ').toLowerCase();
    return (category === 'All' || place.category === category) && words.every((word) => text.includes(word));
  });
}
