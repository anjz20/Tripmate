import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Switch,
  StatusBar,
  Alert,
} from 'react-native';
import {
  Settings,
  Bell,
  Moon,
  Globe,
  Download,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  MapPin,
} from 'lucide-react-native';
import { BottomNav } from '../components/BottomNav';
import { RootScreenName } from '../types';

interface ProfileScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity
            style={styles.settingsIconBtn}
            onPress={() => Alert.alert('Settings', 'Manage your preferences below.')}
            activeOpacity={0.8}
          >
            <Settings size={18} color="#16231D" />
          </TouchableOpacity>
        </View>

        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Elena Vance</Text>
            <Text style={styles.userEmail}>elena@tripmate.ai</Text>
            <View style={styles.locationRow}>
              <MapPin size={12} color="#8D5B3E" />
              <Text style={styles.locationText}>Kyoto, Japan</Text>
            </View>
          </View>
        </View>

        {/* Travel Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>Trips</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Field Notes</Text>
          </View>
        </View>

        {/* Settings Section */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <Bell size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Trip Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#D6D2C8', true: '#133C2D' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.rowDivider} />

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <Moon size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Dark Mode</Text>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
              trackColor={{ false: '#D6D2C8', true: '#133C2D' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.rowDivider} />

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => Alert.alert('Currency', 'Preferred currency: USD ($)')}
            activeOpacity={0.75}
          >
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <Globe size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Currency & Units</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>USD ($)</Text>
              <ChevronRight size={16} color="#8B8E89" />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => Alert.alert('Offline Maps', 'Kyoto map pack is up to date.')}
            activeOpacity={0.75}
          >
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <Download size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Offline Maps</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>Kyoto</Text>
              <ChevronRight size={16} color="#8B8E89" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Account & Support Section */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.settingsCard}>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => Alert.alert('Privacy', 'Your data is encrypted.')}
            activeOpacity={0.75}
          >
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <Shield size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Privacy & Security</Text>
            </View>
            <ChevronRight size={16} color="#8B8E89" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => Alert.alert('Support', 'Contact concierge@tripmate.ai')}
            activeOpacity={0.75}
          >
            <View style={styles.settingLeft}>
              <View style={styles.iconCircle}>
                <HelpCircle size={16} color="#133C2D" />
              </View>
              <Text style={styles.settingLabel}>Help & Support</Text>
            </View>
            <ChevronRight size={16} color="#8B8E89" />
          </TouchableOpacity>
        </View>

        {/* Log Out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => onNavigate('Login')}
          activeOpacity={0.85}
        >
          <LogOut size={16} color="#991B1B" />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNav currentScreen="Profile" onNavigate={onNavigate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  scrollContent: {
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 100,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  settingsIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECE8DF',
    marginBottom: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    color: '#6B726E',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8D5B3E',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFECE6',
    borderRadius: 16,
    paddingVertical: 14,
    marginBottom: 22,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B726E',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#D6D2C8',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ECE8DF',
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DCEFE0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  settingValue: {
    fontSize: 12,
    color: '#6B726E',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F0EDE6',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FEE2E2',
    borderRadius: 24,
    height: 46,
    marginTop: 4,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#991B1B',
  },
});
