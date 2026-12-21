import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Home,
  Compass,
  Sparkles,
  MessageSquare,
  User,
} from 'lucide-react-native';
import { RootScreenName } from '../types';

interface BottomNavProps {
  currentScreen: RootScreenName;
  onNavigate: (screen: RootScreenName) => void;
}

const TABS: {
  name: RootScreenName;
  label: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
}[] = [
  { name: 'Home', label: 'Home', Icon: Home },
  { name: 'PlaceDetails', label: 'Explore', Icon: Compass },
  { name: 'AITripPlanner', label: 'Plan', Icon: Sparkles },
  { name: 'Community', label: 'Community', Icon: MessageSquare },
  { name: 'Profile', label: 'Profile', Icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onNavigate,
}) => {
  return (
    <View style={styles.navBar}>
      {TABS.map(({ name, label, Icon }) => {
        const isActive = currentScreen === name;
        const color = isActive ? '#133C2D' : '#6B726E';

        return (
          <TouchableOpacity
            key={label}
            style={styles.tabItem}
            onPress={() => onNavigate(name)}
            activeOpacity={0.75}
          >
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Icon size={20} color={color} strokeWidth={isActive ? 2.2 : 1.8} />
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#ECE8DF',
    paddingTop: 8,
    paddingBottom: 14,
    paddingHorizontal: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minWidth: 56,
  },
  iconWrap: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: '#DCEFE0',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6B726E',
  },
  tabLabelActive: {
    fontWeight: '700',
    color: '#133C2D',
  },
});
