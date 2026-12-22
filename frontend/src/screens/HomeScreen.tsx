import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {
  MapPin,
  ChevronDown,
  Sun,
  Search,
  SlidersHorizontal,
  Landmark,
  Leaf,
  Utensils,
  Footprints,
  Star,
  ChevronRight,
  Sparkles,
} from 'lucide-react-native';
import { BottomNav } from '../components/BottomNav';
import { RootScreenName } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

const CATEGORIES = [
  { label: 'Heritage', Icon: Landmark },
  { label: 'Nature', Icon: Leaf },
  { label: 'Food', Icon: Utensils },
  { label: 'Adventure', Icon: Footprints },
];

const TRENDING_PLACES = [
  {
    id: 'oaxaca',
    title: 'Oaxaca',
    subtitle: 'Mexico · Heritage',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dolomites',
    title: 'Dolomites',
    subtitle: 'Italy · Nature',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  },
];

const NEARBY_PLACES = [
  {
    id: 'arashiyama',
    title: 'Arashiyama Grove',
    distance: 'Bamboo trail · 6.2 km away',
    meta: 'Open 24 hours · Free entry',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'camellia',
    title: 'Camellia Tea House',
    distance: 'Moss garden · 1.4 km away',
    meta: '09:00 – 17:30 · ¥1,500',
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=300&q=80',
  },
];

const RECENTLY_VIEWED = [
  {
    id: 'gion',
    title: 'Gion Alley',
    city: 'Kyoto',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'uji',
    title: 'Uji Tea Studio',
    city: 'Uji',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=300&q=80',
  },
];

const API_BASE = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: 'http://localhost:5000/api',
});

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('Heritage');
  const [places, setPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchPlaces = async () => {
      try {
        const res = await fetch(`${API_BASE}/places`);
        const data = await res.json();
        if (active && data.success && Array.isArray(data.places)) {
          setPlaces(data.places);
        }
      } catch {
        // keep empty if offline
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchPlaces();
    return () => {
      active = false;
    };
  }, []);

  const heroPlace = places[0];
  const trendingPlaces = places.slice(1, 3);
  const nearbyPlaces = places.slice(3, 5);
  const recentPlaces = places.slice(0, 2);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Location & Greeting Header */}
        <View style={styles.headerRow}>
          <View>
            <TouchableOpacity
              style={styles.locationRow}
              onPress={() => onNavigate('Map')}
              activeOpacity={0.75}
            >
              <MapPin size={12} color="#8D5B3E" />
              <Text style={styles.locationText}>Kyoto, Japan</Text>
              <ChevronDown size={13} color="#6B726E" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Where to next?</Text>
          </View>

          <TouchableOpacity
            onPress={() => onNavigate('Profile')}
            activeOpacity={0.8}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Weather & Walkability Card */}
        <View style={styles.weatherCard}>
          <View style={styles.weatherLeft}>
            <View style={styles.weatherIconCircle}>
              <Sun size={18} color="#B87A56" />
            </View>
            <View>
              <Text style={styles.weatherTemp}>18°C · Crisp Morning</Text>
              <Text style={styles.weatherSub}>
                Ideal for temple walks until 11:00
              </Text>
            </View>
          </View>
          <Text style={styles.uvText}>UV 3</Text>
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => onNavigate('Search')}
          activeOpacity={0.85}
        >
          <Search size={16} color="#8B8E89" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>
            Search cities, temples, or cafés
          </Text>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => onNavigate('Filter')}
            activeOpacity={0.7}
          >
            <SlidersHorizontal size={15} color="#3B4540" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map(({ label, Icon }) => {
            const isActive = selectedCategory === label;
            return (
              <TouchableOpacity
                key={label}
                style={[styles.categoryPill, isActive && styles.categoryPillActive]}
                onPress={() => setSelectedCategory(label)}
                activeOpacity={0.8}
              >
                <Icon size={14} color={isActive ? '#FFFFFF' : '#16231D'} />
                <Text
                  style={[
                    styles.categoryLabel,
                    isActive && styles.categoryLabelActive,
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Editor's Pick Hero Card */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={() => onNavigate('PlaceDetails', { placeId: 'kiyomizu' })}
        >
          <ImageBackground
            source={{
              uri: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
            }}
            style={styles.heroCard}
            imageStyle={styles.heroCardImage}
          >
            <View style={styles.heroOverlay}>
              <View style={styles.heroTopRow}>
                <View style={styles.editorsPickPill}>
                  <Text style={styles.editorsPickText}>Editor's Pick</Text>
                </View>
                <View style={styles.ratingBadge}>
                  <Star size={12} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingValue}>4.9</Text>
                </View>
              </View>

              <View>
                <Text style={styles.heroLocation}>
                  Higashiyama Ward · Kyoto
                </Text>
                <Text style={styles.heroTitle}>
                  Kiyomizu-dera & Cedar Hills
                </Text>
                <Text style={styles.heroSubtitle}>
                  Quiet wooden terraces above lantern alleys at dawn.
                </Text>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Trending Places */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending places</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.trendingGrid}>
          {TRENDING_PLACES.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.trendingCard}
              activeOpacity={0.9}
              onPress={() => onNavigate('PlaceDetails', { placeId: item.id })}
            >
              <View style={styles.trendingImageWrap}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.trendingImage}
                />
                <View style={styles.trendingRatingPill}>
                  <Text style={styles.trendingRatingText}>{item.rating}</Text>
                </View>
              </View>
              <View style={styles.trendingInfo}>
                <Text style={styles.trendingTitle}>{item.title}</Text>
                <Text style={styles.trendingSub}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Explore Nearby */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore nearby</Text>
          <Text style={styles.withinText}>Within 8 km</Text>
        </View>

        <View style={styles.nearbyList}>
          {NEARBY_PLACES.map((place) => (
            <TouchableOpacity
              key={place.id}
              style={styles.nearbyCard}
              activeOpacity={0.85}
              onPress={() => onNavigate('PlaceDetails', { placeId: place.id })}
            >
              <Image source={{ uri: place.image }} style={styles.nearbyImage} />
              <View style={styles.nearbyInfo}>
                <Text style={styles.nearbyTitle}>{place.title}</Text>
                <Text style={styles.nearbyDistance}>{place.distance}</Text>
                <Text style={styles.nearbyMeta}>{place.meta}</Text>
              </View>
              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Trip Planner Banner */}
        <View style={styles.plannerCard}>
          <View style={styles.plannerTopRow}>
            <Text style={styles.plannerEyebrow}>AI TRIP PLANNER</Text>
            <View style={styles.sparkleCircle}>
              <Sparkles size={15} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.plannerTitle}>
            Craft a tailored route in seconds
          </Text>
          <Text style={styles.plannerSubtitle}>
            Balance pace, heritage stops, and local dining around your dates.
          </Text>

          <TouchableOpacity
            style={styles.plannerBtn}
            onPress={() => onNavigate('AITripPlanner')}
            activeOpacity={0.9}
          >
            <Text style={styles.plannerBtnText}>Plan my trip  →</Text>
          </TouchableOpacity>
        </View>

        {/* Recently Viewed */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently viewed</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.recentRow}
        >
          {RECENTLY_VIEWED.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.recentCard}
              activeOpacity={0.85}
              onPress={() => onNavigate('PlaceDetails', { placeId: item.id })}
            >
              <Image source={{ uri: item.image }} style={styles.recentImage} />
              <View>
                <Text style={styles.recentTitle}>{item.title}</Text>
                <Text style={styles.recentCity}>{item.city}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      <BottomNav currentScreen="Home" onNavigate={onNavigate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  scrollContent: {
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 100,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  locationText: {
    fontSize: 12,
    color: '#6B726E',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  weatherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EFECE6',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  weatherLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  weatherIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F6E8DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherEmoji: {
    fontSize: 16,
  },
  weatherTemp: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
  weatherSub: {
    fontSize: 11,
    color: '#6B726E',
    marginTop: 1,
  },
  uvText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B726E',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingLeft: 14,
    paddingRight: 6,
    height: 48,
    marginBottom: 14,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#16231D',
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 13,
    color: '#8B8E89',
  },
  filterBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2EFE9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    fontSize: 14,
  },
  categoriesRow: {
    gap: 8,
    paddingBottom: 16,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E4DC',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  categoryPillActive: {
    backgroundColor: '#133C2D',
    borderColor: '#133C2D',
  },
  categoryIcon: {
    fontSize: 13,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  categoryLabelActive: {
    color: '#FFFFFF',
  },
  heroCard: {
    height: 240,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 22,
  },
  heroCardImage: {
    borderRadius: 22,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(12, 22, 18, 0.36)',
    padding: 16,
    justifyContent: 'space-between',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editorsPickPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  editorsPickText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16231D',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingStar: {
    fontSize: 12,
    color: '#F59E0B',
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroLocation: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'serif',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  withinText: {
    fontSize: 11,
    color: '#6B726E',
  },
  trendingGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  trendingCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  trendingImageWrap: {
    position: 'relative',
  },
  trendingImage: {
    width: '100%',
    height: 120,
  },
  trendingRatingPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  trendingRatingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16231D',
  },
  trendingInfo: {
    padding: 10,
  },
  trendingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16231D',
  },
  trendingSub: {
    fontSize: 11,
    color: '#6B726E',
    marginTop: 2,
  },
  nearbyList: {
    gap: 10,
    marginBottom: 22,
  },
  nearbyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ECE8DF',
    gap: 12,
  },
  nearbyImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  nearbyInfo: {
    flex: 1,
  },
  nearbyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16231D',
    marginBottom: 2,
  },
  nearbyDistance: {
    fontSize: 11,
    color: '#6B726E',
    marginBottom: 2,
  },
  nearbyMeta: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8D5B3E',
  },
  nearbyChevron: {
    fontSize: 20,
    color: '#9CA3AF',
    paddingRight: 4,
  },
  plannerCard: {
    backgroundColor: '#133C2D',
    borderRadius: 22,
    padding: 20,
    marginBottom: 22,
  },
  plannerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  plannerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.72)',
    letterSpacing: 1.4,
  },
  sparkleCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  plannerTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'serif',
    marginBottom: 8,
  },
  plannerSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  plannerBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F3EE',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  plannerBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#133C2D',
  },
  recentRow: {
    gap: 10,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EFECE6',
    borderRadius: 14,
    padding: 8,
    paddingRight: 16,
  },
  recentImage: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  recentTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
  recentCity: {
    fontSize: 11,
    color: '#6B726E',
  },
});
