export interface Place {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: 'heritage' | 'nature' | 'food' | 'craft' | 'adventure';
  distance: string;
  duration: string;
  entryFee: string;
  rating: number;
  reviewCount: number;
  bestTime: string;
  imageUrl: string;
  location: string;
  isCuratorsPick?: boolean;
  fieldNotes?: {
    title: string;
    description: string;
    icon: string;
  }[];
  quotes?: {
    quote: string;
    author: string;
    role: string;
  }[];
  nearbyPlaces?: string[];
}

export interface ItineraryStop {
  id: string;
  stopNumber: number;
  time: string;
  title: string;
  tag: string;
  duration: string;
  description: string;
  expense: string;
  expenseDetails?: string;
  imageUrl: string;
  placeId?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  date: string;
  totalDuration: string;
  allocatedBudget: number;
  estimatedExpense: number;
  remainingBuffer: number;
  budgetUtilizationPercent: number;
  expenseBreakdown: {
    transport: number;
    food: number;
    entry: number;
  };
  stops: ItineraryStop[];
  curatorsTip: string;
}

export interface TripPlanRequest {
  budget: number | string;
  duration: string; // '2-3 hrs' | 'Half day' | 'Full day'
  moods: string[];
  companion: string; // 'Solo' | 'Couple' | 'Friends' | 'Family'
  transport: string; // 'Walk / Auto' | 'Bike / Scooter' | 'Private Car / Cab' | 'Public Transit'
  notes?: string;
  city?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  createdAt: string;
  title: string;
  story: string;
  location: string;
  imageUrl: string;
  spentAmount: string;
  tags: string[];
  category: 'all' | 'gems' | 'food' | 'nature' | 'weekend' | 'budget';
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  suggestedChips?: string[];
  stopsPreview?: {
    stepNumber: number;
    tag: string;
    title: string;
    location: string;
    time: string;
    cost: string;
    note: string;
    rating: number;
    imageUrl: string;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  city?: string;
  avatarUrl?: string;
}
