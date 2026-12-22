import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';

interface UserLocationMarkerProps {
  coordinate: { latitude: number; longitude: number };
}

export const UserLocationMarker: React.FC<UserLocationMarkerProps> = ({
  coordinate,
}) => {
  return (
    <Marker coordinate={coordinate} title="Your Location">
      <View style={styles.outer}>
        <View style={styles.inner} />
      </View>
    </Marker>
  );
};

const styles = StyleSheet.create({
  outer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(19, 60, 45, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#133C2D',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
