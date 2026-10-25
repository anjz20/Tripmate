import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onOpenSwitcher?: () => void;
  rightAction?: React.ReactNode;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBack = false,
  onBack,
  onOpenSwitcher,
  rightAction,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftRow}>
        {showBack ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <Text style={styles.iconText}>←</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoSymbol}>🌿</Text>
            </View>
            <Text style={styles.brandName}>TripMate</Text>
          </View>
        )}
      </View>

      {title ? (
        <View style={styles.centerContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {title}
          </Text>
        </View>
      ) : null}

      <View style={styles.rightRow}>
        {rightAction ? (
          rightAction
        ) : (
          <>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onOpenSwitcher}
              activeOpacity={0.7}
              accessibilityLabel="Screen navigator menu"
            >
              <Text style={styles.navMenuIcon}>❖</Text>
            </TouchableOpacity>

            <View style={styles.profileAvatar}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                }}
                style={styles.avatarImage}
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.margin,
    backgroundColor: 'rgba(250, 248, 242, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(35, 42, 37, 0.06)',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 90,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSymbol: {
    fontSize: 16,
  },
  brandName: {
    ...typography.headlineSm,
    color: colors.primary,
    fontWeight: '700',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  headerTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    fontWeight: '600',
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 90,
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  },
  navMenuIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  profileAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
});
