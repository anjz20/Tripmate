import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface MapFilterChipsProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export const MapFilterChips: React.FC<MapFilterChipsProps> = ({
  categories,
  selected,
  onSelect,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map((cat) => {
        const isActive = selected.toLowerCase() === cat.toLowerCase();
        return (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onSelect(cat)}
            activeOpacity={0.8}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E4DC',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipActive: {
    backgroundColor: '#133C2D',
    borderColor: '#133C2D',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  labelActive: {
    color: '#FFFFFF',
  },
});
