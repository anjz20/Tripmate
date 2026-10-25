import { CommunityPost } from '../types';

export const mockCommunityPosts: CommunityPost[] = [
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
    spentAmount: '₹20',
    tags: ['Spent: ₹20', 'Solo & Solitude', 'Sunset View'],
    category: 'nature',
    likesCount: 142,
    commentsCount: 28,
    isLiked: false,
    isBookmarked: false,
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
    isBookmarked: false,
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
    isLiked: false,
    isBookmarked: true,
  },
  {
    id: 'post-4',
    authorName: 'Priyanka M.',
    authorRole: 'Local Explorer',
    authorAvatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    createdAt: '5d ago',
    title: 'Best Dahibara Aloodum spot near Bidanasi',
    story:
      'Locals queue at 7 AM for the spicy ghugni broth with crushed sev and coriander chutney.',
    location: 'Bidanasi, Cuttack',
    imageUrl:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    spentAmount: '₹35',
    tags: ['Street Food', 'Breakfast', 'Budget Pick'],
    category: 'food',
    likesCount: 165,
    commentsCount: 31,
  },
  {
    id: 'post-5',
    authorName: 'Rahul P.',
    authorRole: 'Architect & Photographer',
    authorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    createdAt: '1w ago',
    title: 'Hidden sunset steps behind Barabati moat',
    story:
      'Bring a book and watch kingfishers dive in total silence right as the temple bells ring.',
    location: 'Barabati Moat, Cuttack',
    imageUrl:
      'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=800&q=80',
    spentAmount: 'Free',
    tags: ['Sunset Bench', 'Birdwatching', 'Under ₹100'],
    category: 'weekend',
    likesCount: 189,
    commentsCount: 22,
  },
];
