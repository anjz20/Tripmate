import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { Star, Navigation, ArrowRight } from 'lucide-react-native';
import { MapDestination } from './TripMapView';

interface MapBottomSheetProps {
  destination: MapDestination;
  onViewDetails: (id: string) => void;
}

export const MapBottomSheet: React.FC<MapBottomSheetProps> = ({
  destination,
  onViewDetails,
}) => {
  const openExternalNavigation = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination.latitude},${destination.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.sheet}>
      <View style={styles.row}>
        {destination.imageUrl && (
          <Image source={{ uri: destination.imageUrl }} style={styles.image} />
        )}
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {destination.name}
          </Text>
          {destination.address && (
            <Text style={styles.address} numberOfLines={1}>
              {destination.address}
            </Text>
          )}
          <View style={styles.metaRow}>
            {destination.rating !== undefined && (
              <View style={styles.rating}>
                <Star size={12} color="#D97706" fill="#D97706" />
                <Text style={styles.ratingText}>{destination.rating}</Text>
              </View>
            )}
            {destination.distanceKm !== undefined && (
              <Text style={styles.distance}>
                {destination.distanceKm} km away
              </Text>
            )}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.detailsBtn}
          onPress={() => onViewDetails(destination.id)}
          activeOpacity={0.85}
        >
          <Text style={styles.detailsText}>View Details</Text>
          <ArrowRight size={14} color="#16231D" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navBtn}
          onPress={openExternalNavigation}
          activeOpacity={0.9}
        >
          <Navigation size={14} color="#FFFFFF" />
          <Text style={styles.navText}>Navigate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECE8DF',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 2,
  },
  address: {
    fontSize: 11,
    color: '#6B726E',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16231D',
  },
  distance: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8D5B3E',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  detailsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#EFECE6',
    borderRadius: 20,
    height: 40,
  },
  detailsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#133C2D',
    borderRadius: 20,
    height: 40,
  },
  navText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
