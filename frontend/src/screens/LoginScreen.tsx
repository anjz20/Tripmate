import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { RootScreenName } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: RootScreenName) => void;
  onOpenSwitcher?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [email, setEmail] = useState('ananya.ray@domain.com');
  const [password, setPassword] = useState('cuttackTravel2025');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Required', 'Please enter your email and password');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate('Home');
    }, 800);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        showBack
        onBack={() => onNavigate('Splash')}
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Concierge Status Pill */}
        <View style={styles.statusPill}>
          <View style={styles.pulseDot} />
          <Text style={styles.statusText}>TripMate AI Concierge</Text>
        </View>

        {/* Editorial Headline */}
        <Text style={styles.headline}>Welcome back.</Text>
        <Text style={styles.subheadline}>
          Sign in to pick up your Cuttack journey and curated local itineraries.
        </Text>

        {/* Active Expedition Ambient Preview Card */}
        <TouchableOpacity
          style={styles.expeditionCard}
          onPress={() => onNavigate('Itinerary')}
          activeOpacity={0.88}
        >
          <View style={styles.expeditionIconBox}>
            <Text style={styles.expeditionBoxIcon}>🏰</Text>
          </View>
          <View style={styles.expeditionContent}>
            <View style={styles.expeditionTagRow}>
              <Text style={styles.sparkleIcon}>✦</Text>
              <Text style={styles.expeditionTag}>ACTIVE EXPEDITION</Text>
            </View>
            <Text style={styles.expeditionTitle}>
              Silver City Heritage & Artisans
            </Text>
            <Text style={styles.expeditionSub}>3 days planned • 8 spots saved</Text>
          </View>
          <Text style={styles.navArrow}>➔</Text>
        </TouchableOpacity>

        {/* Form Inputs */}
        <View style={styles.formContainer}>
          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>✉</Text>
              <TextInput
                style={styles.input}
                placeholder="name@example.com"
                placeholderTextColor={colors.outline}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={colors.outline}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.eyeBtn}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.7}
              >
                <Text style={styles.eyeIcon}>{showPassword ? '👁' : '🙈'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.rememberRow}
              onPress={() => setRememberMe(!rememberMe)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  rememberMe && styles.checkboxActive,
                ]}
              >
                {rememberMe ? <Text style={styles.checkmark}>✓</Text> : null}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onNavigate('ForgotPassword')}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In CTA */}
          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            trailingIcon="↗"
            variant="primary"
          />
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Authentication Grid */}
        <View style={styles.socialGrid}>
          <TouchableOpacity
            style={styles.socialBtn}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialLabel}>Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.socialIcon}></Text>
            <Text style={styles.socialLabel}>Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => onNavigate('ForgotPassword')}
            activeOpacity={0.8}
          >
            <Text style={styles.socialIcon}>📱</Text>
            <Text style={styles.socialLabel}>OTP</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Signup Link & Security Token */}
        <View style={styles.footerSection}>
          <View style={styles.signupPromptRow}>
            <Text style={styles.noAccountText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => onNavigate('SignUp')}>
              <Text style={styles.signupLink}> Create an account</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.securityBadge}>
            <Text style={styles.shieldIcon}>🛡️</Text>
            <Text style={styles.securityText}>
              256-bit secure travel authentication
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.margin,
    paddingTop: 16,
    paddingBottom: 32,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    backgroundColor: colors.secondaryContainer,
    marginBottom: 12,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: 6,
  },
  statusText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  headline: {
    ...typography.headlineLg,
    color: colors.onSurface,
  },
  subheadline: {
    ...typography.bodyMd,
    color: colors.secondary,
    marginTop: 6,
    lineHeight: 22,
  },
  expeditionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerLow,
    marginVertical: 18,
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.05)',
  },
  expeditionIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  expeditionBoxIcon: {
    fontSize: 22,
  },
  expeditionContent: {
    flex: 1,
  },
  expeditionTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sparkleIcon: {
    fontSize: 10,
    color: colors.tertiaryContainer,
  },
  expeditionTag: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.onSurfaceVariant,
    letterSpacing: 0.5,
  },
  expeditionTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginTop: 2,
  },
  expeditionSub: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
    marginTop: 2,
  },
  navArrow: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 8,
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.08)',
  },
  inputIcon: {
    fontSize: 16,
    color: colors.secondary,
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 48,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  eyeBtn: {
    padding: 6,
  },
  eyeIcon: {
    fontSize: 16,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1.5,
    borderColor: colors.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rememberText: {
    ...typography.bodySm,
    color: colors.secondary,
  },
  forgotText: {
    ...typography.labelMd,
    color: colors.tertiaryContainer,
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.surfaceContainerHigh,
  },
  dividerText: {
    ...typography.labelSm,
    color: colors.outline,
    paddingHorizontal: 12,
    letterSpacing: 0.8,
  },
  socialGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.surfaceContainerLowest,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.08)',
  },
  socialIcon: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  socialLabel: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 28,
    gap: 14,
  },
  signupPromptRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noAccountText: {
    ...typography.bodyMd,
    color: colors.secondary,
  },
  signupLink: {
    ...typography.titleMd,
    color: colors.primary,
    fontWeight: '700',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: colors.surfaceContainerLow,
    gap: 6,
  },
  shieldIcon: {
    fontSize: 14,
  },
  securityText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
  },
});
