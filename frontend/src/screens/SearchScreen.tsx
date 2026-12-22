import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Search, MapPin, Star, X } from 'lucide-react-native';
import { RootScreenName } from '../types';

interface SearchScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onBack?: () => void;
}

const ALL_PLACES = [
  {
    id: 'kiyomizu',
    title: 'Kiyomizu-dera Temple',
    location: 'Higashiyama Ward, Kyoto',
    category: 'Heritage',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'camellia',
    title: 'Camellia Tea House',
    location: 'Moss garden, Kyoto',
    category: 'Food & Tea',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'arashiyama',
    title: 'Arashiyama Grove',
    location: 'Bamboo trail, Kyoto',
    category: 'Nature',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'oaxaca',
    title: 'Oaxaca',
    location: 'Mexico',
    category: 'Heritage',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'dolomites',
    title: 'Dolomites',
    location: 'Italy',
    category: 'Nature',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80',
  },
];

const API_BASE = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: 'http://localhost:5000/api',
});

const QUICK_TAGS = ['Kyoto', 'Cuttack', 'Heritage', 'Nature', 'Food'];

export const SearchScreen: React.FC<SearchScreenProps> = ({
  onNavigate,
  onBack,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchResults = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_BASE}/places/search?q=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        if (active && data.success && Array.isArray(data.places)) {
          setResults(data.places);
        }
      } catch {
        if (active) setResults([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchResults();
    return () => {
      active = false;
    };
  }, [query]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Search Bar */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => (onBack ? onBack() : onNavigate('Home'))}
          activeOpacity={0.8}
        >
          <ArrowLeft size={18} color="#16231D" />
        </TouchableOpacity>

        <View style={styles.searchBox}>
          <Search size={16} color="#8B8E89" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search cities, temples, or cafés"
            placeholderTextColor="#8B8E89"
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} activeOpacity={0.7}>
              <X size={16} color="#8B8E89" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Quick Tags */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagsRow}
        >
          {QUICK_TAGS.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={styles.tagPill}
              onPress={() => setQuery(tag)}
              activeOpacity={0.8}
            >
              <Text style={styles.tagText}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>
          {query ? `Results (${results.length})` : 'Popular destinations'}
        </Text>

        <View style={styles.resultsList}>
          {loading ? (
            <ActivityIndicator size="small" color="#133C2D" />
          ) : (
            results.map((place) => {
              const id = place.slug || place._id || place.id;
              const image = place.images?.[0] || place.imageUrl;
              return (
                <TouchableOpacity
                  key={id}
                  style={styles.resultCard}
                  onPress={() => onNavigate('PlaceDetails', { placeId: id })}
                  activeOpacity={0.85}
                >
                  {image && (
                    <Image source={{ uri: image }} style={styles.resultImage} />
                  )}
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultTitle}>{place.name}</Text>
                    <View style={styles.locationRow}>
                      <MapPin size={11} color="#8D5B3E" />
                      <Text style={styles.resultLocation}>{place.address}</Text>
                    </View>
                    <Text style={styles.resultCategory}>{place.category}</Text>
                  </View>
                  <View style={styles.ratingBadge}>
                    <Star size={12} color="#D97706" fill="#D97706" />
                    <Text style={styles.ratingText}>{place.rating}</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 14,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#16231D',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  tagsRow: {
    gap: 8,
    paddingBottom: 18,
  },
  tagPill: {
    backgroundColor: '#EFECE6',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 12,
  },
  resultsList: {
    gap: 10,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  resultImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  resultInfo: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16231D',
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  resultLocation: {
    fontSize: 11,
    color: '#6B726E',
  },
  resultCategory: {
    fontSize: 11,
    fontWeight: '600',
    color: '#133C2D',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16231D',
  },
});
