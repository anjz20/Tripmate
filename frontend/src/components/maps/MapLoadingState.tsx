import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface MapLoadingStateProps {
  message?: string;
}

export const MapLoadingState: React.FC<MapLoadingStateProps> = ({
  message = 'Loading map & nearby places...',
}) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#133C2D" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  text: {
    fontSize: 13,
    color: '#525E58',
    fontWeight: '500',
  },
});
