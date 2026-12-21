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
  Sparkles,
  MoreVertical,
  Send,
} from 'lucide-react-native';
import { RootScreenName } from '../types';

interface ChatbotScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const ChatbotScreen: React.FC<ChatbotScreenProps> = ({ onNavigate }) => {
  const [messageText, setMessageText] = useState('');

  const handleSend = () => {
    if (!messageText.trim()) return;
    setMessageText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => onNavigate('Home')}
            activeOpacity={0.8}
          >
            <ArrowLeft size={18} color="#16231D" />
          </TouchableOpacity>

          <View style={styles.ariaAvatar}>
            <Sparkles size={18} color="#FFFFFF" />
          </View>

          <View>
            <Text style={styles.ariaName}>Aria Concierge</Text>
            <Text style={styles.ariaStatus}>Online · Kyoto specialist</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.moreBtn} activeOpacity={0.7}>
          <MoreVertical size={18} color="#525E58" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Aria Welcome Bubble */}
        <View style={styles.botBubble}>
          <Text style={styles.botText}>
            Good morning, Elena. I can refine your Kyoto autumn route, suggest
            quiet tea rooms, or adjust your walking pace.
          </Text>
          <Text style={styles.timeText}>09:12 AM</Text>
        </View>

        {/* Quick Reply Pills */}
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickPill}
            onPress={() => setMessageText('Quiet morning spots')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickText}>Quiet morning spots</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickPill}
            onPress={() => setMessageText('Rainy day backup')}
            activeOpacity={0.8}
          >
            <Text style={styles.quickText}>Rainy day backup</Text>
          </TouchableOpacity>
        </View>

        {/* User Message Bubble */}
        <View style={styles.userBubble}>
          <Text style={styles.userText}>
            Suggest a calm tea house near Higashiyama for 09:30 AM.
          </Text>
        </View>

        {/* Place Recommendation Card */}
        <View style={styles.placeCard}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80',
            }}
            style={styles.placeImage}
          />
          <View style={styles.placeBody}>
            <View style={styles.placeHeader}>
              <Text style={styles.placeTitle}>Camellia Tea House</Text>
              <Text style={styles.placeRating}>4.9 ★</Text>
            </View>

            <Text style={styles.placeDesc}>
              12-minute walk from Kiyomizu-dera. Opens at 09:00 with seasonal
              wagashi and garden seating.
            </Text>

            <View style={styles.placeActions}>
              <TouchableOpacity
                style={styles.addTripBtn}
                onPress={() =>
                  Alert.alert('Added', 'Camellia Tea House added to your trip.')
                }
                activeOpacity={0.9}
              >
                <Text style={styles.addTripText}>Add to Trip</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.viewDetailsBtn}
                onPress={() =>
                  onNavigate('PlaceDetails', { placeId: 'camellia' })
                }
                activeOpacity={0.85}
              >
                <Text style={styles.viewDetailsText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Typing Indicator Pill */}
        <View style={styles.typingPill}>
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotDark]} />
            <View style={[styles.dot, styles.dotMid]} />
            <View style={[styles.dot, styles.dotLight]} />
          </View>
          <Text style={styles.typingText}>Aria is checking hours...</Text>
        </View>
      </ScrollView>

      {/* Bottom Input Bar */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.textInput}
          placeholder="Ask Aria anything about your trip..."
          placeholderTextColor="#8B8E89"
          value={messageText}
          onChangeText={setMessageText}
        />
        <TouchableOpacity
          style={styles.sendBtn}
          onPress={handleSend}
          activeOpacity={0.9}
        >
          <Send size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
    paddingBottom: 14,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#ECE8DF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ariaAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ariaName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  ariaStatus: {
    fontSize: 11,
    color: '#6B726E',
  },
  moreBtn: {
    padding: 6,
  },
  chatContent: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 100,
    gap: 12,
  },
  botBubble: {
    alignSelf: 'flex-start',
    maxWidth: '88%',
    backgroundColor: '#EFECE6',
    borderRadius: 18,
    borderTopLeftRadius: 6,
    padding: 14,
  },
  botText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#16231D',
    marginBottom: 6,
  },
  timeText: {
    fontSize: 10,
    color: '#6B726E',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4E0D8',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  quickText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16231D',
  },
  userBubble: {
    alignSelf: 'flex-end',
    maxWidth: '82%',
    backgroundColor: '#133C2D',
    borderRadius: 18,
    borderTopRightRadius: 6,
    padding: 14,
  },
  userText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#FFFFFF',
  },
  placeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  placeImage: {
    width: '100%',
    height: 150,
  },
  placeBody: {
    padding: 14,
  },
  placeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  placeTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  placeRating: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B87A56',
  },
  placeDesc: {
    fontSize: 12,
    lineHeight: 17,
    color: '#525E58',
    marginBottom: 14,
  },
  placeActions: {
    flexDirection: 'row',
    gap: 10,
  },
  addTripBtn: {
    flex: 1.4,
    backgroundColor: '#133C2D',
    borderRadius: 22,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTripText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  viewDetailsBtn: {
    flex: 1,
    backgroundColor: '#EFECE6',
    borderRadius: 22,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewDetailsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  typingPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EFECE6',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotDark: {
    backgroundColor: '#133C2D',
  },
  dotMid: {
    backgroundColor: '#7C9A8E',
  },
  dotLight: {
    backgroundColor: '#B8C9C2',
  },
  typingText: {
    fontSize: 11,
    color: '#525E58',
  },
  inputBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#F7F5F0',
    borderTopWidth: 1,
    borderTopColor: '#ECE8DF',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E4E0D8',
    paddingHorizontal: 16,
    height: 44,
    fontSize: 13,
    color: '#16231D',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
