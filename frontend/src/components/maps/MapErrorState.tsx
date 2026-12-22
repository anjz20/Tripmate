import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AlertCircle } from 'lucide-react-native';

interface MapErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const MapErrorState: React.FC<MapErrorStateProps> = ({
  message,
  onRetry,
}) => {
  return (
    <View style={styles.container}>
      <AlertCircle size={28} color="#8D5B3E" />
      <Text style={styles.text}>{message}</Text>
      {onRetry && (
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={onRetry}
          activeOpacity={0.85}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      )}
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
    textAlign: 'center',
    lineHeight: 19,
  },
  retryBtn: {
    backgroundColor: '#133C2D',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
