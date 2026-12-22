import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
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
        uri: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.overlay}>
        {/* Top Brand Header */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.brandRow}
            onPress={onOpenSwitcher}
            activeOpacity={0.8}
          >
            <View style={styles.compassBadge}>
              <Image
                source={require('../assets/logo.jpg')}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.brandTitle}>TripMate AI</Text>
          </TouchableOpacity>

          <View style={styles.editionPill}>
            <Text style={styles.editionText}>Editorial Edition</Text>
          </View>
        </View>

        {/* Bottom Editorial Content & CTA */}
        <View style={styles.bottomSection}>
          <Text style={styles.eyebrow}>CURATED JOURNEYS</Text>

          <Text style={styles.headline}>
            Every journey{'\n'}has a story.
          </Text>

          <Text style={styles.subtitle}>
            Thoughtful itineraries, quiet local discoveries, and an AI travel
            concierge crafted for unhurried exploration.
          </Text>

          <TouchableOpacity
            style={styles.getStartedBtn}
            onPress={() => onNavigate('Home')}
            activeOpacity={0.9}
          >
            <Text style={styles.getStartedText}>Get Started  →</Text>
          </TouchableOpacity>

          <View style={styles.signInRow}>
            <Text style={styles.signInPrompt}>Already have an account? </Text>
            <TouchableOpacity
              onPress={() => onNavigate('Login')}
              activeOpacity={0.7}
            >
              <Text style={styles.signInLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    backgroundColor: 'rgba(12, 22, 18, 0.48)',
    justifyContent: 'space-between',
    paddingTop: 52,
    paddingBottom: 36,
    paddingHorizontal: 24,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  compassBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F5F3EE',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 38,
    height: 38,
  },
  brandTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'serif',
    letterSpacing: 0.2,
  },
  editionPill: {
    backgroundColor: 'rgba(20, 48, 38, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  editionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D8E8DF',
    letterSpacing: 0.3,
  },
  bottomSection: {
    width: '100%',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.78)',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  headline: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'serif',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255, 255, 255, 0.86)',
    marginBottom: 28,
  },
  getStartedBtn: {
    backgroundColor: '#F5F3EE',
    borderRadius: 28,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  getStartedText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#172A22',
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInPrompt: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.78)',
  },
  signInLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },
});
