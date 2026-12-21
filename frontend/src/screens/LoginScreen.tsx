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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  ArrowLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Globe,
  Smartphone,
} from 'lucide-react-native';
import { RootScreenName } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('elena@tripmate.ai');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim()) {
      Alert.alert('Email required', 'Please enter your email address.');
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
          onPress={() => onNavigate('Splash')}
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
        {/* Editorial Hero Image */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=900&q=80',
          }}
          style={styles.heroImage}
        />

        {/* Headline */}
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>
          Sign in to open your saved itineraries and field notes.
        </Text>

        {/* Email Field */}
        <Text style={styles.fieldLabel}>Email address</Text>
        <View style={styles.inputBox}>
          <Mail size={16} color="#6B726E" />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="elena@tripmate.ai"
            placeholderTextColor="#8B8E89"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Field */}
        <Text style={styles.fieldLabel}>Password</Text>
        <View style={styles.inputBox}>
          <Lock size={16} color="#6B726E" />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#8B8E89"
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
          >
            {showPassword ? (
              <EyeOff size={18} color="#6B726E" />
            ) : (
              <Eye size={18} color="#6B726E" />
            )}
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity
          style={styles.forgotWrap}
          onPress={() => onNavigate('ForgotPassword')}
          activeOpacity={0.7}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Primary Log in Button */}
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={handleLogin}
          activeOpacity={0.9}
        >
          <Text style={styles.loginBtnText}>Log in</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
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
          <Text style={styles.footerPrompt}>New to TripMate AI? </Text>
          <TouchableOpacity
            onPress={() => onNavigate('SignUp')}
            activeOpacity={0.7}
          >
            <Text style={styles.footerLink}>Create an account</Text>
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
  heroImage: {
    width: '100%',
    height: 168,
    borderRadius: 18,
    marginBottom: 22,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8E4DC',
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: '#16231D',
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginBottom: 18,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  loginBtn: {
    backgroundColor: '#133C2D',
    borderRadius: 26,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  loginBtnText: {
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
    marginBottom: 32,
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
