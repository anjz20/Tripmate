import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import {
  Search,
  Lightbulb,
  Bookmark,
  Heart,
  MessageSquare,
  SquarePen,
} from 'lucide-react-native';
import { BottomNav } from '../components/BottomNav';
import { RootScreenName } from '../types';

interface CommunityScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

const STORIES = [
  {
    id: 'elena',
    name: 'Elena · Kyoto',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    ringColor: '#B87A56',
  },
  {
    id: 'marcus',
    name: 'Marcus · Lisbon',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    ringColor: '#133C2D',
  },
  {
    id: 'sora',
    name: 'Sora · Oaxaca',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    ringColor: '#133C2D',
  },
];

export const CommunityScreen: React.FC<CommunityScreenProps> = ({
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Header */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Community</Text>
          <Text style={styles.headerTag}>Field Notes</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search size={16} color="#8B8E89" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search stories, local tips, or cities"
            placeholderTextColor="#8B8E89"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Trending Stories */}
        <Text style={styles.sectionTitle}>Trending stories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesRow}
        >
          {STORIES.map((story) => (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              activeOpacity={0.85}
            >
              <View
                style={[styles.storyRing, { borderColor: story.ringColor }]}
              >
                <Image
                  source={{ uri: story.avatar }}
                  style={styles.storyAvatar}
                />
              </View>
              <Text style={styles.storyName}>{story.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Local Secret Tip Card */}
        <View style={styles.tipCard}>
          <Lightbulb size={18} color="#133C2D" style={styles.tipIcon} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Local secret · Lisbon</Text>
            <Text style={styles.tipBody}>
              Ride Tram 12E instead of 28E for the same Alfama hills without the
              queue.
            </Text>
          </View>
        </View>

        {/* Community Post Card */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <View style={styles.postAuthorRow}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
                }}
                style={styles.postAvatar}
              />
              <View>
                <Text style={styles.postAuthor}>Marcus Thorne</Text>
                <Text style={styles.postMeta}>Alfama, Lisbon · 2h ago</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setBookmarked((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Bookmark
                size={18}
                color={bookmarked ? '#133C2D' : '#6B726E'}
                fill={bookmarked ? '#133C2D' : 'transparent'}
              />
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80',
            }}
            style={styles.postImage}
          />

          <View style={styles.postBody}>
            <Text style={styles.postTitle}>
              Morning light over tiled rooftops
            </Text>
            <Text style={styles.postExcerpt}>
              Walked up to Miradouro de Santa Luzia at 07:15 before the cafés
              opened. Quietest hour in the city.
            </Text>

            <View style={styles.postFooter}>
              <TouchableOpacity
                style={styles.reactionBtn}
                onPress={() => setLiked((prev) => !prev)}
                activeOpacity={0.7}
              >
                <Heart
                  size={16}
                  color={liked ? '#B87A56' : '#525E58'}
                  fill={liked ? '#B87A56' : 'transparent'}
                />
                <Text style={styles.reactionText}>{liked ? 143 : 142}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.reactionBtn}
                activeOpacity={0.7}
              >
                <MessageSquare size={16} color="#525E58" />
                <Text style={styles.reactionText}>18</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Compose Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          Alert.alert('New Field Note', 'Share a story with the community.')
        }
        activeOpacity={0.9}
      >
        <SquarePen size={20} color="#FFFFFF" />
      </TouchableOpacity>

      <BottomNav currentScreen="Community" onNavigate={onNavigate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  scrollContent: {
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 110,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  headerTag: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8D5B3E',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#16231D',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 12,
  },
  storiesRow: {
    gap: 16,
    paddingBottom: 18,
  },
  storyItem: {
    alignItems: 'center',
    gap: 6,
  },
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  storyName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#16231D',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#DCEFE0',
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
  },
  tipIcon: {
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#133C2D',
    marginBottom: 3,
  },
  tipBody: {
    fontSize: 12,
    lineHeight: 17,
    color: '#2B4A3C',
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  postAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  postAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  postAuthor: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16231D',
  },
  postMeta: {
    fontSize: 11,
    color: '#6B726E',
  },
  postImage: {
    width: '100%',
    height: 200,
  },
  postBody: {
    padding: 16,
  },
  postTitle: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 6,
  },
  postExcerpt: {
    fontSize: 12,
    lineHeight: 18,
    color: '#525E58',
    marginBottom: 14,
  },
  postFooter: {
    flexDirection: 'row',
    gap: 18,
  },
  reactionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reactionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#525E58',
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 84,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});
