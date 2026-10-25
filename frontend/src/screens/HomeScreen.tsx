import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { PlaceCard } from '../components/PlaceCard';
import { Chip } from '../components/Chip';
import { BottomNav } from '../components/BottomNav';
import { api } from '../services/api';
import { Place, RootScreenName } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedMood, setSelectedMood] = useState('Nature');
  const [searchQuery, setSearchQuery] = useState('');

  const moods = [
    { label: 'Nature', icon: '🌲' },
    { label: 'Culture', icon: '🏛️' },
    { label: 'Food', icon: '🍜' },
    { label: 'Adventure', icon: '🛶' },
    { label: 'Hidden gems', icon: '✨' },
  ];

  useEffect(() => {
    loadPlaces();
  }, [selectedMood]);

  const loadPlaces = async () => {
    const data = await api.getPlaces();
    setPlaces(data);
  };

  const handlePlacePress = (place: Place) => {
    onNavigate('PlaceDetails', { placeId: place.id });
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Home"
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Context & Location Pill */}
        <View style={styles.topSection}>
          <View style={styles.locationHeaderRow}>
            <TouchableOpacity style={styles.locationPill} activeOpacity={0.8}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>Cuttack, Odisha</Text>
              <Text style={styles.locationChevron}>▾</Text>
            </TouchableOpacity>

            <View style={styles.travelerAvatarFrame}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                }}
                style={styles.travelerAvatar}
              />
              <View style={styles.onlinePip} />
            </View>
          </View>

          {/* Editorial Greeting & Split Headline */}
          <View style={styles.greetingGroup}>
            <Text style={styles.greetingEyebrow}>GOOD MORNING</Text>
            <Text style={styles.headline}>
              A little escape,{'\n'}
              <Text style={styles.italicHeadline}>a lot of memories.</Text>
            </Text>
          </View>

          {/* Minimal Search & Filter Bar */}
          <View style={styles.searchBarRow}>
            <View style={styles.searchInputWrap}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Where would you love to go?"
                placeholderTextColor={colors.outline}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <TouchableOpacity style={styles.tuneButton} activeOpacity={0.8}>
              <Text style={styles.tuneIcon}>⚙</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* AI Planner Feature Hero Card */}
        <View style={styles.heroSection}>
          <ImageBackground
            source={{
              uri: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1000&q=80',
            }}
            style={styles.heroCardImage}
            imageStyle={styles.heroCardImageStyle}
          >
            <View style={styles.heroScrim}>
              {/* Top Eyebrow Tag */}
              <View style={styles.heroTopRow}>
                <View style={styles.heroTagPill}>
                  <Text style={styles.sparkleIcon}>✦</Text>
                  <Text style={styles.heroTagText}>YOUR PERSONAL TRIP PLANNER</Text>
                </View>
                <View style={styles.curatedBadge}>
                  <Text style={styles.curatedBadgeText}>Curated in 2s</Text>
                </View>
              </View>

              {/* Narrative & Action Deck */}
              <View style={styles.heroBottomDeck}>
                <Text style={styles.heroTitle}>One day off?</Text>
                <Text style={styles.heroSubtitle}>
                  Let AI turn it into something unforgettable.
                </Text>

                <View style={styles.heroActionRow}>
                  <View style={styles.budgetPill}>
                    <Text style={styles.budgetIcon}>₹</Text>
                    <Text style={styles.budgetText}>₹1,000 budget</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.planDayBtn}
                    onPress={() => onNavigate('AITripPlanner')}
                    activeOpacity={0.88}
                  >
                    <Text style={styles.planDayText}>Plan my day</Text>
                    <Text style={styles.planDayArrow}>↗</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Category Moods Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>What feels like you today?</Text>
            <Text style={styles.sectionTag}>MOODS</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.moodsCarousel}
          >
            {moods.map((m) => (
              <Chip
                key={m.label}
                label={m.label}
                icon={m.icon}
                isSelected={selectedMood === m.label}
                onPress={() => setSelectedMood(m.label)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Nearby Destinations Carousel */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Little escapes nearby</Text>
              <Text style={styles.sectionSub}>Beautiful places around Cuttack</Text>
            </View>
            <TouchableOpacity onPress={() => onNavigate('PlaceDetails')}>
              <Text style={styles.seeAllText}>See all ({places.length})</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsCarousel}
          >
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onPress={handlePlacePress}
              />
            ))}
          </ScrollView>
        </View>

        {/* Community Section: Local Secrets */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Local secrets, shared</Text>
              <Text style={styles.sectionSub}>
                Whispered tips from people who live here
              </Text>
            </View>
            <TouchableOpacity
              style={styles.addSecretBtn}
              onPress={() => onNavigate('Community')}
            >
              <Text style={styles.addSecretIcon}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Secret Item 1 */}
          <TouchableOpacity
            style={styles.secretCard}
            onPress={() => onNavigate('Community')}
            activeOpacity={0.88}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
              }}
              style={styles.secretAvatar}
            />
            <View style={styles.secretContent}>
              <View style={styles.secretAuthorRow}>
                <Text style={styles.secretAuthor}>Priyanka M.</Text>
                <Text style={styles.secretArea}>Bidanasi</Text>
              </View>
              <Text style={styles.secretTitle}>
                Best Dahibara Aloodum spot near Bidanasi
              </Text>
              <Text style={styles.secretQuote}>
                “Locals queue at 7 AM for the spicy ghugni broth with crushed sev.”
              </Text>
              <View style={styles.secretMetaRow}>
                <Text style={styles.secretStat}>💬 24 comments</Text>
                <Text style={styles.secretStat}>❤️ 142 saves</Text>
                <Text style={styles.viewSpotLink}>View spot →</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Secret Item 2 */}
          <TouchableOpacity
            style={styles.secretCard}
            onPress={() => onNavigate('Community')}
            activeOpacity={0.88}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
              }}
              style={styles.secretAvatar}
            />
            <View style={styles.secretContent}>
              <View style={styles.secretAuthorRow}>
                <Text style={styles.secretAuthor}>Rahul P.</Text>
                <Text style={styles.secretArea}>Barabati Moat</Text>
              </View>
              <Text style={styles.secretTitle}>
                Hidden sunset steps behind Barabati moat
              </Text>
              <Text style={styles.secretQuote}>
                “Bring a book and watch kingfishers dive in total silence.”
              </Text>
              <View style={styles.secretMetaRow}>
                <Text style={styles.secretStat}>💬 18 comments</Text>
                <Text style={styles.secretStat}>❤️ 96 saves</Text>
                <Text style={styles.viewSpotLink}>View spot →</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Tactile Daily Route Footer Pill */}
        <View style={styles.footerPillContainer}>
          <View style={styles.footerPill}>
            <Text style={styles.footerPillIcon}>🌿</Text>
            <Text style={styles.footerPillText}>
              Cuttack curated daily • 32 fresh routes ready
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation */}
      <BottomNav
        currentScreen="Home"
        onNavigate={onNavigate}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  topSection: {
    paddingHorizontal: spacing.margin,
    paddingTop: 14,
    gap: 12,
  },
  locationHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLow,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
    gap: 4,
  },
  locationIcon: {
    fontSize: 14,
  },
  locationText: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  locationChevron: {
    fontSize: 12,
    color: colors.outline,
  },
  travelerAvatarFrame: {
    width: 38,
    height: 38,
    borderRadius: 19,
    position: 'relative',
  },
  travelerAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 19,
  },
  onlinePip: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  greetingGroup: {
    marginTop: 2,
  },
  greetingEyebrow: {
    ...typography.labelSm,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.outline,
    fontWeight: '700',
  },
  headline: {
    ...typography.headlineLg,
    color: colors.onSurface,
    marginTop: 4,
    lineHeight: 34,
  },
  italicHeadline: {
    fontStyle: 'italic',
    color: colors.primary,
    fontWeight: '500',
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 6,
  },
  searchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 9999,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  tuneButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  tuneIcon: {
    fontSize: 18,
    color: colors.onSurfaceVariant,
  },
  heroSection: {
    paddingHorizontal: spacing.margin,
    marginTop: 22,
  },
  heroCardImage: {
    width: '100%',
    minHeight: 280,
    borderRadius: 24,
    overflow: 'hidden',
  },
  heroCardImageStyle: {
    borderRadius: 24,
  },
  heroScrim: {
    flex: 1,
    backgroundColor: 'rgba(8, 55, 39, 0.65)',
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    gap: 5,
  },
  sparkleIcon: {
    fontSize: 10,
    color: colors.tertiaryContainer,
  },
  heroTagText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.primary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  curatedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  curatedBadgeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: '#FFFFFF',
  },
  heroBottomDeck: {
    gap: 4,
  },
  heroTitle: {
    ...typography.headlineMd,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  heroSubtitle: {
    ...typography.bodyMd,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  heroActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  budgetPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    gap: 4,
  },
  budgetIcon: {
    fontSize: 14,
    color: colors.primaryFixed,
    fontWeight: 'bold',
  },
  budgetText: {
    ...typography.labelMd,
    color: '#FFFFFF',
  },
  planDayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 9999,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  planDayText: {
    ...typography.labelLg,
    color: colors.primary,
    fontWeight: '700',
  },
  planDayArrow: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },
  sectionContainer: {
    marginTop: 26,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.margin,
    marginBottom: 12,
  },
  sectionTitle: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  sectionTag: {
    ...typography.labelSm,
    color: colors.outline,
    letterSpacing: 0.8,
  },
  sectionSub: {
    ...typography.bodySm,
    color: colors.outline,
    marginTop: 2,
  },
  seeAllText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  moodsCarousel: {
    paddingHorizontal: spacing.margin,
    paddingBottom: 4,
  },
  cardsCarousel: {
    paddingHorizontal: spacing.margin,
    paddingBottom: 8,
  },
  addSecretBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSecretIcon: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: 'bold',
  },
  secretCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surfaceContainerLowest,
    marginHorizontal: spacing.margin,
    padding: spacing.md,
    borderRadius: 20,
    marginBottom: 12,
    gap: 12,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  secretAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainer,
  },
  secretContent: {
    flex: 1,
  },
  secretAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  secretAuthor: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '700',
  },
  secretArea: {
    ...typography.labelSm,
    color: colors.outline,
  },
  secretTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginTop: 2,
  },
  secretQuote: {
    ...typography.bodySm,
    fontStyle: 'italic',
    color: colors.onSurfaceVariant,
    marginTop: 4,
  },
  secretMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.04)',
  },
  secretStat: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.outline,
  },
  viewSpotLink: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  footerPillContainer: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  footerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLow,
    gap: 6,
  },
  footerPillIcon: {
    fontSize: 14,
  },
  footerPillText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
});
