import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { CommunityPost } from '../types';
import { colors, typography, spacing } from '../theme';

interface CommunityCardProps {
  post: CommunityPost;
  onLike?: (id: string) => void;
  onBookmark?: (id: string) => void;
  onShare?: (post: CommunityPost) => void;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({
  post,
  onLike,
  onBookmark,
  onShare,
}) => {
  const [liked, setLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [bookmarked, setBookmarked] = useState(post.isBookmarked || false);

  const handleLike = () => {
    const nextState = !liked;
    setLiked(nextState);
    setLikesCount(nextState ? likesCount + 1 : likesCount - 1);
    if (onLike) onLike(post.id);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    if (onBookmark) onBookmark(post.id);
  };

  return (
    <View style={styles.card}>
      {/* Author Header */}
      <View style={styles.authorRow}>
        <Image source={{ uri: post.authorAvatar }} style={styles.avatar} />
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{post.authorName}</Text>
          <Text style={styles.authorRole}>
            {post.authorRole} • {post.createdAt}
          </Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Story Photograph */}
      {post.imageUrl ? (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: post.imageUrl }}
            style={styles.storyImage}
            resizeMode="cover"
          />
          <View style={styles.locationPill}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText} numberOfLines={1}>
              {post.location}
            </Text>
          </View>
        </View>
      ) : null}

      {/* Narrative & Insights */}
      <View style={styles.narrativeContainer}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.story}>{post.story}</Text>

        {/* Micro-Metadata Tags */}
        <View style={styles.tagWrap}>
          {post.tags.map((tag, idx) => (
            <View key={idx} style={styles.tagBadge}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Social Actions Ledger */}
        <View style={styles.socialRow}>
          <View style={styles.leftActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={handleLike}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>{liked ? '❤️' : '🤍'}</Text>
              <Text style={[styles.actionCount, liked && styles.actionCountLiked]}>
                {likesCount}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionCount}>{post.commentsCount}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => onShare && onShare(post)}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>↗</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={handleBookmark}
            activeOpacity={0.7}
          >
            <Text style={styles.bookmarkIcon}>{bookmarked ? '🔖' : '🏷️'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    backgroundColor: colors.surfaceContainerLowest,
    overflow: 'hidden',
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.05)',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainer,
  },
  authorInfo: {
    flex: 1,
    marginLeft: 10,
  },
  authorName: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  authorRole: {
    ...typography.labelSm,
    color: colors.secondary,
    marginTop: 2,
  },
  moreButton: {
    padding: 6,
  },
  moreIcon: {
    fontSize: 18,
    color: colors.outline,
  },
  imageContainer: {
    width: '100%',
    height: 220,
    position: 'relative',
    backgroundColor: colors.surfaceContainer,
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },
  locationPill: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: 'rgba(250, 248, 242, 0.92)',
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  locationText: {
    ...typography.labelSm,
    color: colors.onSurface,
    fontWeight: '700',
    maxWidth: 220,
  },
  narrativeContainer: {
    padding: spacing.md,
  },
  title: {
    ...typography.headlineSm,
    fontSize: 18,
    lineHeight: 24,
    color: colors.primary,
    marginBottom: 6,
  },
  story: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  tagBadge: {
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.05)',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionIcon: {
    fontSize: 16,
  },
  actionCount: {
    ...typography.labelMd,
    color: colors.secondary,
  },
  actionCountLiked: {
    color: colors.tertiaryContainer,
    fontWeight: '700',
  },
  bookmarkBtn: {
    padding: 4,
  },
  bookmarkIcon: {
    fontSize: 18,
  },
});
