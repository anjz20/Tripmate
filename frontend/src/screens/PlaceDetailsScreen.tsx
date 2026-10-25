import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { Place, RootScreenName } from '../types';

interface PlaceDetailsScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
  placeId?: string;
}

export const PlaceDetailsScreen: React.FC<PlaceDetailsScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
  placeId = 'barabati-fort',
}) => {
  const [place, setPlace] = useState<Place | null>(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isAddedToTrip, setIsAddedToTrip] = useState(false);

  useEffect(() => {
    loadPlaceDetails();
  }, [placeId]);

  const loadPlaceDetails = async () => {
    const data = await api.getPlaceById(placeId);
    setPlace(data);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: place?.name || 'Place Details',
        message: `Exploring ${place?.name} in Cuttack with TripMate AI!`,
      });
    } catch (e) {}
  };

  const handleAddToItinerary = () => {
    setIsAddedToTrip(true);
    Alert.alert(
      'Added to Itinerary!',
      `${place?.name || 'This stop'} has been added to your Cuttack journey.`,
      [
        { text: 'Keep Browsing', style: 'cancel' },
        { text: 'View Itinerary', onPress: () => onNavigate('Itinerary') },
      ]
    );
  };

  if (!place) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Curating place field notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader
        title="Destination Detail"
        showBack
        onBack={() => onNavigate('Home')}
        onOpenSwitcher={onOpenSwitcher}
        rightAction={
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerActionBtn}
              onPress={handleShare}
              activeOpacity={0.7}
            >
              <Text style={styles.headerActionIcon}>↗</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerActionBtn}
              onPress={() => setIsFavorited(!isFavorited)}
              activeOpacity={0.7}
            >
              <Text style={styles.headerActionIcon}>
                {isFavorited ? '❤️' : '🤍'}
              </Text>
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Visual Section */}
        <View style={styles.heroImageContainer}>
          <Image source={{ uri: place.imageUrl }} style={styles.heroImage} />
          <View style={styles.curatorsBadge}>
            <Text style={styles.curatorsBadgeIcon}>✦</Text>
            <Text style={styles.curatorsBadgeText}>Curator's Pick</Text>
          </View>
        </View>

        {/* Identity & Editorial Meta */}
        <View style={styles.metaSection}>
          <Text style={styles.placeName}>{place.name}</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>{place.location}</Text>
          </View>

          {/* Rating & Local Gem Badge */}
          <View style={styles.badgesRow}>
            <View style={styles.ratingBadge}>
              <Text style={styles.starIcon}>★</Text>
              <Text style={styles.ratingValue}>{place.rating}</Text>
              <Text style={styles.ratingCount}>({place.reviewCount})</Text>
            </View>

            <View style={styles.gemBadge}>
              <Text style={styles.gemText}>Local Gem</Text>
            </View>
          </View>

          {/* Editorial Synopsis */}
          <Text style={styles.synopsisText}>{place.description}</Text>
        </View>

        {/* Quick Facts Bar (3 Metrics) */}
        <View style={styles.factsGrid}>
          <View style={styles.factCard}>
            <Text style={styles.factIcon}>⏱</Text>
            <Text style={styles.factLabel}>DURATION</Text>
            <Text style={styles.factValue}>{place.duration}</Text>
          </View>

          <View style={styles.factCard}>
            <Text style={styles.factIcon}>🎟️</Text>
            <Text style={styles.factLabel}>ENTRY</Text>
            <Text style={[styles.factValue, styles.freeEntry]}>
              {place.entryFee}
            </Text>
          </View>

          <View style={styles.factCard}>
            <Text style={styles.factIcon}>🌅</Text>
            <Text style={styles.factLabel}>BEST TIME</Text>
            <Text style={styles.factValue}>{place.bestTime}</Text>
          </View>
        </View>

        {/* Map Preview & Route Card */}
        <View style={styles.mapCard}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapPinIcon}>🗺️</Text>
            <View style={styles.routeTagPill}>
              <View style={styles.pulseDot} />
              <Text style={styles.routeTagText}>
                Route calibrated from Cuttack Junction
              </Text>
            </View>
          </View>

          <View style={styles.routeActionRow}>
            <View style={styles.routeLeft}>
              <Text style={styles.transitIcon}>🛺</Text>
              <Text style={styles.transitText}>12 mins by Auto-rickshaw</Text>
            </View>
            <Text style={styles.openMapArrow}>↗</Text>
          </View>
        </View>

        {/* Curated Field Notes / Practicalities */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeadingRow}>
            <Text style={styles.sectionHeading}>A few things to know</Text>
            <Text style={styles.sectionTag}>FIELD NOTES</Text>
          </View>

          <View style={styles.fieldNotesList}>
            {place.fieldNotes?.map((note, idx) => (
              <View key={idx} style={styles.noteItem}>
                <View style={styles.noteIconFrame}>
                  <Text style={styles.noteBoxIcon}>🌿</Text>
                </View>
                <View style={styles.noteContent}>
                  <Text style={styles.noteTitle}>{note.title}</Text>
                  <Text style={styles.noteDescription}>{note.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Voices from the Grounds (Explorer Quotes) */}
        {place.quotes && place.quotes.length > 0 ? (
          <View style={styles.sectionWrap}>
            <View style={styles.sectionHeadingRow}>
              <Text style={styles.sectionHeading}>Voices from the Grounds</Text>
              <Text style={styles.sectionTag}>EXPLORERS</Text>
            </View>

            <View style={styles.quotesList}>
              {place.quotes.map((q, idx) => (
                <View key={idx} style={styles.quoteCard}>
                  <Text style={styles.quoteText}>“{q.quote}”</Text>
                  <View style={styles.quoteAuthorRow}>
                    <Text style={styles.quoteAuthor}>— {q.author}</Text>
                    <Text style={styles.quoteRole}>{q.role}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {/* Pair with Nearby Sites */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeadingRow}>
            <Text style={styles.sectionHeading}>Pair with nearby sites</Text>
            <Text style={styles.seeMapText}>Map view</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={styles.nearbyCard}
              onPress={() => onNavigate('PlaceDetails', { placeId: 'maritime-museum' })}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80',
                }}
                style={styles.nearbyImg}
              />
              <View style={styles.nearbyInfo}>
                <Text style={styles.nearbyTitle}>Odisha State Maritime Museum</Text>
                <Text style={styles.nearbySub}>10 mins away • Entry: ₹20</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nearbyCard}
              onPress={() => onNavigate('PlaceDetails', { placeId: 'naraj-barrage' })}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=400&q=80',
                }}
                style={styles.nearbyImg}
              />
              <View style={styles.nearbyInfo}>
                <Text style={styles.nearbyTitle}>Naraj River Sunset</Text>
                <Text style={styles.nearbySub}>15 mins away • Free entry</Text>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </ScrollView>

      {/* Sticky Bottom Concierge Action Dock */}
      <View style={styles.bottomDock}>
        <View style={styles.dockStatus}>
          <View style={styles.openNowRow}>
            <View style={styles.greenPulse} />
            <Text style={styles.openNowText}>Open Now</Text>
          </View>
          <Text style={styles.heritageEntryText}>Free heritage entry</Text>
        </View>

        <TouchableOpacity
          style={[styles.addBtn, isAddedToTrip && styles.addBtnActive]}
          onPress={handleAddToItinerary}
          activeOpacity={0.88}
        >
          <Text style={styles.addBtnIcon}>{isAddedToTrip ? '✓' : '+'}</Text>
          <Text style={styles.addBtnText}>
            {isAddedToTrip ? 'Added to Trip' : 'Add to itinerary'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    ...typography.bodyMd,
    color: colors.secondary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerActionBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActionIcon: {
    fontSize: 16,
    color: colors.primary,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  heroImageContainer: {
    width: '100%',
    height: 280,
    position: 'relative',
    backgroundColor: colors.surfaceContainer,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  curatorsBadge: {
    position: 'absolute',
    bottom: 16,
    left: spacing.margin,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: 'rgba(218, 230, 215, 0.95)',
    gap: 5,
  },
  curatorsBadgeIcon: {
    fontSize: 12,
    color: colors.primary,
  },
  curatorsBadgeText: {
    ...typography.labelMd,
    color: colors.onSecondaryContainer,
    fontWeight: '700',
  },
  metaSection: {
    paddingHorizontal: spacing.margin,
    paddingTop: 18,
    gap: 8,
  },
  placeName: {
    ...typography.headlineLg,
    color: colors.primary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationIcon: {
    fontSize: 14,
  },
  locationText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  starIcon: {
    color: colors.tertiaryContainer,
    fontSize: 14,
  },
  ratingValue: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  ratingCount: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
  },
  gemBadge: {
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  gemText: {
    ...typography.labelMd,
    color: colors.primary,
  },
  synopsisText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 23,
    marginTop: 6,
  },
  factsGrid: {
    flexDirection: 'row',
    marginHorizontal: spacing.margin,
    marginTop: 20,
    gap: 10,
  },
  factCard: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  factIcon: {
    fontSize: 18,
    marginBottom: 4,
  },
  factLabel: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    letterSpacing: 0.5,
  },
  factValue: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginTop: 2,
  },
  freeEntry: {
    color: colors.primary,
    fontWeight: '700',
  },
  mapCard: {
    marginHorizontal: spacing.margin,
    marginTop: 20,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  mapPlaceholder: {
    height: 120,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  mapPinIcon: {
    fontSize: 32,
    opacity: 0.4,
  },
  routeTagPill: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  routeTagText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurface,
  },
  routeActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: colors.surfaceContainerLow,
  },
  routeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  transitIcon: {
    fontSize: 16,
  },
  transitText: {
    ...typography.labelMd,
    color: colors.primary,
  },
  openMapArrow: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: 'bold',
  },
  sectionWrap: {
    marginTop: 26,
    paddingHorizontal: spacing.margin,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionHeading: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  sectionTag: {
    ...typography.labelSm,
    color: colors.secondary,
    letterSpacing: 0.8,
  },
  seeMapText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  fieldNotesList: {
    gap: 10,
  },
  noteItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surfaceContainerLowest,
    padding: spacing.md,
    borderRadius: 16,
    gap: 12,
  },
  noteIconFrame: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteBoxIcon: {
    fontSize: 18,
  },
  noteContent: {
    flex: 1,
  },
  noteTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  noteDescription: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 19,
  },
  quotesList: {
    gap: 12,
  },
  quoteCard: {
    backgroundColor: 'rgba(218, 230, 215, 0.45)',
    padding: spacing.md,
    borderRadius: 16,
    gap: 6,
  },
  quoteText: {
    ...typography.bodyMd,
    fontStyle: 'italic',
    color: colors.onSurface,
    lineHeight: 22,
  },
  quoteAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  quoteAuthor: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  quoteRole: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  nearbyCard: {
    width: 220,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 14,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  nearbyImg: {
    width: '100%',
    height: 110,
  },
  nearbyInfo: {
    padding: 10,
  },
  nearbyTitle: {
    ...typography.titleMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  nearbySub: {
    ...typography.bodySm,
    fontSize: 11,
    color: colors.secondary,
    marginTop: 2,
  },
  bottomDock: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.margin,
    paddingVertical: 14,
    backgroundColor: 'rgba(250, 248, 242, 0.96)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.06)',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 8,
  },
  dockStatus: {
    gap: 2,
  },
  openNowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  greenPulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  openNowText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  heritageEntryText: {
    ...typography.bodySm,
    color: colors.secondary,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 20,
    height: 48,
    borderRadius: 24,
    gap: 8,
  },
  addBtnActive: {
    backgroundColor: colors.primary,
  },
  addBtnIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  addBtnText: {
    ...typography.labelLg,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
