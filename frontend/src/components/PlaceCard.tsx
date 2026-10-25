import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Place } from '../types';
import { colors, typography, spacing } from '../theme';

interface PlaceCardProps {
  place: Place;
  onPress: (place: Place) => void;
  width?: number;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  onPress,
  width = 240,
}) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.card, { width }]}
      onPress={() => onPress(place)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: place.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => setIsLiked(!isLiked)}
          activeOpacity={0.8}
        >
          <Text style={[styles.favoriteIcon, isLiked && styles.favoriteIconActive]}>
            {isLiked ? '❤️' : '🤍'}
          </Text>
        </TouchableOpacity>

        <View style={styles.entryTag}>
          <Text style={styles.entryTagText}>{place.entryFee}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {place.name}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {place.subtitle}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaIcon}>📍</Text>
          <Text style={styles.metaText}>{place.distance}</Text>
          <Text style={styles.metaDivider}>•</Text>
          <Text style={styles.metaText}>{place.duration}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLowest,
    overflow: 'hidden',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    marginRight: 16,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.04)',
  },
  imageContainer: {
    height: 190,
    width: '100%',
    position: 'relative',
    backgroundColor: colors.surfaceContainer,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    fontSize: 16,
  },
  favoriteIconActive: {
    transform: [{ scale: 1.15 }],
  },
  entryTag: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  entryTagText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  content: {
    padding: spacing.md,
    gap: 4,
  },
  title: {
    ...typography.headlineSm,
    fontSize: 17,
    lineHeight: 22,
    color: colors.onSurface,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.secondary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  metaIcon: {
    fontSize: 12,
  },
  metaText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    fontSize: 11,
  },
  metaDivider: {
    color: colors.outlineVariant,
    marginHorizontal: 2,
  },
});
