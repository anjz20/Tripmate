import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import { MapPin } from 'lucide-react-native';

interface DestinationMarkerProps {
  id: string;
  coordinate: { latitude: number; longitude: number };
  title: string;
  isSelected?: boolean;
  onPress?: () => void;
}

export const DestinationMarker: React.FC<DestinationMarkerProps> = ({
  coordinate,
  title,
  isSelected = false,
  onPress,
}) => {
  return (
    <Marker coordinate={coordinate} title={title} onPress={onPress}>
      <View style={[styles.pin, isSelected && styles.pinSelected]}>
        <MapPin size={14} color={isSelected ? '#FFFFFF' : '#133C2D'} />
        <Text
          style={[styles.label, isSelected && styles.labelSelected]}
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>
    </Marker>
  );
};

const styles = StyleSheet.create({
  pin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderColor: '#133C2D',
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    maxWidth: 160,
  },
  pinSelected: {
    backgroundColor: '#133C2D',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16231D',
  },
  labelSelected: {
    color: '#FFFFFF',
  },
});
