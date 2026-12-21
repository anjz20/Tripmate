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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ArrowLeft, Check, Globe, Smartphone } from 'lucide-react-native';
import { RootScreenName } from '../types';

interface SignUpScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('Elena Vance');
  const [email, setEmail] = useState('elena@tripmate.ai');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(true);

  const handleCreateAccount = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert('Missing info', 'Please enter your name and email address.');
      return;
    }
    if (!agreed) {
      Alert.alert(
        'Terms required',
        'Please agree to the Terms of Service and Privacy Policy.'
      );
      return;
    }
    onNavigate('Home');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Start your travel journal</Text>
        <Text style={styles.subtitle}>
          Create an account to save places and build custom itineraries.
        </Text>

        {/* Full Name */}
        <Text style={styles.fieldLabel}>Full name</Text>
        <TextInput
          style={styles.inputBox}
          value={fullName}
          onChangeText={setFullName}
          placeholder="Elena Vance"
          placeholderTextColor="#8B8E89"
        />

        {/* Email */}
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

        {/* Password */}
        <Text style={styles.fieldLabel}>Password</Text>
        <TextInput
          style={styles.inputBox}
          value={password}
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          placeholderTextColor="#8B8E89"
          secureTextEntry
        />

        {/* Password Strength Indicator */}
        <View style={styles.strengthRow}>
          <View style={styles.strengthBars}>
            <View style={[styles.strengthBar, styles.strengthBarActive]} />
            <View style={[styles.strengthBar, styles.strengthBarActive]} />
            <View style={styles.strengthBar} />
          </View>
          <Text style={styles.strengthLabel}>Good strength</Text>
        </View>

        {/* Confirm Password */}
        <Text style={styles.fieldLabel}>Confirm password</Text>
        <TextInput
          style={styles.inputBox}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter password"
          placeholderTextColor="#8B8E89"
          secureTextEntry
        />

        {/* Terms Checkbox */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAgreed((prev) => !prev)}
          activeOpacity={0.8}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>.
          </Text>
        </TouchableOpacity>

        {/* Primary CTA */}
        <TouchableOpacity
          style={styles.createBtn}
          onPress={handleCreateAccount}
          activeOpacity={0.9}
        >
          <Text style={styles.createBtnText}>Create account</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or register with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => onNavigate('Home')}
            activeOpacity={0.85}
          >
            <Globe size={16} color="#16231D" />
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => onNavigate('Home')}
            activeOpacity={0.85}
          >
            <Smartphone size={16} color="#16231D" />
            <Text style={styles.socialText}>Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footerRow}>
          <Text style={styles.footerPrompt}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => onNavigate('Login')}
            activeOpacity={0.7}
          >
            <Text style={styles.footerLink}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    marginBottom: 14,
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
    paddingHorizontal: 18,
    paddingBottom: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B726E',
    marginBottom: 20,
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
    marginBottom: 14,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -4,
    marginBottom: 14,
  },
  strengthBars: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
    marginRight: 16,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E4E0D8',
  },
  strengthBarActive: {
    backgroundColor: '#133C2D',
  },
  strengthLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#133C2D',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 2,
    marginBottom: 20,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#133C2D',
  },
  termsText: {
    fontSize: 11,
    color: '#525E58',
    flex: 1,
  },
  termsLink: {
    textDecorationLine: 'underline',
    color: '#16231D',
    fontWeight: '500',
  },
  createBtn: {
    backgroundColor: '#133C2D',
    borderRadius: 26,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  createBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E4E0D8',
  },
  dividerText: {
    fontSize: 11,
    color: '#6B726E',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    height: 46,
  },
  socialText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerPrompt: {
    fontSize: 12,
    color: '#6B726E',
  },
  footerLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#133C2D',
    textDecorationLine: 'underline',
  },
});
