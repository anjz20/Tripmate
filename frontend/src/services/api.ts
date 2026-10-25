import { Platform } from 'react-native';
import { Place, Itinerary, CommunityPost, ChatMessage } from '../types';

// Android emulator maps 10.0.2.2 to host localhost, iOS simulator uses localhost
const API_BASE = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: 'http://localhost:5000/api',
});

// Fallback Mock Datasets
const fallbackPlaces: Place[] = [
  {
    id: 'barabati-fort',
    name: 'Barabati Fort & Moat',
    subtitle: '14th-century ruins & lush moat',
    description:
      "Constructed in the 14th century by the Ganga dynasty, the surviving stone gateway and earthen moat now host tranquil gardens, towering banyan trees, and quiet ruins steeped in Odisha's warrior history.",
    category: 'heritage',
    distance: '4.2 km away',
    duration: '1.5–2 hrs',
    entryFee: 'Free entry',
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
    nearbyPlaces: ['maritime-museum', 'deer-park'],
  },
  {
    id: 'maritime-museum',
    name: 'Odisha State Maritime Museum',
    subtitle: 'Riverside naval heritage at Jobra',
    description:
      "Air-conditioned galleries showcasing Kalinga's historic maritime voyages across Bali and Sumatra, located on the picturesque Jobra barrage embankment.",
    category: 'heritage',
    distance: '6.5 km',
    duration: '2.5 hrs',
    entryFee: '₹20 entry',
    rating: 4.7,
    reviewCount: 980,
    bestTime: '11 AM – 3 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    location: 'Jobra Road, Cuttack',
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
    entryFee: 'Free entry',
    rating: 4.4,
    reviewCount: 650,
    bestTime: '6 AM – 9 AM',
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    location: 'Tulasipur, Cuttack',
  },
  {
    id: 'naraj-barrage',
    name: 'Naraj Barrage',
    subtitle: 'River confluence & birdwatching',
    description:
      'Where the Mahanadi splits into the Kathajodi. Watch glowing orange sun reflections and winter migratory birds.',
    category: 'nature',
    distance: '12 km',
    duration: '3 hrs',
    entryFee: 'Sunset spot',
    rating: 4.8,
    reviewCount: 1420,
    bestTime: '4:30 PM – 6:30 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
    location: 'Naraj, Cuttack',
  },
  {
    id: 'dhabaleswar-temple',
    name: 'Dhabaleswar Temple',
    subtitle: 'Hanging bridge over Mahanadi',
    description:
      'A sacred island temple surrounded by river waters, accessed via a dramatic suspension pedestrian bridge.',
    category: 'adventure',
    distance: '18 km',
    duration: '3.5 hrs',
    entryFee: 'Island gem',
    rating: 4.5,
    reviewCount: 1100,
    bestTime: 'Late afternoon',
    imageUrl:
      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
    location: 'Dhabaleswar Island, Cuttack',
  },
];

const fallbackItinerary: Itinerary = {
  id: 'cuttack-day-trip',
  title: 'Your day in Cuttack',
  date: 'Saturday, Oct 14',
  totalDuration: '8 hours',
  allocatedBudget: 1000,
  estimatedExpense: 850,
  remainingBuffer: 150,
  budgetUtilizationPercent: 85,
  expenseBreakdown: {
    transport: 180,
    food: 420,
    entry: 250,
  },
  stops: [
    {
      id: 'stop-1',
      stopNumber: 1,
      time: '09:00 AM',
      title: 'Barabati Fort & Moat',
      tag: 'Heritage Walk • 1.5 hrs',
      duration: '1.5 hrs',
      description:
        'Beat the afternoon heat. Walk through the 9-storey ruins and ancient moat gardens surrounded by historic stone architecture.',
      expense: '₹0 entry • ₹50 Coconut water',
      imageUrl:
        'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      placeId: 'barabati-fort',
    },
    {
      id: 'stop-2',
      stopNumber: 2,
      time: '11:00 AM',
      title: 'Odisha State Maritime Museum, Jobra',
      tag: 'Culture & River • 2 hrs',
      duration: '2 hrs',
      description:
        "Air-conditioned galleries showcasing Kalinga's ancient voyages, plus the peaceful Jobra barrage vista across the wide waters.",
      expense: '₹20 ticket • Auto: ₹60',
      imageUrl:
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
      placeId: 'maritime-museum',
    },
    {
      id: 'stop-3',
      stopNumber: 3,
      time: '01:15 PM',
      title: 'Authentic Cuttack Lunch & Street Treats',
      tag: 'Food Trail • 1 hr',
      duration: '1 hr',
      description:
        'Raghu Dahibara or local Chhena Poda stall. Includes cool buttermilk refresher to rejuvenate before the afternoon heat settles.',
      expense: '₹220 approx for two',
      imageUrl:
        'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'stop-4',
      stopNumber: 4,
      time: '03:00 PM',
      title: 'Silver Filigree (Tarakasi) Artisan Workshop',
      tag: 'Local Craft • 1 hr',
      duration: '1 hr',
      description:
        'Witness the 500-year-old Cuttack filigree metalwork tradition at Choudhury Bazar. Chat directly with generational silversmiths.',
      expense: '₹0 visit • Souvenirs optional',
      imageUrl:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'stop-5',
      stopNumber: 5,
      time: '04:45 PM',
      title: 'Mahanadi Riverside Sunset at Naraj / Deer Park',
      tag: 'Scenic Sunset • 2 hrs',
      duration: '2 hrs',
      description:
        'Golden hour reflection over the confluence. Sip clay cup masala chai in the soothing river breeze as daylight softens.',
      expense: '₹40 chai & snack • Auto: ₹100',
      imageUrl:
        'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
      placeId: 'naraj-barrage',
    },
  ],
  curatorsTip:
    'Autos accept UPI QR codes readily in Cuttack, but keep ₹100 in cash notes for riverside street chai stalls and temple prasad.',
};

const fallbackPosts: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Ananya Ray',
    authorRole: 'Born & raised in Cuttack',
    authorAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: '2h ago',
    title: 'A peaceful evening away from the crowds',
    story:
      'Skip the crowded ghats. Walk past the old stone bund around 5:30 PM. The breeze is cool, locals fly kites, and there is a 40-year-old tea vendor who serves ginger lemon chai in clay kulhads for ₹10.',
    location: 'Kathajodi Riverbed, nr Khan Nagar',
    imageUrl:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    spentAmount: 'Spent: ₹20',
    tags: ['Spent: ₹20', 'Solo & Solitude', 'Sunset View'],
    category: 'nature',
    likesCount: 142,
    commentsCount: 28,
  },
  {
    id: 'post-2',
    authorName: 'Subrat Mishra',
    authorRole: 'Local Foodie • 34 tips',
    authorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    createdAt: 'Yesterday',
    title: 'The unsung hero of morning Dahibara',
    story:
      "Everyone knows the famous stalls, but Bapi's handcart opens at 6:30 AM and is sold out by 9:30 AM. Ask for extra aloodum gravy and the cooling dahi water. Authentic soul food.",
    location: 'Bidanasi Chhak, Cuttack',
    imageUrl:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    spentAmount: '₹40 per plate',
    tags: ['₹40 per plate', '6:30 AM – 9:30 AM', 'Cash only'],
    category: 'food',
    likesCount: 218,
    commentsCount: 46,
    isLiked: true,
  },
  {
    id: 'post-3',
    authorName: 'Priya Patnaik',
    authorRole: 'History enthusiast',
    authorAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    createdAt: '3d ago',
    title: 'Secret shadow arches inside the 9-storey fort',
    story:
      'Most visitors only walk up to the moat. Step through the western stone portal between 4:00 and 5:00 PM when the sunlight aligns with the ancient lateral pillars. It’s quiet and truly magical.',
    location: 'Barabati Fort Ruins',
    imageUrl:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    spentAmount: 'Free entry',
    tags: ['Heritage Walk', 'Photography', 'Quiet Spot'],
    category: 'gems',
    likesCount: 98,
    commentsCount: 14,
    isBookmarked: true,
  },
];

export const api = {
  // Places
  async getPlaces(category?: string, search?: string): Promise<Place[]> {
    try {
      const query = new URLSearchParams();
      if (category) query.append('category', category);
      if (search) query.append('search', search);

      const res = await fetch(`${API_BASE}/places?${query.toString()}`);
      if (res.ok) {
        const data = await res.json();
        return data.places || fallbackPlaces;
      }
    } catch (e) {
      // offline fallback
    }
    return fallbackPlaces;
  },

  async getPlaceById(id: string): Promise<Place> {
    try {
      const res = await fetch(`${API_BASE}/places/${id}`);
      if (res.ok) {
        const data = await res.json();
        return data.place;
      }
    } catch (e) {
      // fallback
    }
    return fallbackPlaces.find((p) => p.id === id) || fallbackPlaces[0];
  },

  // Itinerary
  async getItinerary(): Promise<Itinerary> {
    try {
      const res = await fetch(`${API_BASE}/itineraries`);
      if (res.ok) {
        const data = await res.json();
        return data.itinerary || fallbackItinerary;
      }
    } catch (e) {}
    return fallbackItinerary;
  },

  async planTrip(preferences: any): Promise<Itinerary> {
    try {
      const res = await fetch(`${API_BASE}/planner/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences),
      });
      if (res.ok) {
        const data = await res.json();
        return data.itinerary;
      }
    } catch (e) {}
    return {
      ...fallbackItinerary,
      allocatedBudget: preferences.budget || 1000,
    };
  },

  // Chatbot
  async sendChatMessage(message: string): Promise<ChatMessage> {
    try {
      const res = await fetch(`${API_BASE}/chatbot/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.message;
      }
    } catch (e) {}

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `Looking into "${message}" for you! Checking local timings and tranquil spots around Cuttack.`,
      suggestedChips: [
        'Show Dahibara spots under ₹100',
        'Barabati + Silver Filigree route',
        'Quiet sunset spots near Mahanadi',
      ],
    };
  },

  // Community
  async getCommunityPosts(category?: string): Promise<CommunityPost[]> {
    try {
      const query = category ? `?category=${category}` : '';
      const res = await fetch(`${API_BASE}/community${query}`);
      if (res.ok) {
        const data = await res.json();
        return data.posts || fallbackPosts;
      }
    } catch (e) {}
    return fallbackPosts;
  },

  async createCommunityPost(post: Partial<CommunityPost>): Promise<CommunityPost> {
    try {
      const res = await fetch(`${API_BASE}/community`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      if (res.ok) {
        const data = await res.json();
        return data.post;
      }
    } catch (e) {}

    return {
      id: `post-${Date.now()}`,
      authorName: 'Ananya Ray',
      authorRole: 'Local Explorer',
      authorAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      createdAt: 'Just now',
      title: post.title || 'New Discovery',
      story: post.story || '',
      location: post.location || 'Cuttack, Odisha',
      imageUrl:
        post.imageUrl ||
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      spentAmount: post.spentAmount || '₹50',
      tags: ['Local Gem', 'Fresh Pick'],
      category: 'gems',
      likesCount: 1,
      commentsCount: 0,
      isLiked: true,
    };
  },
};
