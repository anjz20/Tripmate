import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { Button } from '../components/Button';
import { RootScreenName } from '../types';

interface SplashScreenProps {
  onNavigate: (screen: RootScreenName) => void;
  onOpenSwitcher?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Brand Navigation */}
          <View style={styles.topHeader}>
            <View style={styles.conciergePill}>
              <View style={styles.activeDot} />
              <Text style={styles.conciergeText}>CONCIERGE EDITION</Text>
            </View>

            <TouchableOpacity
              style={styles.menuBtn}
              onPress={onOpenSwitcher}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>❖</Text>
            </TouchableOpacity>
          </View>

          {/* Central Monogram & Editorial Narrative */}
          <View style={styles.centerSection}>
            <View style={styles.monogramOuter}>
              <View style={styles.monogramInner}>
                <Text style={styles.monogramIcon}>🧭</Text>
              </View>
              <View style={styles.sparklePip}>
                <Text style={styles.sparkleIcon}>✦</Text>
              </View>
            </View>

            <Text style={styles.brandTitle}>
              TripMate <Text style={styles.italicBrand}>AI</Text>
            </Text>

            <Text style={styles.taglineQuote}>
              “Every city has a secret pulse.”
            </Text>

            <Text style={styles.description}>
              Thoughtful escapes, curated by local intelligence & personal budget.
            </Text>

            {/* Value Badges */}
            <View style={styles.badgesRow}>
              <View style={styles.badgePill}>
                <Text style={styles.badgeText}>₹ Cuttack & Beyond</Text>
              </View>
              <View style={[styles.badgePill, styles.badgeSage]}>
                <Text style={[styles.badgeText, styles.badgeTextSage]}>
                  ✓ Local Guides
                </Text>
              </View>
              <View style={styles.badgePill}>
                <Text style={styles.badgeText}>⚙ Smart Budgeting</Text>
              </View>
            </View>
          </View>

          {/* Bottom Card & CTA */}
          <View style={styles.bottomSection}>
            {/* Insider Dispatch Preview Card */}
            <TouchableOpacity
              style={styles.previewCard}
              onPress={() => onNavigate('PlaceDetails')}
              activeOpacity={0.9}
            >
              <View style={styles.previewIconBox}>
                <Text style={styles.previewBoxIcon}>🌅</Text>
              </View>
              <View style={styles.previewContent}>
                <View style={styles.previewHeaderRow}>
                  <Text style={styles.previewCategory}>INSIDER DISPATCH</Text>
                  <View style={styles.newBadge}>
                    <Text style={styles.newBadgeText}>New Route</Text>
                  </View>
                </View>
                <Text style={styles.previewTitle}>Mahanadi Sunset Tea Trail</Text>
                <Text style={styles.previewMeta}>
                  3 artisan spots • Est. budget ₹450 • Slow travel vibe
                </Text>
              </View>
            </TouchableOpacity>

            {/* Buttons */}
            <View style={styles.actionButtons}>
              <Button
                title="Get Started"
                onPress={() => onNavigate('Home')}
                trailingIcon="→"
                variant="primary"
              />

              <TouchableOpacity
                style={styles.signInButton}
                onPress={() => onNavigate('Login')}
                activeOpacity={0.7}
              >
                <Text style={styles.signInText}>
                  I already have an account •{' '}
                  <Text style={styles.signInLink}>Sign In</Text>
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.copyrightText}>
              © 2025 TripMate AI Technologies. Handcrafted with local pride.
            </Text>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 248, 242, 0.88)',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.margin,
    paddingTop: 16,
    paddingBottom: 24,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  conciergePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLowest,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: 6,
  },
  conciergeText: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.secondary,
    letterSpacing: 1,
  },
  menuBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  centerSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  monogramOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    position: 'relative',
  },
  monogramInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramIcon: {
    fontSize: 28,
  },
  sparklePip: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleIcon: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  brandTitle: {
    ...typography.display,
    color: colors.onSurface,
    textAlign: 'center',
  },
  italicBrand: {
    fontStyle: 'italic',
    color: colors.primary,
    fontWeight: '400',
  },
  taglineQuote: {
    ...typography.headlineSm,
    fontStyle: 'italic',
    color: colors.secondary,
    textAlign: 'center',
    marginTop: 6,
  },
  description: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 290,
    marginTop: 10,
    lineHeight: 22,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  badgePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLowest,
  },
  badgeSage: {
    backgroundColor: colors.secondaryContainer,
  },
  badgeText: {
    ...typography.labelMd,
    color: colors.onSurface,
    fontSize: 11,
  },
  badgeTextSage: {
    color: colors.primary,
    fontWeight: '700',
  },
  bottomSection: {
    width: '100%',
    gap: 16,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerLowest,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  previewIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  previewBoxIcon: {
    fontSize: 22,
  },
  previewContent: {
    flex: 1,
  },
  previewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewCategory: {
    ...typography.labelSm,
    color: colors.secondary,
    letterSpacing: 0.5,
  },
  newBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: colors.tertiaryFixed,
  },
  newBadgeText: {
    ...typography.labelSm,
    fontSize: 9,
    color: colors.tertiary,
    fontWeight: '700',
  },
  previewTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginTop: 2,
  },
  previewMeta: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
    marginTop: 2,
  },
  actionButtons: {
    gap: 10,
  },
  signInButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  signInText: {
    ...typography.bodyMd,
    color: colors.secondary,
  },
  signInLink: {
    ...typography.titleMd,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  copyrightText: {
    ...typography.labelSm,
    color: colors.outline,
    textAlign: 'center',
    fontSize: 10,
  },
});
