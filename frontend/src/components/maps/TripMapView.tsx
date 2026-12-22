import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Polyline, Region } from 'react-native-maps';
import { DestinationMarker } from './DestinationMarker';
import { UserLocationMarker } from './UserLocationMarker';

export interface MapDestination {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  category?: string;
  rating?: number;
  address?: string;
  imageUrl?: string;
  distanceKm?: number;
}

interface TripMapViewProps {
  region: Region;
  destinations: MapDestination[];
  selectedId?: string;
  userLocation?: { latitude: number; longitude: number } | null;
  routeCoordinates?: { latitude: number; longitude: number }[];
  onSelectDestination?: (dest: MapDestination) => void;
  onRegionChangeComplete?: (region: Region) => void;
}

export const TripMapView: React.FC<TripMapViewProps> = ({
  region,
  destinations,
  selectedId,
  userLocation,
  routeCoordinates,
  onSelectDestination,
  onRegionChangeComplete,
}) => {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={styles.map}
      initialRegion={region}
      onRegionChangeComplete={onRegionChangeComplete}
      showsUserLocation={false}
      showsMyLocationButton={false}
    >
      {userLocation && <UserLocationMarker coordinate={userLocation} />}

      {destinations.map((dest) => (
        <DestinationMarker
          key={dest.id}
          id={dest.id}
          coordinate={{ latitude: dest.latitude, longitude: dest.longitude }}
          title={dest.name}
          isSelected={selectedId === dest.id}
          onPress={() => onSelectDestination?.(dest)}
        />
      ))}

      {routeCoordinates && routeCoordinates.length > 1 && (
        <Polyline
          coordinates={routeCoordinates}
          strokeColor="#133C2D"
          strokeWidth={4}
        />
      )}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
