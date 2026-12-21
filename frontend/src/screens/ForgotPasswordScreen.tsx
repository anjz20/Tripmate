import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { ArrowLeft, MailCheck, CheckCircle2 } from 'lucide-react-native';
import { RootScreenName } from '../types';

interface ForgotPasswordScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onNavigate,
}) => {
  const [email, setEmail] = useState('elena@tripmate.ai');
  const [codeSent, setCodeSent] = useState(true);

  const handleSendReset = () => {
    if (!email.trim()) {
      Alert.alert('Email required', 'Please enter your email address.');
      return;
    }
    setCodeSent(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => onNavigate('Login')}
          activeOpacity={0.8}
        >
          <ArrowLeft size={18} color="#16231D" />
        </TouchableOpacity>
        <Text style={styles.brandTitle}>TripMate AI</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainContent}>
          {/* Mail Badge */}
          <View style={styles.mailBadge}>
            <MailCheck size={20} color="#133C2D" />
          </View>

          <Text style={styles.title}>Reset your password</Text>
          <Text style={styles.subtitle}>
            Enter your email address and we will send a 4-digit verification
            code.
          </Text>

          {/* Email Field */}
          <Text style={styles.fieldLabel}>Email address</Text>
          <TextInput
            style={styles.inputBox}
            value={email}
            onChangeText={setEmail}
            placeholder="elena@tripmate.ai"
            placeholderTextColor="#8B8E89"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Send Reset Link CTA */}
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={handleSendReset}
            activeOpacity={0.9}
          >
            <Text style={styles.sendBtnText}>Send reset link</Text>
          </TouchableOpacity>

          {/* Verification Code Card */}
          {codeSent && (
            <View style={styles.codeCard}>
              <View style={styles.codeHeader}>
                <Text style={styles.codeTitle}>Verification code</Text>
                <Text style={styles.resendText}>Resend in 00:45</Text>
              </View>

              <View style={styles.otpRow}>
                <View style={styles.otpBox}>
                  <Text style={styles.otpDigit}>4</Text>
                </View>
                <View style={styles.otpBox}>
                  <Text style={styles.otpDigit}>8</Text>
                </View>
                <View style={styles.otpBox}>
                  <Text style={styles.otpDigit}>2</Text>
                </View>
                <View style={[styles.otpBox, styles.otpBoxActive]}>
                  <Text style={styles.otpDot}>•</Text>
                </View>
              </View>

              <View style={styles.sentBanner}>
                <CheckCircle2 size={14} color="#133C2D" />
                <Text style={styles.sentText}>Code sent to {email}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Footer Return Link */}
        <TouchableOpacity
          style={styles.returnWrap}
          onPress={() => onNavigate('Login')}
          activeOpacity={0.7}
        >
          <Text style={styles.returnText}>Return to sign in</Text>
        </TouchableOpacity>
      </ScrollView>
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
    marginBottom: 20,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  headerSpacer: {
    width: 38,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 36,
  },
  mainContent: {
    width: '100%',
  },
  mailBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DCEFE0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B726E',
    marginBottom: 22,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
    marginBottom: 6,
  },
  inputBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingHorizontal: 14,
    height: 48,
    fontSize: 13,
    color: '#16231D',
    marginBottom: 16,
  },
  sendBtn: {
    backgroundColor: '#133C2D',
    borderRadius: 26,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  sendBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  codeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8E4DC',
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16231D',
  },
  resendText: {
    fontSize: 11,
    color: '#8D5B3E',
    fontWeight: '500',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  otpBox: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F7F5F0',
    borderWidth: 1,
    borderColor: '#E4E0D8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: '#133C2D',
    borderWidth: 1.5,
  },
  otpDigit: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
  },
  otpDot: {
    fontSize: 18,
    fontWeight: '700',
    color: '#133C2D',
  },
  sentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#DCEFE0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sentText: {
    fontSize: 12,
    color: '#133C2D',
    fontWeight: '500',
  },
  returnWrap: {
    alignSelf: 'center',
    marginTop: 28,
  },
  returnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
    textDecorationLine: 'underline',
  },
});
