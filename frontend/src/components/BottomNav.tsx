import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography } from '../theme';
import { RootScreenName } from '../types';

interface BottomNavProps {
  currentScreen: RootScreenName;
  onNavigate: (screen: RootScreenName) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const tabs = [
    { name: 'Home' as RootScreenName, label: 'Home', icon: '🏠' },
    { name: 'PlaceDetails' as RootScreenName, label: 'Explore', icon: '🧭' },
    { name: 'AITripPlanner' as RootScreenName, label: 'Plan', icon: '✨', isCenter: true },
    { name: 'Community' as RootScreenName, label: 'Stories', icon: '💬' },
    { name: 'Chatbot' as RootScreenName, label: 'Concierge', icon: '🤖' },
  ];

  return (
    <View style={styles.navBar}>
      {tabs.map((tab) => {
        const isActive = currentScreen === tab.name;

        if (tab.isCenter) {
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.centerTabContainer}
              onPress={() => onNavigate(tab.name)}
              activeOpacity={0.85}
            >
              <View
                style={[
                  styles.centerCircle,
                  isActive && styles.centerCircleActive,
                ]}
              >
                <Text style={styles.centerIcon}>{tab.icon}</Text>
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  isActive ? styles.tabLabelActive : styles.tabLabelInactive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => onNavigate(tab.name)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.tabLabel,
                isActive ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    height: 64,
    backgroundColor: 'rgba(250, 248, 242, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 78, 61, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    elevation: 8,
    shadowColor: '#234E3D',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 54,
    paddingVertical: 4,
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
    opacity: 0.65,
  },
  tabIconActive: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    ...typography.labelSm,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  tabLabelInactive: {
    color: colors.secondary,
    fontWeight: '500',
  },
  centerTabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -16,
  },
  centerCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#234E3D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 2,
    borderColor: colors.surfaceContainerLowest,
  },
  centerCircleActive: {
    backgroundColor: colors.primary,
  },
  centerIcon: {
    fontSize: 18,
  },
});
