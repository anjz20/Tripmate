import React, { useState, useEffect } from 'react';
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

interface ForgotPasswordScreenProps {
  onNavigate: (screen: RootScreenName) => void;
  onOpenSwitcher?: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [identifier, setIdentifier] = useState('ananya.ray@domain.com');
  const [step, setStep] = useState<'request' | 'verify'>('request');
  const [pin, setPin] = useState(['7', '2', '', '']);
  const [timer, setTimer] = useState(42);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let interval: any;
    if (step === 'verify' && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => (t > 0 ? t - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleRequest = () => {
    if (!identifier) {
      Alert.alert('Required', 'Please enter your email or phone number');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('verify');
      setTimer(42);
    }, 600);
  };

  const handleVerify = () => {
    Alert.alert(
      'Verified!',
      'Verification confirmed! Proceeding to your journey dashboard.',
      [
        {
          text: 'Continue',
          onPress: () => onNavigate('Home'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
        showBack
        onBack={() => {
          if (step === 'verify') {
            setStep('request');
          } else {
            onNavigate('Login');
          }
        }}
        onOpenSwitcher={onOpenSwitcher}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Reassuring Emblem */}
        <View style={styles.emblemContainer}>
          <View style={styles.emblemCircle}>
            <Text style={styles.emblemIcon}>🔐</Text>
            <View style={styles.sparklePip}>
              <Text style={styles.sparkleIcon}>✦</Text>
            </View>
          </View>

          <Text style={styles.headline}>Reset your password</Text>
          <Text style={styles.subheadline}>
            Enter your registered email address or mobile number. We'll send you an
            instant secure verification code.
          </Text>
        </View>

        {step === 'request' ? (
          /* STEP 1: REQUEST FORM */
          <View style={styles.stepContainer}>
            {/* Recovery Method Tabs */}
            <View style={styles.methodTabsRow}>
              <TouchableOpacity
                style={[
                  styles.methodTab,
                  method === 'email' && styles.methodTabActive,
                ]}
                onPress={() => {
                  setMethod('email');
                  setIdentifier('ananya.ray@domain.com');
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.tabIcon}>✉</Text>
                <Text
                  style={[
                    styles.tabLabel,
                    method === 'email' && styles.tabLabelActive,
                  ]}
                >
                  Email recovery
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.methodTab,
                  method === 'phone' && styles.methodTabActive,
                ]}
                onPress={() => {
                  setMethod('phone');
                  setIdentifier('+91 98765 43210');
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.tabIcon}>📱</Text>
                <Text
                  style={[
                    styles.tabLabel,
                    method === 'phone' && styles.tabLabelActive,
                  ]}
                >
                  Mobile OTP
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Card */}
            <View style={styles.inputCard}>
              <Text style={styles.inputLabel}>
                {method === 'email'
                  ? 'Registered Email Address'
                  : 'Registered Mobile Number'}
              </Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>
                  {method === 'email' ? '@' : '📞'}
                </Text>
                <TextInput
                  style={styles.input}
                  value={identifier}
                  onChangeText={setIdentifier}
                  placeholder={
                    method === 'email' ? 'e.g. ananya.ray@domain.com' : 'e.g. +91 98765 43210'
                  }
                  placeholderTextColor={colors.outline}
                  keyboardType={method === 'email' ? 'email-address' : 'phone-pad'}
                  autoCapitalize="none"
                />
              </View>
              <Text style={styles.securityHint}>
                🛡️ We safeguard your identity with end-to-end tokenized links
              </Text>
            </View>

            {/* Contextual Cue Card */}
            <View style={styles.cueCard}>
              <View style={styles.cueIconFrame}>
                <Text style={styles.cueCardIcon}>🧭</Text>
              </View>
              <View style={styles.cueContent}>
                <Text style={styles.cueTitle}>Planning your next escape?</Text>
                <Text style={styles.cueSub}>
                  Regain access to your customized itineraries safely.
                </Text>
              </View>
            </View>

            {/* Tip Notice */}
            <View style={styles.tipNotice}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>
                <Text style={styles.tipBold}>Tip:</Text> Check your spam or
                promotions folder if you don't receive the email within 60 seconds.
              </Text>
            </View>

            {/* Send Link CTA */}
            <Button
              title="Send Reset Link"
              onPress={handleRequest}
              loading={loading}
              trailingIcon="↗"
              variant="primary"
            />
          </View>
        ) : (
          /* STEP 2: VERIFICATION OTP CODE */
          <View style={styles.stepContainer}>
            {/* Code Sent Feedback */}
            <View style={styles.successBanner}>
              <View style={styles.successBadge}>
                <Text style={styles.successIcon}>✓</Text>
              </View>
              <View style={styles.successInfo}>
                <Text style={styles.successTitle}>Code Sent Successfully</Text>
                <Text style={styles.successSub}>Dispatched to {identifier}</Text>
              </View>
            </View>

            {/* 4-Digit Segmented PIN Card */}
            <View style={styles.otpCard}>
              <View style={styles.otpHeaderRow}>
                <Text style={styles.otpLabel}>Enter 4-digit verification code</Text>
                <TouchableOpacity onPress={() => setStep('request')}>
                  <Text style={styles.editLink}>✎ Edit</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.otpBoxesRow}>
                {[0, 1, 2, 3].map((idx) => (
                  <View key={idx} style={styles.otpBox}>
                    <Text style={styles.otpDigit}>{pin[idx] || '·'}</Text>
                  </View>
                ))}
              </View>

              {/* Countdown Timer */}
              <View style={styles.timerRow}>
                <Text style={styles.timerIcon}>⏱</Text>
                <Text style={styles.timerText}>
                  Resend code in{' '}
                  <Text style={styles.timerValue}>
                    0:{timer < 10 ? `0${timer}` : timer}s
                  </Text>
                </Text>
              </View>

              <TouchableOpacity
                disabled={timer > 0}
                onPress={() => setTimer(42)}
                style={styles.resendBtn}
              >
                <Text
                  style={[
                    styles.resendText,
                    timer === 0 && styles.resendTextActive,
                  ]}
                >
                  Didn't receive code? Resend
                </Text>
              </TouchableOpacity>
            </View>

            {/* Verify CTA */}
            <Button
              title="Verify & Create New Password"
              onPress={handleVerify}
              trailingIcon="✓"
              variant="primary"
            />
          </View>
        )}

        {/* Reassuring Footnote Details */}
        <View style={styles.securityMetaRow}>
          <Text style={styles.metaItem}>🔒 256-bit TLS</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.metaItem}>⏱ Valid 15 mins</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.metaItem}>💬 Concierge Help</Text>
        </View>

        {/* Return to Sign In */}
        <TouchableOpacity
          style={styles.returnRow}
          onPress={() => onNavigate('Login')}
          activeOpacity={0.7}
        >
          <Text style={styles.returnArrow}>←</Text>
          <Text style={styles.returnText}>Return to Sign In</Text>
        </TouchableOpacity>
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
  emblemContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emblemCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    position: 'relative',
  },
  emblemIcon: {
    fontSize: 28,
  },
  sparklePip: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleIcon: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  headline: {
    ...typography.headlineMd,
    color: colors.onSurface,
    textAlign: 'center',
  },
  subheadline: {
    ...typography.bodyMd,
    color: colors.secondary,
    textAlign: 'center',
    maxWidth: 320,
    marginTop: 8,
    lineHeight: 22,
  },
  stepContainer: {
    gap: 16,
  },
  methodTabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainer,
    borderRadius: 9999,
    padding: 4,
  },
  methodTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9999,
    gap: 6,
  },
  methodTabActive: {
    backgroundColor: colors.surfaceContainerLowest,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tabIcon: {
    fontSize: 14,
  },
  tabLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  inputCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: spacing.md,
    gap: 8,
  },
  inputLabel: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputIcon: {
    fontSize: 16,
    color: colors.secondary,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 46,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  securityHint: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
    marginTop: 4,
  },
  cueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 16,
    padding: spacing.md,
    gap: 12,
  },
  cueIconFrame: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cueCardIcon: {
    fontSize: 22,
  },
  cueContent: {
    flex: 1,
  },
  cueTitle: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  cueSub: {
    ...typography.bodySm,
    color: colors.secondary,
    marginTop: 2,
  },
  tipNotice: {
    flexDirection: 'row',
    backgroundColor: 'rgba(218, 230, 215, 0.6)',
    borderRadius: 14,
    padding: spacing.md,
    gap: 10,
  },
  tipIcon: {
    fontSize: 18,
  },
  tipText: {
    flex: 1,
    ...typography.bodySm,
    color: colors.onSecondaryContainer,
    lineHeight: 18,
  },
  tipBold: {
    fontWeight: '700',
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryFixed,
    borderRadius: 16,
    padding: spacing.md,
    gap: 12,
  },
  successBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  successInfo: {
    flex: 1,
  },
  successTitle: {
    ...typography.titleMd,
    color: colors.primary,
  },
  successSub: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    marginTop: 1,
  },
  otpCard: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 18,
    padding: spacing.lg,
    alignItems: 'center',
    gap: 14,
  },
  otpHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  otpLabel: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  editLink: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '700',
  },
  otpBoxesRow: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 8,
  },
  otpBox: {
    width: 56,
    height: 64,
    borderRadius: 14,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(35, 42, 37, 0.08)',
  },
  otpDigit: {
    ...typography.headlineMd,
    color: colors.primary,
    fontWeight: '700',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timerIcon: {
    fontSize: 14,
  },
  timerText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  timerValue: {
    color: colors.primary,
    fontWeight: '700',
  },
  resendBtn: {
    paddingVertical: 4,
  },
  resendText: {
    ...typography.labelMd,
    color: colors.outline,
  },
  resendTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  securityMetaRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  metaItem: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
  },
  dot: {
    color: colors.outlineVariant,
  },
  returnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 6,
  },
  returnArrow: {
    fontSize: 16,
    color: colors.secondary,
  },
  returnText: {
    ...typography.titleMd,
    color: colors.secondary,
  },
});
