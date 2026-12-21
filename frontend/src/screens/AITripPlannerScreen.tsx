import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { RootScreenName } from '../types';

interface AITripPlannerScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

const DESTINATIONS = [
  {
    id: 'kyoto',
    title: 'Kyoto, Japan',
    subtitle: 'Temples, tea houses & autumn cedar',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'oaxaca',
    title: 'Oaxaca, Mexico',
    subtitle: 'Markets, pottery & Zapotec ruins',
    image:
      'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'dolomites',
    title: 'Dolomites, Italy',
    subtitle: 'Alpine lakes & mountain rifugios',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80',
  },
];

export const AITripPlannerScreen: React.FC<AITripPlannerScreenProps> = ({
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState('kyoto');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = DESTINATIONS.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => onNavigate('Home')}
          activeOpacity={0.8}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.stepText}>Step 1 of 6</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* 6-Segment Progress Bar */}
      <View style={styles.progressRow}>
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <View
            key={idx}
            style={[
              styles.progressSegment,
              idx === 0 && styles.progressSegmentActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Where are we heading?</Text>
        <Text style={styles.subtitle}>
          Pick a curated destination or search your own.
        </Text>

        {/* Search Input */}
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Kyoto, Oaxaca, Dolomites..."
            placeholderTextColor="#8B8E89"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Destination Cards */}
        <View style={styles.cardsList}>
          {filteredDestinations.map((dest) => {
            const isSelected = selectedId === dest.id;
            return (
              <TouchableOpacity
                key={dest.id}
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => setSelectedId(dest.id)}
                activeOpacity={0.88}
              >
                <Image source={{ uri: dest.image }} style={styles.cardImage} />
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{dest.title}</Text>
                  <Text style={styles.cardSubtitle}>{dest.subtitle}</Text>
                </View>
                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Text style={styles.checkMark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.prevBtn}
          onPress={() => onNavigate('Home')}
          activeOpacity={0.8}
        >
          <Text style={styles.prevBtnText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => onNavigate('Itinerary')}
          activeOpacity={0.9}
        >
          <Text style={styles.continueBtnText}>Continue  →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 48,
    paddingHorizontal: 18,
    marginBottom: 14,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 16,
    color: '#16231D',
  },
  stepText: {
    fontSize: 12,
    color: '#6B726E',
    fontWeight: '500',
  },
  headerSpacer: {
    width: 38,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 18,
    marginBottom: 22,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#E4E0D8',
  },
  progressSegmentActive: {
    backgroundColor: '#133C2D',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 110,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B726E',
    marginBottom: 18,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 18,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#16231D',
  },
  cardsList: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    gap: 14,
  },
  cardSelected: {
    backgroundColor: '#DCEFE0',
    borderColor: '#133C2D',
  },
  cardImage: {
    width: 68,
    height: 68,
    borderRadius: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#525E58',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#F7F5F0',
  },
  prevBtn: {
    flex: 1,
    backgroundColor: '#EFECE6',
    borderRadius: 26,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prevBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  continueBtn: {
    flex: 2,
    backgroundColor: '#133C2D',
    borderRadius: 26,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
