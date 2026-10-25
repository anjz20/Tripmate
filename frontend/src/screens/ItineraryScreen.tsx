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
import { api } from '../services/api';
import { Itinerary, RootScreenName } from '../types';

interface ItineraryScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const ItineraryScreen: React.FC<ItineraryScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    loadItinerary();
  }, []);

  const loadItinerary = async () => {
    const data = await api.getItinerary();
    setItinerary(data);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: itinerary?.title || 'My Day in Cuttack',
        message:
          'Check out my personalized 1-day Cuttack itinerary crafted by TripMate AI! 5 curated stops under ₹850.',
      });
    } catch (e) {}
  };

  const handleSaveTrip = () => {
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    Alert.alert(
      nextSaved ? 'Trip Saved! ♡' : 'Trip Removed',
      nextSaved
        ? 'This journey is saved to your personal travel diary for offline access.'
        : 'Removed from saved trips.'
    );
  };

  const handleReplaceStop = (stopTitle: string) => {
    Alert.alert(
      'Replace Stop',
      `Would you like to swap "${stopTitle}" with an alternative spot nearby?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Ask Concierge',
          onPress: () => onNavigate('Chatbot'),
        },
      ]
    );
  };

  if (!itinerary) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading curated itinerary...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader
        title="Itinerary Detail"
        showBack
        onBack={() => onNavigate('Home')}
        onOpenSwitcher={onOpenSwitcher}
        rightAction={
          <TouchableOpacity
            style={styles.aiEditBtn}
            onPress={() => onNavigate('Chatbot')}
            activeOpacity={0.8}
          >
            <Text style={styles.aiEditIcon}>✦</Text>
            <Text style={styles.aiEditText}>Edit with AI</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Editorial Masthead */}
        <View style={styles.masthead}>
          <View style={styles.planBadgeRow}>
            <View style={styles.greenPip} />
            <Text style={styles.planBadgeText}>YOUR PERSONAL ESCAPE • 1 DAY PLAN</Text>
          </View>
          <Text style={styles.itineraryTitle}>{itinerary.title}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaItem}>📅 {itinerary.date}</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaItem}>⏱ {itinerary.totalDuration}</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaAI}>Crafted by TripMate AI</Text>
          </View>
        </View>

        {/* Budget Overview Card */}
        <View style={styles.budgetCard}>
          <View style={styles.budgetHeaderRow}>
            <View style={styles.budgetTitleWrap}>
              <Text style={styles.walletIcon}>👛</Text>
              <Text style={styles.budgetHeading}>Budget Allocation</Text>
            </View>
            <View style={styles.onTrackPill}>
              <Text style={styles.onTrackText}>On Track</Text>
            </View>
          </View>

          {/* 3-Column Metrics */}
          <View style={styles.metricsRow}>
            <View style={styles.metricCol}>
              <Text style={styles.metricLabel}>Estimated</Text>
              <Text style={styles.metricValPrimary}>
                ₹{itinerary.estimatedExpense}
              </Text>
            </View>
            <View style={styles.metricCol}>
              <Text style={styles.metricLabel}>Set Budget</Text>
              <Text style={styles.metricValSecondary}>
                ₹{itinerary.allocatedBudget}
              </Text>
            </View>
            <View style={styles.metricCol}>
              <Text style={styles.metricLabel}>Remaining</Text>
              <View style={styles.cushionPill}>
                <Text style={styles.cushionText}>
                  ₹{itinerary.remainingBuffer} cushion
                </Text>
              </View>
            </View>
          </View>

          {/* Progress Meter */}
          <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${itinerary.budgetUtilizationPercent}%` },
                ]}
              />
            </View>
            <View style={styles.progressFooter}>
              <Text style={styles.progressPercent}>
                {itinerary.budgetUtilizationPercent}% utilized
              </Text>
              <Text style={styles.bufferText}>
                ₹{itinerary.remainingBuffer} buffer safe
              </Text>
            </View>
          </View>

          {/* Expense Micro-Breakdown Chips */}
          <View style={styles.expenseChipsRow}>
            <View style={styles.expenseChip}>
              <Text style={styles.expenseChipIcon}>🛺</Text>
              <Text style={styles.expenseChipText}>
                Transport: ₹{itinerary.expenseBreakdown.transport}
              </Text>
            </View>
            <View style={styles.expenseChip}>
              <Text style={styles.expenseChipIcon}>🍜</Text>
              <Text style={styles.expenseChipText}>
                Food: ₹{itinerary.expenseBreakdown.food}
              </Text>
            </View>
            <View style={styles.expenseChip}>
              <Text style={styles.expenseChipIcon}>🎟️</Text>
              <Text style={styles.expenseChipText}>
                Entry: ₹{itinerary.expenseBreakdown.entry}
              </Text>
            </View>
          </View>
        </View>

        {/* Timeline Header */}
        <View style={styles.timelineHeader}>
          <Text style={styles.timelineHeading}>Curated Itinerary</Text>
          <Text style={styles.stopsCount}>
            {itinerary.stops.length} Stops Planned
          </Text>
        </View>

        {/* Vertical Timeline Stream */}
        <View style={styles.timelineContainer}>
          {itinerary.stops.map((stop, idx) => {
            const isLast = idx === itinerary.stops.length - 1;
            return (
              <View key={stop.id} style={styles.timelineRow}>
                {/* Milestone Node */}
                <View style={styles.milestoneCol}>
                  <View
                    style={[
                      styles.nodeCircle,
                      isLast ? styles.nodeCircleLast : styles.nodeCircleNormal,
                    ]}
                  >
                    <Text
                      style={[
                        styles.nodeNumber,
                        isLast ? styles.nodeNumberLast : styles.nodeNumberNormal,
                      ]}
                    >
                      {stop.stopNumber}
                    </Text>
                  </View>
                  {!isLast ? <View style={styles.verticalDottedLine} /> : null}
                </View>

                {/* Node Card */}
                <View style={styles.nodeCard}>
                  <View style={styles.nodeTimeRow}>
                    <Text style={styles.nodeTime}>⏰ {stop.time}</Text>
                    <View style={styles.nodeTagPill}>
                      <Text style={styles.nodeTagText}>{stop.tag}</Text>
                    </View>
                  </View>

                  <Image
                    source={{ uri: stop.imageUrl }}
                    style={styles.nodeImage}
                  />

                  <Text style={styles.nodeTitle}>{stop.title}</Text>
                  <Text style={styles.nodeDescription}>{stop.description}</Text>

                  {/* Expense Pill */}
                  <View style={styles.expenseBox}>
                    <Text style={styles.expenseBoxText}>
                      💳 Est. expense: {stop.expense}
                    </Text>
                  </View>

                  {/* Interactive Stop Actions */}
                  <View style={styles.stopActionsRow}>
                    <TouchableOpacity
                      style={styles.stopActionBtn}
                      onPress={() => handleReplaceStop(stop.title)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.stopActionIcon}>⇄</Text>
                      <Text style={styles.stopActionText}>Replace stop</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.stopActionBtn, styles.directionsBtn]}
                      onPress={() =>
                        Alert.alert('Directions', `Navigating to ${stop.title}...`)
                      }
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.stopActionIcon, styles.directionsText]}>
                        ➤
                      </Text>
                      <Text style={[styles.stopActionText, styles.directionsText]}>
                        Directions
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* Curator Tip Reassurance */}
        <View style={styles.curatorTipCard}>
          <Text style={styles.curatorBulb}>💡</Text>
          <View style={styles.curatorTipContent}>
            <Text style={styles.curatorTipHeading}>Curator's Local Tip</Text>
            <Text style={styles.curatorTipBody}>{itinerary.curatorsTip}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Action Dock */}
      <View style={styles.stickyActionDock}>
        <View style={styles.dockCostRow}>
          <View>
            <Text style={styles.totalCostLabel}>TOTAL DAY COST</Text>
            <View style={styles.costValueRow}>
              <Text style={styles.costValue}>₹{itinerary.estimatedExpense}</Text>
              <Text style={styles.underBudgetTag}>(Under budget)</Text>
            </View>
          </View>

          <View style={styles.dockButtons}>
            <TouchableOpacity
              style={styles.shareIconBtn}
              onPress={handleShare}
              activeOpacity={0.7}
            >
              <Text style={styles.shareIcon}>↗</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.saveTripBtn, isSaved && styles.saveTripBtnActive]}
              onPress={handleSaveTrip}
              activeOpacity={0.88}
            >
              <Text style={styles.saveHeart}>{isSaved ? '❤️' : '🤍'}</Text>
              <Text style={styles.saveTripText}>
                {isSaved ? 'Saved ♡' : 'Save my trip'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Modify with AI Link */}
        <TouchableOpacity
          style={styles.modifyAiRow}
          onPress={() => onNavigate('Chatbot')}
          activeOpacity={0.7}
        >
          <Text style={styles.modifyAiIcon}>✦</Text>
          <Text style={styles.modifyAiText}>Modify itinerary with AI</Text>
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
  aiEditBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: colors.secondaryContainer,
    gap: 4,
  },
  aiEditIcon: {
    fontSize: 12,
    color: colors.tertiaryContainer,
    fontWeight: 'bold',
  },
  aiEditText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: spacing.margin,
    paddingTop: 16,
    paddingBottom: 130,
    gap: 20,
  },
  masthead: {
    gap: 4,
  },
  planBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  greenPip: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  planBadgeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    letterSpacing: 0.8,
  },
  itineraryTitle: {
    ...typography.headlineLg,
    color: colors.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },
  metaItem: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  metaDot: {
    color: colors.outlineVariant,
  },
  metaAI: {
    ...typography.labelSm,
    color: colors.tertiaryContainer,
    fontWeight: '600',
  },
  budgetCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 22,
    padding: spacing.md,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    gap: 12,
  },
  budgetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  budgetTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  walletIcon: {
    fontSize: 16,
  },
  budgetHeading: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  onTrackPill: {
    backgroundColor: colors.primaryFixed,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  onTrackText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 10,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  metricCol: {
    gap: 2,
  },
  metricLabel: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
  },
  metricValPrimary: {
    ...typography.headlineMd,
    color: colors.primary,
    fontWeight: '700',
  },
  metricValSecondary: {
    ...typography.titleLg,
    color: colors.outline,
  },
  cushionPill: {
    backgroundColor: colors.tertiaryFixed,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  cushionText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.tertiary,
    fontWeight: '700',
  },
  progressWrap: {
    gap: 6,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.secondaryContainer,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressPercent: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontSize: 11,
  },
  bufferText: {
    ...typography.labelSm,
    color: colors.tertiaryContainer,
    fontSize: 11,
  },
  expenseChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  expenseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  expenseChipIcon: {
    fontSize: 12,
  },
  expenseChipText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  timelineHeading: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  stopsCount: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  timelineContainer: {
    gap: 0,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  milestoneCol: {
    alignItems: 'center',
    width: 28,
  },
  nodeCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  nodeCircleNormal: {
    backgroundColor: colors.secondaryContainer,
  },
  nodeCircleLast: {
    backgroundColor: colors.primary,
  },
  nodeNumber: {
    ...typography.labelSm,
    fontWeight: '700',
  },
  nodeNumberNormal: {
    color: colors.primary,
  },
  nodeNumberLast: {
    color: '#FFFFFF',
  },
  verticalDottedLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: 4,
  },
  nodeCard: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 20,
    padding: spacing.md,
    gap: 10,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  nodeTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nodeTime: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  nodeTagPill: {
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  nodeTagText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.primary,
  },
  nodeImage: {
    width: '100%',
    height: 140,
    borderRadius: 14,
  },
  nodeTitle: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  nodeDescription: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    lineHeight: 19,
  },
  expenseBox: {
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  expenseBoxText: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  stopActionsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 4,
  },
  stopActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainer,
    gap: 4,
  },
  stopActionIcon: {
    fontSize: 14,
    color: colors.onSurface,
  },
  stopActionText: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  directionsBtn: {
    backgroundColor: colors.secondaryContainer,
  },
  directionsText: {
    color: colors.primary,
    fontWeight: '700',
  },
  curatorTipCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(218, 230, 215, 0.45)',
    borderRadius: 18,
    padding: spacing.md,
    gap: 12,
  },
  curatorBulb: {
    fontSize: 20,
  },
  curatorTipContent: {
    flex: 1,
  },
  curatorTipHeading: {
    ...typography.titleMd,
    color: colors.primary,
  },
  curatorTipBody: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 2,
    lineHeight: 18,
  },
  stickyActionDock: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(250, 248, 242, 0.96)',
    paddingHorizontal: spacing.margin,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.06)',
    gap: 8,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 8,
  },
  dockCostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalCostLabel: {
    ...typography.labelSm,
    fontSize: 9,
    color: colors.secondary,
    letterSpacing: 0.8,
  },
  costValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  costValue: {
    ...typography.headlineSm,
    color: colors.primary,
    fontWeight: '700',
  },
  underBudgetTag: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.primary,
  },
  dockButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shareIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  saveTripBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    height: 44,
    borderRadius: 22,
    gap: 6,
  },
  saveTripBtnActive: {
    backgroundColor: colors.primaryContainer,
  },
  saveHeart: {
    fontSize: 14,
  },
  saveTripText: {
    ...typography.labelMd,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  modifyAiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingTop: 2,
  },
  modifyAiIcon: {
    fontSize: 12,
    color: colors.tertiaryContainer,
  },
  modifyAiText: {
    ...typography.labelSm,
    color: colors.tertiaryContainer,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
