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

interface SignUpScreenProps {
  onNavigate: (screen: RootScreenName) => void;
  onOpenSwitcher?: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [fullName, setFullName] = useState('Subrat Mohanty');
  const [email, setEmail] = useState('subrat@cuttacktravel.in');
  const [password, setPassword] = useState('MahanadiExplorer2025');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Cuttack');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeNewsletter, setAgreeNewsletter] = useState(true);
  const [loading, setLoading] = useState(false);

  const cities = ['Cuttack', 'Bhubaneswar', 'Visiting soon'];

  const handleSignUp = () => {
    if (!fullName || !email || !password) {
      Alert.alert('Required', 'Please fill in all registration fields');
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
        onBack={() => onNavigate('Login')}
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Eyebrow Pill */}
        <View style={styles.eyebrowPill}>
          <Text style={styles.sparkleIcon}>✦</Text>
          <Text style={styles.eyebrowText}>AI-CRAFTED ITINERARIES</Text>
        </View>

        <Text style={styles.headline}>Create your account.</Text>
        <Text style={styles.subheadline}>
          Unlock personalized local recommendations, budget tracking, and offline guides.
        </Text>

        {/* Card Form */}
        <View style={styles.formCard}>
          {/* Full Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Subrat Mohanty"
                placeholderTextColor={colors.outline}
                value={fullName}
                onChangeText={setFullName}
              />
            </View>
          </View>

          {/* Email Address */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>✉</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. subrat@cuttacktravel.in"
                placeholderTextColor={colors.outline}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password with Strength Meter */}
          <View style={styles.inputGroup}>
            <View style={styles.passwordLabelRow}>
              <Text style={styles.inputLabel}>Password</Text>
              <Text style={styles.strengthText}>Good — letters & numbers</Text>
            </View>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Create secure password"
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

            {/* 4-Stage Strength Segments */}
            <View style={styles.strengthBarsRow}>
              <View style={[styles.strengthBar, styles.strengthBarFilled]} />
              <View style={[styles.strengthBar, styles.strengthBarFilled]} />
              <View style={[styles.strengthBar, styles.strengthBarFilled]} />
              <View style={[styles.strengthBar, styles.strengthBarEmpty]} />
            </View>
          </View>

          {/* Where are you based? City Chips */}
          <View style={styles.citySection}>
            <View style={styles.cityLabelRow}>
              <Text style={styles.inputLabel}>Where are you based?</Text>
              <Text style={styles.cityHint}>Local AI contextualizer</Text>
            </View>

            <View style={styles.cityPillsRow}>
              {cities.map((city) => {
                const isSelected = selectedCity === city;
                return (
                  <TouchableOpacity
                    key={city}
                    style={[
                      styles.cityChip,
                      isSelected ? styles.cityChipActive : styles.cityChipInactive,
                    ]}
                    onPress={() => setSelectedCity(city)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.cityChipIcon}>
                      {isSelected ? '✓' : '○'}
                    </Text>
                    <Text
                      style={[
                        styles.cityChipLabel,
                        isSelected && styles.cityChipLabelActive,
                      ]}
                    >
                      {city}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Terms & Newsletter Consents */}
          <View style={styles.consentsContainer}>
            <TouchableOpacity
              style={styles.consentRow}
              onPress={() => setAgreeTerms(!agreeTerms)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  agreeTerms && styles.checkboxActive,
                ]}
              >
                {agreeTerms ? <Text style={styles.checkmark}>✓</Text> : null}
              </View>
              <Text style={styles.consentText}>
                I agree to TripMate's{' '}
                <Text style={styles.consentLink}>Terms of Service</Text> &{' '}
                <Text style={styles.consentLink}>Privacy Policy</Text>.
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.consentRow}
              onPress={() => setAgreeNewsletter(!agreeNewsletter)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  agreeNewsletter && styles.checkboxActive,
                ]}
              >
                {agreeNewsletter ? <Text style={styles.checkmark}>✓</Text> : null}
              </View>
              <Text style={styles.consentText}>
                Send me weekly curated secret spots, silver filigree trails & food
                gems in Odisha.
              </Text>
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <Button
            title="Create Account"
            onPress={handleSignUp}
            loading={loading}
            trailingIcon="↗"
            variant="primary"
          />
        </View>

        {/* Social Authentication */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity
            style={styles.socialBtn}
            onPress={handleSignUp}
            activeOpacity={0.8}
          >
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialLabel}>Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={handleSignUp}
            activeOpacity={0.8}
          >
            <Text style={styles.socialIcon}></Text>
            <Text style={styles.socialLabel}>Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Member Preview Card */}
        <View style={styles.memberPreviewCard}>
          <View style={styles.previewIconFrame}>
            <Text style={styles.previewCardIcon}>💎</Text>
          </View>
          <View style={styles.previewInfo}>
            <Text style={styles.previewBadge}>MEMBERS PREVIEW</Text>
            <Text style={styles.previewHeading}>Silver Filigree of Cuttack</Text>
            <Text style={styles.previewSub}>
              Unlocked immediately upon registration
            </Text>
          </View>
        </View>

        {/* Footer Login Link */}
        <View style={styles.footerRow}>
          <Text style={styles.alreadyText}>Already exploring with us?</Text>
          <TouchableOpacity onPress={() => onNavigate('Login')}>
            <Text style={styles.loginLink}> Log in</Text>
          </TouchableOpacity>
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
    paddingBottom: 36,
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    backgroundColor: colors.secondaryContainer,
    marginBottom: 10,
    gap: 4,
  },
  sparkleIcon: {
    fontSize: 12,
    color: colors.tertiaryContainer,
  },
  eyebrowText: {
    ...typography.labelSm,
    color: colors.primary,
    fontSize: 10,
    letterSpacing: 0.8,
  },
  headline: {
    ...typography.headlineLg,
    color: colors.primary,
  },
  subheadline: {
    ...typography.bodyMd,
    color: colors.secondary,
    marginTop: 6,
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 22,
    padding: spacing.md,
    marginTop: 18,
    gap: 16,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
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
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 48,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  strengthText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
  eyeBtn: {
    padding: 6,
  },
  eyeIcon: {
    fontSize: 16,
  },
  strengthBarsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  strengthBarFilled: {
    backgroundColor: colors.primary,
  },
  strengthBarEmpty: {
    backgroundColor: colors.surfaceContainerHigh,
  },
  citySection: {
    gap: 8,
  },
  cityLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cityHint: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
  },
  cityPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9999,
    gap: 6,
  },
  cityChipActive: {
    backgroundColor: colors.secondaryContainer,
  },
  cityChipInactive: {
    backgroundColor: colors.surfaceContainerLow,
  },
  cityChipIcon: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: 'bold',
  },
  cityChipLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
  cityChipLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  consentsContainer: {
    gap: 12,
    marginVertical: 4,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  consentText: {
    flex: 1,
    ...typography.bodySm,
    color: colors.secondary,
    lineHeight: 18,
  },
  consentLink: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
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
  socialRow: {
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
    gap: 8,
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
  memberPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerLow,
    marginTop: 20,
  },
  previewIconFrame: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  previewCardIcon: {
    fontSize: 22,
  },
  previewInfo: {
    flex: 1,
  },
  previewBadge: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.tertiary,
    letterSpacing: 0.5,
  },
  previewHeading: {
    ...typography.titleMd,
    color: colors.onSurface,
    marginTop: 1,
  },
  previewSub: {
    ...typography.bodySm,
    color: colors.secondary,
    fontSize: 11,
    marginTop: 1,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  alreadyText: {
    ...typography.bodyMd,
    color: colors.secondary,
  },
  loginLink: {
    ...typography.titleMd,
    color: colors.primary,
    fontWeight: '700',
  },
});
