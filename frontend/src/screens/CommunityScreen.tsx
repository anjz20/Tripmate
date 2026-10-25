import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { CommunityCard } from '../components/CommunityCard';
import { BottomNav } from '../components/BottomNav';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { CommunityPost, RootScreenName } from '../types';

interface CommunityScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const CommunityScreen: React.FC<CommunityScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);

  // New Post Form
  const [newTitle, setNewTitle] = useState('');
  const [newStory, setNewStory] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSpent, setNewSpent] = useState('');

  const filterCategories = [
    { id: 'all', label: 'All' },
    { id: 'gems', label: '✨ Hidden gems' },
    { id: 'food', label: '☕ Food & Chai' },
    { id: 'nature', label: '🌅 Nature & Sunsets' },
    { id: 'weekend', label: 'Weekend plans' },
    { id: 'budget', label: 'Under ₹500' },
  ];

  useEffect(() => {
    loadPosts();
  }, [activeCategory]);

  const loadPosts = async () => {
    const data = await api.getCommunityPosts(
      activeCategory === 'all' ? undefined : activeCategory
    );
    setPosts(data);
  };

  const handleCreatePost = async () => {
    if (!newTitle.trim() || !newStory.trim()) {
      Alert.alert('Required', 'Please add a place title and your story/tip.');
      return;
    }

    const created = await api.createCommunityPost({
      title: newTitle,
      story: newStory,
      location: newLocation || 'Cuttack, Odisha',
      spentAmount: newSpent || '₹50',
    });

    setPosts([created, ...posts]);
    setShowShareModal(false);
    setNewTitle('');
    setNewStory('');
    setNewLocation('');
    setNewSpent('');

    Alert.alert(
      'Discovery Posted! 🌟',
      'Thank you for sharing your secret spot with the TripMate traveler community.'
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Community"
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Discovery Header Area */}
        <View style={styles.headerArea}>
          <View style={styles.locationTagRow}>
            <View style={styles.locationPill}>
              <Text style={styles.pinIcon}>📍</Text>
              <Text style={styles.locationText}>Cuttack, Odisha</Text>
            </View>
          </View>

          <Text style={styles.headline}>The places locals love</Text>
          <Text style={styles.subheadline}>
            Little discoveries, shared by real people.
          </Text>

          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search local spots, street food, tips..."
              placeholderTextColor={colors.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.filterBtn}>
              <Text style={styles.filterIcon}>⚙</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Horizontal Category Ribbon */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRibbon}
        >
          {filterCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.filterPill,
                  isActive ? styles.filterPillActive : styles.filterPillInactive,
                ]}
                onPress={() => setActiveCategory(cat.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.filterTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Feed Stream */}
        <View style={styles.feedContainer}>
          {posts.map((post) => (
            <CommunityCard
              key={post.id}
              post={post}
              onShare={(p) =>
                Alert.alert('Share Spot', `Sharing "${p.title}" via TripMate.`)
              }
            />
          ))}
        </View>

        {/* Quote Notice Box */}
        <View style={styles.quoteCard}>
          <Text style={styles.quoteIcon}>🌿</Text>
          <Text style={styles.quoteHeading}>Every city has a secret pulse.</Text>
          <Text style={styles.quoteBody}>
            Know a quaint lane, an old sweet shop, or a quiet sunset bench? Share it
            with fellow thoughtful wanderers.
          </Text>
        </View>
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowShareModal(true)}
        activeOpacity={0.88}
      >
        <View style={styles.fabPlusCircle}>
          <Text style={styles.fabPlus}>+</Text>
        </View>
        <Text style={styles.fabText}>Share a discovery</Text>
      </TouchableOpacity>

      {/* Fixed Bottom Navigation */}
      <BottomNav
        currentScreen="Community"
        onNavigate={onNavigate}
      />

      {/* Share Discovery Modal Sheet */}
      <Modal
        visible={showShareModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowShareModal(false)}
      >
        <View style={styles.modalScrim}>
          <View style={styles.modalSheet}>
            <View style={styles.sheetHandle} />

            <View style={styles.modalHeaderRow}>
              <View>
                <Text style={styles.modalSheetTitle}>Share a Local Spot</Text>
                <Text style={styles.modalSheetSub}>
                  Help others experience the real Cuttack
                </Text>
              </View>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setShowShareModal(false)}
              >
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalForm}>
              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Place Name</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. Chandi Temple Street Golgappa"
                  placeholderTextColor={colors.outline}
                  value={newTitle}
                  onChangeText={setNewTitle}
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Location / Area</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. Bidanasi / Khan Nagar Ghat"
                  placeholderTextColor={colors.outline}
                  value={newLocation}
                  onChangeText={setNewLocation}
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Spent Amount / Price</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. ₹40 per plate"
                  placeholderTextColor={colors.outline}
                  value={newSpent}
                  onChangeText={setNewSpent}
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>Your Story & Secret Tip</Text>
                <TextInput
                  style={[styles.modalInput, styles.modalTextArea]}
                  multiline
                  numberOfLines={3}
                  placeholder="What makes this spot special? Best time to go?"
                  placeholderTextColor={colors.outline}
                  value={newStory}
                  onChangeText={setNewStory}
                />
              </View>

              <Button
                title="Post Discovery"
                onPress={handleCreatePost}
                variant="primary"
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 90,
  },
  headerArea: {
    paddingHorizontal: spacing.margin,
    paddingTop: 14,
    gap: 8,
  },
  locationTagRow: {
    flexDirection: 'row',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(218, 230, 215, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4,
  },
  pinIcon: {
    fontSize: 12,
  },
  locationText: {
    ...typography.labelMd,
    color: colors.primary,
    fontWeight: '700',
  },
  headline: {
    ...typography.headlineMd,
    color: colors.primary,
  },
  subheadline: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 9999,
    paddingHorizontal: 14,
    height: 48,
    marginTop: 6,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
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
  filterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    fontSize: 14,
    color: colors.primary,
  },
  filterRibbon: {
    paddingHorizontal: spacing.margin,
    paddingVertical: 14,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  filterPillActive: {
    backgroundColor: colors.primaryContainer,
  },
  filterPillInactive: {
    backgroundColor: colors.surfaceContainerLowest,
  },
  filterText: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  feedContainer: {
    paddingHorizontal: spacing.margin,
  },
  quoteCard: {
    marginHorizontal: spacing.margin,
    backgroundColor: 'rgba(218, 230, 215, 0.45)',
    borderRadius: 20,
    padding: spacing.lg,
    alignItems: 'center',
    textAlign: 'center',
    gap: 8,
    marginTop: 8,
    marginBottom: 20,
  },
  quoteIcon: {
    fontSize: 26,
  },
  quoteHeading: {
    ...typography.headlineSm,
    color: colors.primary,
  },
  quoteBody: {
    ...typography.bodySm,
    color: colors.onSecondaryContainer,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 9999,
    gap: 8,
    shadowColor: '#083727',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  fabPlusCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabPlus: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  fabText: {
    ...typography.titleMd,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  modalScrim: {
    flex: 1,
    backgroundColor: 'rgba(24, 29, 24, 0.65)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.surfaceContainerLowest,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingBottom: 32,
    paddingHorizontal: spacing.margin,
    gap: 16,
  },
  sheetHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.outlineVariant,
    alignSelf: 'center',
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalSheetTitle: {
    ...typography.headlineSm,
    color: colors.primary,
  },
  modalSheetSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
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
  modalForm: {
    gap: 12,
  },
  modalInputGroup: {
    gap: 4,
  },
  modalLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  modalInput: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  modalTextArea: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
});
