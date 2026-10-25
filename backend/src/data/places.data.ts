import { Place } from '../types';

export const mockPlaces: Place[] = [
  {
    id: 'barabati-fort',
    name: 'Barabati Fort & Moat',
    subtitle: '14th-century ruins & lush moat',
    description:
      "Constructed in the 14th century by the Ganga dynasty, the surviving stone gateway and earthen moat now host tranquil gardens, towering banyan trees, and quiet ruins steeped in Odisha's warrior history.",
    category: 'heritage',
    distance: '4.2 km away',
    duration: '1.5–2 hrs',
    entryFee: 'Free',
    rating: 4.6,
    reviewCount: 1240,
    bestTime: '4 PM – Dusk',
    imageUrl:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    location: 'Bidanasi, Cuttack • 4.2 km from City Centre',
    isCuratorsPick: true,
    fieldNotes: [
      {
        title: 'Moat Walkway',
        description:
          'A scenic paved promenade circles the tranquil water perimeter, ideal for birdwatching and architectural photography.',
        icon: 'nature_people',
      },
      {
        title: 'Footwear Recommendation',
        description:
          'Wear comfortable flat shoes or trainers if you plan to ascend the historic nine-storeyed earthen mound remains.',
        icon: 'hiking',
      },
      {
        title: 'Visiting Hours',
        description:
          'Open daily from sunrise to 6:30 PM. The softest ambient lighting occurs between 4:30 and 5:45 PM.',
        icon: 'door_front',
      },
    ],
    quotes: [
      {
        quote:
          'The gentle river breeze near the moat corner behind the stadium is completely unmatched around 5:00 PM.',
        author: 'Debasis S.',
        role: 'Frequent walker',
      },
      {
        quote:
          'Look closely for the ancient carved lion motifs on the red stone pillars near the eastern entrance.',
        author: 'Meera T.',
        role: 'Heritage architect',
      },
    ],
    nearbyPlaces: ['maritime-museum', 'deer-park', 'filigree-lane'],
  },
  {
    id: 'maritime-museum',
    name: 'Odisha State Maritime Museum',
    subtitle: 'Riverside naval heritage at Jobra',
    description:
      "Air-conditioned galleries showcasing Kalinga's historic maritime voyages across Bali and Sumatra, located on the picturesque Jobra barrage embankment overlooking the Mahanadi river.",
    category: 'heritage',
    distance: '6.5 km',
    duration: '2.5 hrs',
    entryFee: '₹20',
    rating: 4.7,
    reviewCount: 980,
    bestTime: '11 AM – 3 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    location: 'Jobra Road, Cuttack',
    isCuratorsPick: true,
    fieldNotes: [
      {
        title: 'Colonial Workshops',
        description:
          'Marvel at the restored 19th-century British lighthouse mechanisms and antique timber ships.',
        icon: 'sailing',
      },
    ],
  },
  {
    id: 'biju-patnaik-park',
    name: 'Biju Patnaik Park',
    subtitle: 'Tranquil trails & boating lake',
    description:
      'Lush landscaped gardens featuring weeping willows, walking tracks, boating lake, and morning bird watching spots.',
    category: 'nature',
    distance: '3.1 km',
    duration: '1.5 hrs',
    entryFee: 'Free',
    rating: 4.4,
    reviewCount: 650,
    bestTime: '6 AM – 9 AM',
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    location: 'Tulasipur, Cuttack',
  },
  {
    id: 'naraj-barrage',
    name: 'Naraj Barrage & Sunset Point',
    subtitle: 'River confluence & birdwatching',
    description:
      'A breathtaking panorama where the mighty Mahanadi river splits into the Kathajodi. Watch glowing orange sun reflections and winter migratory birds.',
    category: 'nature',
    distance: '12 km',
    duration: '3 hrs',
    entryFee: 'Free',
    rating: 4.8,
    reviewCount: 1420,
    bestTime: '4:30 PM – 6:30 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
    location: 'Naraj, Cuttack',
    isCuratorsPick: true,
  },
  {
    id: 'dhabaleswar-temple',
    name: 'Dhabaleswar Temple Island',
    subtitle: 'Hanging bridge over Mahanadi',
    description:
      'A sacred island temple surrounded by river waters, accessed via a dramatic suspension pedestrian bridge.',
    category: 'adventure',
    distance: '18 km',
    duration: '3.5 hrs',
    entryFee: 'Free',
    rating: 4.5,
    reviewCount: 1100,
    bestTime: 'Morning or late afternoon',
    imageUrl:
      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
    location: 'Dhabaleswar Island, Cuttack',
  },
  {
    id: 'filigree-lane',
    name: 'Choudhury Bazar Filigree Lane',
    subtitle: '500-year-old silver Tarakasi guild',
    description:
      'Intricate silver filigree (Tarakasi) artisan ateliers where silversmiths twist paper-thin silver wires into jewelry and divine figurines.',
    category: 'craft',
    distance: '2.8 km',
    duration: '1.5 hrs',
    entryFee: 'Free',
    rating: 4.9,
    reviewCount: 890,
    bestTime: '2 PM – 6 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    location: 'Choudhury Bazar, Cuttack',
  },
];
