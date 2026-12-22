import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { ArrowLeft, List, Map as MapIcon, RefreshCw } from 'lucide-react-native';
import {
  TripMapView,
  MapDestination,
  MapSearchBar,
  MapFilterChips,
  MapBottomSheet,
  MapLoadingState,
  MapErrorState,
} from '../components/maps';
import { getCurrentLocation, Coordinates } from '../services/location';
import { RootScreenName } from '../types';

interface MapScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onBack?: () => void;
}

const API_BASE = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: 'http://localhost:5000/api',
});

const CATEGORIES = ['All', 'Heritage', 'Nature', 'Food'];

export const MapScreen: React.FC<MapScreenProps> = ({ onNavigate, onBack }) => {
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [destinations, setDestinations] = useState<MapDestination[]>([]);
  const [selectedDest, setSelectedDest] = useState<MapDestination | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMapData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const locResult = await getCurrentLocation();
      if (locResult.coords) {
        setUserLocation(locResult.coords);
      }

      const url = locResult.coords
        ? `${API_BASE}/places/nearby?latitude=${locResult.coords.latitude}&longitude=${locResult.coords.longitude}&radius=5000`
        : `${API_BASE}/places`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to load destinations');
      }

      const mapped: MapDestination[] = (data.places || []).map((p: any) => ({
        id: p.slug || p._id || p.id,
        name: p.name,
        latitude: p.location?.coordinates?.[1] ?? 20.4785,
        longitude: p.location?.coordinates?.[0] ?? 85.8682,
        category: p.category,
        rating: p.rating,
        address: p.address,
        imageUrl: p.images?.[0] || p.imageUrl,
        distanceKm: p.distanceKm,
      }));

      setDestinations(mapped);
      if (mapped.length > 0) {
        setSelectedDest(mapped[0]);
      }
    } catch (err: any) {
      setError(err.message || 'Unable to load map destinations');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMapData();
  }, [loadMapData]);

  const filtered = destinations.filter((d) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      d.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.address || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const initialRegion = {
    latitude: userLocation?.latitude ?? filtered[0]?.latitude ?? 20.4785,
    longitude: userLocation?.longitude ?? filtered[0]?.longitude ?? 85.8682,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  };

  if (loading) {
    return <MapLoadingState />;
  }

  if (error) {
    return <MapErrorState message={error} onRetry={loadMapData} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Controls */}
      <View style={styles.topControls}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => (onBack ? onBack() : onNavigate('Home'))}
            activeOpacity={0.8}
          >
            <ArrowLeft size={18} color="#16231D" />
          </TouchableOpacity>

          <View style={styles.searchWrap}>
            <MapSearchBar value={searchQuery} onChangeText={setSearchQuery} />
          </View>

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() =>
              setViewMode((prev) => (prev === 'map' ? 'list' : 'map'))
            }
            activeOpacity={0.8}
          >
            {viewMode === 'map' ? (
              <List size={18} color="#16231D" />
            ) : (
              <MapIcon size={18} color="#16231D" />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={loadMapData}
            activeOpacity={0.8}
          >
            <RefreshCw size={16} color="#16231D" />
          </TouchableOpacity>
        </View>

        <MapFilterChips
          categories={CATEGORIES}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      {viewMode === 'map' ? (
        <View style={styles.mapWrap}>
          <TripMapView
            region={initialRegion}
            destinations={filtered}
            selectedId={selectedDest?.id}
            userLocation={userLocation}
            onSelectDestination={setSelectedDest}
          />

          {selectedDest && (
            <View style={styles.bottomSheetWrap}>
              <MapBottomSheet
                destination={selectedDest}
                onViewDetails={(id) =>
                  onNavigate('PlaceDetails', { placeId: id })
                }
              />
            </View>
          )}
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {filtered.map((dest) => (
            <TouchableOpacity
              key={dest.id}
              style={styles.listCard}
              onPress={() => onNavigate('PlaceDetails', { placeId: dest.id })}
              activeOpacity={0.85}
            >
              {dest.imageUrl && (
                <Image
                  source={{ uri: dest.imageUrl }}
                  style={styles.listImage}
                />
              )}
              <View style={styles.listInfo}>
                <Text style={styles.listTitle}>{dest.name}</Text>
                <Text style={styles.listAddress}>{dest.address}</Text>
                {dest.distanceKm !== undefined && (
                  <Text style={styles.listDistance}>
                    {dest.distanceKm} km away
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  topControls: {
    paddingTop: 48,
    paddingHorizontal: 14,
    paddingBottom: 10,
    backgroundColor: '#F7F5F0',
    gap: 8,
    zIndex: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrap: {
    flex: 1,
  },
  mapWrap: {
    flex: 1,
    position: 'relative',
  },
  bottomSheetWrap: {
    position: 'absolute',
    bottom: 18,
    left: 14,
    right: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  listImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#16231D',
    marginBottom: 2,
  },
  listAddress: {
    fontSize: 11,
    color: '#6B726E',
  },
  listDistance: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8D5B3E',
    marginTop: 2,
  },
});
