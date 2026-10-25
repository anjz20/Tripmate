import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { RootScreenName } from '../types';
import { colors, typography, spacing } from '../theme';

interface ScreenSwitcherModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectScreen: (screen: RootScreenName) => void;
  currentScreen: RootScreenName;
}

interface ScreenOption {
  id: RootScreenName;
  title: string;
  category: string;
  icon: string;
  badge?: string;
}

const SCREENS: ScreenOption[] = [
  { id: 'Splash', title: '1. Splash Screen', category: 'Onboarding', icon: '🌿', badge: 'Entry' },
  { id: 'Login', title: '2. Login Screen', category: 'Authentication', icon: '🔑' },
  { id: 'SignUp', title: '3. Sign Up Screen', category: 'Authentication', icon: '📝' },
  { id: 'ForgotPassword', title: '4. Forgot Password / OTP', category: 'Authentication', icon: '🔐' },
  { id: 'Home', title: '5. Home (Discover Cuttack)', category: 'Core App', icon: '🏛️', badge: 'Main' },
  { id: 'PlaceDetails', title: '6. Place Details (Barabati)', category: 'Core App', icon: '🏰' },
  { id: 'AITripPlanner', title: '7. AI Trip Planner', category: 'AI Tools', icon: '✨', badge: 'AI' },
  { id: 'Itinerary', title: '8. Generated Itinerary', category: 'AI Tools', icon: '🗺️' },
  { id: 'Chatbot', title: '9. AI Travel Concierge Chat', category: 'AI Tools', icon: '💬', badge: 'AI' },
  { id: 'Community', title: '10. Community Discoveries', category: 'Social', icon: '🌟' },
];

export const ScreenSwitcherModal: React.FC<ScreenSwitcherModalProps> = ({
  visible,
  onClose,
  onSelectScreen,
  currentScreen,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.scrim}>
        <View style={styles.modalSheet}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>TripMate Screen Navigator</Text>
              <Text style={styles.modalSubtitle}>
                Select any of the 10 Stitch screens to preview immediately
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {SCREENS.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.screenItem, isActive && styles.screenItemActive]}
                  onPress={() => {
                    onSelectScreen(item.id);
                    onClose();
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.itemLeft}>
                    <Text style={styles.itemIcon}>{item.icon}</Text>
                    <View>
                      <Text
                        style={[
                          styles.itemTitle,
                          isActive && styles.itemTitleActive,
                        ]}
                      >
                        {item.title}
                      </Text>
                      <Text style={styles.itemCategory}>{item.category}</Text>
                    </View>
                  </View>

                  <View style={styles.itemRight}>
                    {item.badge ? (
                      <View
                        style={[
                          styles.badge,
                          item.badge === 'AI' && styles.badgeAI,
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            item.badge === 'AI' && styles.badgeTextAI,
                          ]}
                        >
                          {item.badge}
                        </Text>
                      </View>
                    ) : null}
                    <Text
                      style={[
                        styles.indicator,
                        isActive && styles.indicatorActive,
                      ]}
                    >
                      {isActive ? '● Active' : '→'}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(24, 29, 24, 0.6)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.surfaceContainerLowest,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingBottom: 34,
    paddingHorizontal: spacing.margin,
    maxHeight: '85%',
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.outlineVariant,
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(35, 42, 37, 0.06)',
  },
  modalTitle: {
    ...typography.headlineSm,
    color: colors.primary,
  },
  modalSubtitle: {
    ...typography.bodySm,
    color: colors.secondary,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 14,
    color: colors.secondary,
  },
  list: {
    marginTop: 10,
  },
  screenItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginVertical: 4,
    backgroundColor: colors.surfaceContainerLowest,
  },
  screenItemActive: {
    backgroundColor: colors.secondaryContainer,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemIcon: {
    fontSize: 22,
  },
  itemTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  itemTitleActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  itemCategory: {
    ...typography.labelSm,
    color: colors.secondary,
    fontSize: 11,
    marginTop: 2,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: colors.surfaceContainerLow,
  },
  badgeAI: {
    backgroundColor: colors.tertiaryFixed,
  },
  badgeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    fontWeight: '700',
  },
  badgeTextAI: {
    color: colors.tertiary,
  },
  indicator: {
    ...typography.labelSm,
    color: colors.outline,
    fontWeight: '600',
  },
  indicatorActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});
