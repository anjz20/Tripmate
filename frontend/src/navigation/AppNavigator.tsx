import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { RootScreenName } from '../types';
import {
  SplashScreen,
  LoginScreen,
  SignUpScreen,
  ForgotPasswordScreen,
  HomeScreen,
  PlaceDetailsScreen,
  AITripPlannerScreen,
  ItineraryScreen,
  ChatbotScreen,
  CommunityScreen,
  ProfileScreen,
} from '../screens';
import { ScreenSwitcherModal } from '../components/ScreenSwitcherModal';
import { colors } from '../theme';

export const AppNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<RootScreenName>('Splash');
  const [screenParams, setScreenParams] = useState<any>({});
  const [history, setHistory] = useState<RootScreenName[]>([]);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  const navigate = (screen: RootScreenName, params?: any) => {
    setHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
    if (params) setScreenParams(params);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prevScreen = history[history.length - 1];
      setHistory((prev) => prev.slice(0, prev.length - 1));
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen('Home');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Splash':
        return (
          <SplashScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Login':
        return (
          <LoginScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'SignUp':
        return (
          <SignUpScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'ForgotPassword':
        return (
          <ForgotPasswordScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Home':
        return (
          <HomeScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'PlaceDetails':
        return (
          <PlaceDetailsScreen
            onNavigate={navigate}
            onBack={goBack}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
            placeId={screenParams?.placeId || 'barabati-fort'}
          />
        );
      case 'AITripPlanner':
        return (
          <AITripPlannerScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Itinerary':
        return (
          <ItineraryScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Chatbot':
        return (
          <ChatbotScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Community':
        return (
          <CommunityScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      case 'Profile':
        return (
          <ProfileScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
      default:
        return (
          <HomeScreen
            onNavigate={navigate}
            onOpenSwitcher={() => setIsSwitcherOpen(true)}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}

      <ScreenSwitcherModal
        visible={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
        onSelectScreen={(screen) => navigate(screen)}
        currentScreen={currentScreen}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
