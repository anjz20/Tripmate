import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { RootScreenName } from '../types';

interface AITripPlannerScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const AITripPlannerScreen: React.FC<AITripPlannerScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [selectedBudget, setSelectedBudget] = useState(1000);
  const [selectedDuration, setSelectedDuration] = useState('Half day');
  const [selectedMoods, setSelectedMoods] = useState<string[]>(['Nature & calm']);
  const [selectedCompanion, setSelectedCompanion] = useState('Solo');
  const [selectedTransport, setSelectedTransport] = useState('Walk / Auto');
  const [specialWishes, setSpecialWishes] = useState('');
  const [loading, setLoading] = useState(false);

  const budgetOptions = [
    { label: '₹500', desc: 'Thrifty', val: 500 },
    { label: '₹1,000', desc: 'Balanced', val: 1000 },
    { label: '₹2,000', desc: 'Indulgent', val: 2000 },
    { label: 'Custom', desc: '+ manual', val: 1500 },
  ];

  const durationOptions = [
    { label: '2–3 hrs', sub: 'Quick breather', icon: '⏳' },
    { label: 'Half day', sub: '4–5 hours', icon: '🌅' },
    { label: 'Full day', sub: 'Dawn to dusk', icon: '☀️' },
  ];

  const moodOptions = [
    { id: 'Nature & calm', title: 'Nature & calm', category: 'Serene', sub: 'Ghat breezes & trees', icon: '🌲' },
    { id: 'Food trails', title: 'Food trails', category: 'Culinary', sub: 'Dahibara & masala chai', icon: '🍜' },
    { id: 'Culture & roots', title: 'Culture & roots', category: 'Heritage', sub: 'Silver filigree & fort', icon: '🏛️' },
    { id: 'Adventure', title: 'Adventure', category: 'Activity', sub: 'Mahanadi boat rides', icon: '🛶' },
  ];

  const companionOptions = [
    { label: 'Solo', icon: '👤' },
    { label: 'Couple', icon: '❤️' },
    { label: 'Friends', icon: '👥' },
    { label: 'Family', icon: '👨‍👩‍👦' },
  ];

  const transportOptions = [
    { label: 'Walk / Auto', sub: 'Nimble & scenic', icon: '🛺' },
    { label: 'Bike / Scooter', sub: 'River breeze', icon: '🛵' },
    { label: 'Private Car / Cab', sub: 'AC comfort', icon: '🚗' },
    { label: 'Public Transit', sub: 'Mo Bus routes', icon: '🚌' },
  ];

  const toggleMood = (id: string) => {
    if (selectedMoods.includes(id)) {
      if (selectedMoods.length > 1) {
        setSelectedMoods(selectedMoods.filter((m) => m !== id));
      }
    } else {
      setSelectedMoods([...selectedMoods, id]);
    }
  };

  const handleCreateItinerary = async () => {
    setLoading(true);

    try {
      await api.planTrip({
        budget: selectedBudget,
        duration: selectedDuration,
        moods: selectedMoods,
        companion: selectedCompanion,
        transport: selectedTransport,
        notes: specialWishes,
      });

      setLoading(false);
      onNavigate('Itinerary');
    } catch (e) {
      setLoading(false);
      onNavigate('Itinerary');
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Plan"
        showBack
        onBack={() => onNavigate('Home')}
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Editorial Title Banner */}
        <View style={styles.titleBanner}>
          <Text style={styles.bannerEyebrow}>YOUR DAY, YOUR WAY</Text>
          <Text style={styles.bannerTitle}>Let's make a day of it.</Text>
          <Text style={styles.bannerSub}>
            A thoughtful little plan, made around you.
          </Text>
        </View>

        {/* 1. Budget Selector Card */}
        <View style={styles.cardContainer}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardIconTitle}>
              <Text style={styles.sectionIcon}>👛</Text>
              <Text style={styles.cardHeading}>WHAT'S YOUR BUDGET?</Text>
            </View>
            <View style={styles.badgePill}>
              <Text style={styles.badgePillText}>Per person</Text>
            </View>
          </View>

          {/* Budget Display */}
          <View style={styles.budgetDisplayRow}>
            <Text style={styles.budgetNumber}>
              ₹{selectedBudget.toLocaleString()}
            </Text>
            <Text style={styles.budgetContext}>comfortably curated</Text>
          </View>

          {/* Presets Grid */}
          <View style={styles.presetsGrid}>
            {budgetOptions.map((opt) => {
              const isActive = selectedBudget === opt.val;
              return (
                <TouchableOpacity
                  key={opt.label}
                  style={[
                    styles.budgetBtn,
                    isActive && styles.budgetBtnActive,
                  ]}
                  onPress={() => setSelectedBudget(opt.val)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.budgetBtnLabel,
                      isActive && styles.budgetBtnLabelActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                  <Text
                    style={[
                      styles.budgetBtnDesc,
                      isActive && styles.budgetBtnDescActive,
                    ]}
                  >
                    {opt.desc}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressTrackWrap}>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width:
                      selectedBudget === 500
                        ? '30%'
                        : selectedBudget === 1000
                        ? '55%'
                        : '85%',
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.trackLabel}>₹250</Text>
              <Text style={styles.trackLabel}>₹1,000 sweet spot</Text>
              <Text style={styles.trackLabel}>₹3,000+</Text>
            </View>
          </View>
        </View>

        {/* 2. Duration Selector */}
        <View style={styles.sectionGroup}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionIcon}>⏱</Text>
            <Text style={styles.sectionHeading}>HOW MUCH TIME DO YOU HAVE?</Text>
          </View>

          <View style={styles.durationGrid}>
            {durationOptions.map((opt) => {
              const isActive = selectedDuration === opt.label;
              return (
                <TouchableOpacity
                  key={opt.label}
                  style={[
                    styles.durationCard,
                    isActive && styles.durationCardActive,
                  ]}
                  onPress={() => setSelectedDuration(opt.label)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.durationIcon}>{opt.icon}</Text>
                  <Text
                    style={[
                      styles.durationTitle,
                      isActive && styles.durationTitleActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                  <Text
                    style={[
                      styles.durationSub,
                      isActive && styles.durationSubActive,
                    ]}
                  >
                    {opt.sub}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 3. Travel Mood Visual Cards */}
        <View style={styles.sectionGroup}>
          <View style={styles.sectionHeaderBetween}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionIcon}>✨</Text>
              <Text style={styles.sectionHeading}>WHAT'S THE MOOD?</Text>
            </View>
            <Text style={styles.pickHint}>Pick 1 or 2</Text>
          </View>

          <View style={styles.moodsGrid}>
            {moodOptions.map((opt) => {
              const isSelected = selectedMoods.includes(opt.id);
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[
                    styles.moodCard,
                    isSelected && styles.moodCardActive,
                  ]}
                  onPress={() => toggleMood(opt.id)}
                  activeOpacity={0.88}
                >
                  <View style={styles.moodTopRow}>
                    <Text style={styles.moodCardIcon}>{opt.icon}</Text>
                    {isSelected ? (
                      <Text style={styles.moodCheckmark}>✓</Text>
                    ) : null}
                  </View>
                  <View style={styles.moodBottom}>
                    <Text
                      style={[
                        styles.moodCategory,
                        isSelected && styles.moodCategoryActive,
                      ]}
                    >
                      {opt.category}
                    </Text>
                    <Text
                      style={[
                        styles.moodTitle,
                        isSelected && styles.moodTitleActive,
                      ]}
                    >
                      {opt.title}
                    </Text>
                    <Text
                      style={[
                        styles.moodSub,
                        isSelected && styles.moodSubActive,
                      ]}
                    >
                      {opt.sub}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Secret Riverside Ghats Wide Card */}
          <TouchableOpacity
            style={styles.wideSecretCard}
            onPress={() => toggleMood('Secret riverside ghats')}
            activeOpacity={0.88}
          >
            <View style={styles.wideLeft}>
              <View style={styles.secretIconFrame}>
                <Text style={styles.secretGemIcon}>💎</Text>
              </View>
              <View>
                <Text style={styles.wideTitle}>Secret riverside ghats & corners</Text>
                <Text style={styles.wideSub}>
                  Untouristed spots curated by local writers
                </Text>
              </View>
            </View>
            <Text style={styles.wideAddIcon}>+</Text>
          </TouchableOpacity>
        </View>

        {/* 4. Travel Companions */}
        <View style={styles.sectionGroup}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionIcon}>👥</Text>
            <Text style={styles.sectionHeading}>WHO'S COMING ALONG?</Text>
          </View>

          <View style={styles.companionGrid}>
            {companionOptions.map((opt) => {
              const isActive = selectedCompanion === opt.label;
              return (
                <TouchableOpacity
                  key={opt.label}
                  style={[
                    styles.companionBtn,
                    isActive && styles.companionBtnActive,
                  ]}
                  onPress={() => setSelectedCompanion(opt.label)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.companionIcon}>{opt.icon}</Text>
                  <Text
                    style={[
                      styles.companionLabel,
                      isActive && styles.companionLabelActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 5. Transport Preference */}
        <View style={styles.sectionGroup}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionIcon}>🛺</Text>
            <Text style={styles.sectionHeading}>HOW WILL YOU GET AROUND?</Text>
          </View>

          <View style={styles.transportGrid}>
            {transportOptions.map((opt) => {
              const isActive = selectedTransport === opt.label;
              return (
                <TouchableOpacity
                  key={opt.label}
                  style={[
                    styles.transportCard,
                    isActive && styles.transportCardActive,
                  ]}
                  onPress={() => setSelectedTransport(opt.label)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.transportIcon}>{opt.icon}</Text>
                  <View style={styles.transportInfo}>
                    <Text
                      style={[
                        styles.transportTitle,
                        isActive && styles.transportTitleActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                    <Text
                      style={[
                        styles.transportSub,
                        isActive && styles.transportSubActive,
                      ]}
                    >
                      {opt.sub}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 6. Special Wishes / Local Touch */}
        <View style={styles.sectionGroup}>
          <View style={styles.sectionHeaderBetween}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionIcon}>✍️</Text>
              <Text style={styles.sectionHeading}>
                ANYTHING YOU'D LOVE TO EXPERIENCE?
              </Text>
            </View>
            <Text style={styles.optionalText}>Optional</Text>
          </View>

          <View style={styles.wishesCard}>
            <TextInput
              style={styles.wishesInput}
              multiline
              numberOfLines={3}
              placeholder="e.g., Must try famous Dahibara Aloodum near high court, craving golden hour photography at Mahanadi ghat, quiet temples..."
              placeholderTextColor={colors.outline}
              value={specialWishes}
              onChangeText={setSpecialWishes}
            />
            <View style={styles.wishesBottomRow}>
              <Text style={styles.wishesTip}>
                💡 AI incorporates exact local timings
              </Text>
              <TouchableOpacity
                style={styles.micBtn}
                onPress={() =>
                  setSpecialWishes(
                    'Must try famous Dahibara near high court & golden hour photography'
                  )
                }
              >
                <Text style={styles.micIcon}>🎙</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Curator Note Snapshot */}
        <View style={styles.curatorNoteCard}>
          <View style={styles.curatorNoteIconBox}>
            <Text style={styles.curatorNoteBoxIcon}>🌅</Text>
          </View>
          <View style={styles.curatorNoteContent}>
            <Text style={styles.curatorNoteBadge}>LOCAL CURATOR'S NOTE</Text>
            <Text style={styles.curatorNoteText}>
              Golden hour along Silver City embankments starts at 5:15 PM today.
              Perfect for tea stops.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Execution Dock */}
      <View style={styles.stickyFooter}>
        <View style={styles.reassuranceRow}>
          <Text style={styles.reassuranceSparkle}>✦</Text>
          <Text style={styles.reassuranceText}>
            We'll tailor every stop to fit within your{' '}
            <Text style={styles.reassuranceBudget}>
              ₹{selectedBudget.toLocaleString()}
            </Text>{' '}
            budget.
          </Text>
        </View>

        <Button
          title={loading ? 'Curating day plan...' : 'Create my itinerary'}
          onPress={handleCreateItinerary}
          loading={loading}
          trailingIcon="↗"
          variant="primary"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.margin,
    paddingTop: 14,
    paddingBottom: 130,
    gap: 22,
  },
  titleBanner: {
    gap: 4,
  },
  bannerEyebrow: {
    ...typography.labelSm,
    fontSize: 10,
    letterSpacing: 1.2,
    color: colors.tertiaryContainer,
    fontWeight: '700',
  },
  bannerTitle: {
    ...typography.headlineLg,
    color: colors.primary,
  },
  bannerSub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  cardContainer: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 22,
    padding: spacing.md,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
    gap: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardIconTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionIcon: {
    fontSize: 16,
  },
  cardHeading: {
    ...typography.labelSm,
    color: colors.onSurface,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  badgePill: {
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  badgePillText: {
    ...typography.labelSm,
    color: colors.secondary,
    fontSize: 11,
  },
  budgetDisplayRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginVertical: 4,
  },
  budgetNumber: {
    ...typography.headlineLg,
    fontSize: 32,
    color: colors.primary,
    fontWeight: '700',
  },
  budgetContext: {
    ...typography.bodySm,
    color: colors.secondary,
  },
  presetsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  budgetBtn: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  budgetBtnActive: {
    backgroundColor: colors.secondaryContainer,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  budgetBtnLabel: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  budgetBtnLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  budgetBtnDesc: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    marginTop: 2,
  },
  budgetBtnDescActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  progressTrackWrap: {
    marginTop: 6,
    gap: 6,
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trackLabel: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
  },
  sectionGroup: {
    gap: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionHeaderBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionHeading: {
    ...typography.labelSm,
    color: colors.onSurface,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  pickHint: {
    ...typography.labelSm,
    color: colors.tertiaryContainer,
    fontWeight: '600',
  },
  optionalText: {
    ...typography.labelSm,
    color: colors.outline,
  },
  durationGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  durationCard: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: 12,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  durationCardActive: {
    backgroundColor: colors.secondaryContainer,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  durationIcon: {
    fontSize: 20,
    marginBottom: 8,
  },
  durationTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  durationTitleActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  durationSub: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    marginTop: 2,
  },
  durationSubActive: {
    color: colors.primary,
  },
  moodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moodCard: {
    width: '48%',
    height: 130,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: 12,
    justifyContent: 'space-between',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  moodCardActive: {
    backgroundColor: colors.secondaryContainer,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  moodTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moodCardIcon: {
    fontSize: 22,
  },
  moodCheckmark: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },
  moodBottom: {
    gap: 2,
  },
  moodCategory: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    textTransform: 'uppercase',
  },
  moodCategoryActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  moodTitle: {
    ...typography.titleMd,
    fontSize: 15,
    color: colors.onSurface,
  },
  moodTitleActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  moodSub: {
    ...typography.bodySm,
    fontSize: 11,
    color: colors.secondary,
  },
  moodSubActive: {
    color: colors.onSecondaryContainer,
  },
  wideSecretCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLowest,
    padding: spacing.md,
    borderRadius: 18,
    marginTop: 4,
  },
  wideLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  secretIconFrame: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.tertiaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secretGemIcon: {
    fontSize: 18,
  },
  wideTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  wideSub: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
    marginTop: 2,
  },
  wideAddIcon: {
    fontSize: 18,
    color: colors.secondary,
    marginLeft: 8,
  },
  companionGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  companionBtn: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  companionBtnActive: {
    backgroundColor: colors.secondaryContainer,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  companionIcon: {
    fontSize: 18,
  },
  companionLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  companionLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  transportGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  transportCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  transportCardActive: {
    backgroundColor: colors.secondaryContainer,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  transportIcon: {
    fontSize: 20,
  },
  transportInfo: {
    flex: 1,
  },
  transportTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  transportTitleActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  transportSub: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    marginTop: 1,
  },
  transportSubActive: {
    color: colors.onSecondaryContainer,
  },
  wishesCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: spacing.md,
    gap: 8,
  },
  wishesInput: {
    ...typography.bodyMd,
    color: colors.onSurface,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  wishesBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.05)',
  },
  wishesTip: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.tertiaryContainer,
  },
  micBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micIcon: {
    fontSize: 16,
  },
  curatorNoteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 18,
    padding: spacing.md,
    gap: 12,
  },
  curatorNoteIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  curatorNoteBoxIcon: {
    fontSize: 22,
  },
  curatorNoteContent: {
    flex: 1,
  },
  curatorNoteBadge: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.tertiaryContainer,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  curatorNoteText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 18,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(250, 248, 242, 0.96)',
    paddingHorizontal: spacing.margin,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.06)',
    gap: 8,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  reassuranceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  reassuranceSparkle: {
    fontSize: 11,
    color: colors.tertiaryContainer,
  },
  reassuranceText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  reassuranceBudget: {
    color: colors.primary,
    fontWeight: '700',
  },
});
