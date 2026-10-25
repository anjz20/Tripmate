import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { AppHeader } from '../components/AppHeader';
import { api } from '../services/api';
import { ChatMessage, RootScreenName } from '../types';

interface ChatbotScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

export const ChatbotScreen: React.FC<ChatbotScreenProps> = ({
  onNavigate,
  onOpenSwitcher,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      timestamp: '10:42 AM',
      text: 'Good morning, Ananya 🌿\n\nI see you have Saturday free in Cuttack with an easy budget of ₹1,000. Would you prefer a slow heritage walk around Barabati, or a food trail starting with warm, spiced Dahibara Aloodum?',
      suggestedChips: [
        'Show Dahibara spots under ₹100',
        'Barabati + Silver Filigree route',
        'Quiet sunset spots near Mahanadi',
        'Check auto fares',
      ],
    },
    {
      id: 'msg-2',
      sender: 'user',
      timestamp: '10:44 AM',
      text: 'I want a calm afternoon with Dahibara first, then an artisan workshop, and sunset chai by the river.',
    },
    {
      id: 'msg-3',
      sender: 'assistant',
      timestamp: '10:44 AM',
      text: 'Here is a curated 3-stop flow tailored under ₹650 including local auto hop fares:',
      stopsPreview: [
        {
          stepNumber: 1,
          tag: 'Culinary Starter',
          title: "Bapi's Dahibara",
          location: 'Bidanasi, Near Barabati Fort',
          time: '12:30 PM',
          cost: '₹40 plate',
          note: 'Must ask for extra spicy aloodum gravy & dahi pani',
          rating: 4.9,
          imageUrl:
            'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80',
        },
        {
          stepNumber: 2,
          tag: 'Heritage Craft',
          title: 'Tarakasi Silver Filigree',
          location: 'Choudhury Bazar Artisan Guild',
          time: '2:30 PM',
          cost: 'Free Entry',
          note: 'Live metal weaving demo',
          rating: 4.8,
          imageUrl:
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80',
        },
        {
          stepNumber: 3,
          tag: 'River Solitude',
          title: 'Mahanadi Ghat Sunset',
          location: 'Gadagadia Ghat & Clay Chai',
          time: '5:00 PM',
          cost: '₹30 matka chai',
          note: 'Golden hour breeze, peaceful steps',
          rating: 4.8,
          imageUrl:
            'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=400&q=80',
        },
      ],
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isAddedToPlan, setIsAddedToPlan] = useState(false);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputVal;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    try {
      const assistantReply = await api.sendChatMessage(textToSend);
      setMessages((prev) => [...prev, assistantReply]);
    } catch (e) {}
  };

  const handleAddPlan = () => {
    setIsAddedToPlan(true);
    Alert.alert(
      'Itinerary Updated! 📅',
      'These 3 curated stops have been added to your calendar and day plan.',
      [
        { text: 'Keep Chatting', style: 'cancel' },
        { text: 'View Day Plan', onPress: () => onNavigate('Itinerary') },
      ]
    );
  };

  const handleSwapSecondStop = () => {
    const swapMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: "Swapping Stop 2 to: 'Netaji Birthplace Museum & Garden' (Janakinath Bhawan, ₹20 entry). This fits your afternoon calm walk perfectly.",
    };
    setMessages((prev) => [...prev, swapMsg]);
  };

  const handleFareMath = () => {
    const fareMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: 'Budget Breakdown:\n• Dahibara ₹40\n• Silver guild entry ₹0\n• Clay pot chai ₹30\n• Shared/e-rickshaw transit (3 legs) ₹180\n\nTotal est: ₹250. You still have ₹750 remaining for an evening dinner!',
    };
    setMessages((prev) => [...prev, fareMsg]);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="TripMate AI"
        showBack
        onBack={() => onNavigate('Home')}
        onOpenSwitcher={onOpenSwitcher}
        rightAction={
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={() =>
              Alert.alert('Reset Chat', 'Clear chat and restart concierge?', [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Restart',
                  onPress: () =>
                    setMessages([
                      {
                        id: 'msg-start',
                        sender: 'assistant',
                        timestamp: 'Just now',
                        text: 'Hello! How can I help you explore Cuttack today?',
                        suggestedChips: [
                          'Best food under ₹100',
                          'Quiet river sunset',
                        ],
                      },
                    ]),
                },
              ])
            }
          >
            <Text style={styles.clearIcon}>🔄</Text>
          </TouchableOpacity>
        }
      />

      {/* Status Context Sub-Bar */}
      <View style={styles.statusSubBar}>
        <View style={styles.statusRow}>
          <Text style={styles.statusWalletIcon}>👛</Text>
          <Text style={styles.statusTitle}>Cuttack Day Plan</Text>
        </View>
        <View style={styles.allocatedPill}>
          <View style={styles.pulsingGreenDot} />
          <Text style={styles.allocatedText}>₹650 / ₹1,000 allocated</Text>
        </View>
      </View>

      {/* Chat Messages Stream */}
      <ScrollView
        contentContainerStyle={styles.chatScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.timestampDivider}>
          <Text style={styles.timestampText}>Today, 10:42 AM</Text>
        </View>

        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <View
              key={msg.id}
              style={[
                styles.messageRow,
                isUser ? styles.messageRowUser : styles.messageRowAssistant,
              ]}
            >
              {!isUser ? (
                <View style={styles.assistantAvatar}>
                  <Text style={styles.avatarSymbol}>🌿</Text>
                </View>
              ) : null}

              <View style={styles.bubbleCol}>
                <View
                  style={[
                    styles.bubble,
                    isUser ? styles.bubbleUser : styles.bubbleAssistant,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      isUser ? styles.messageTextUser : styles.messageTextAssistant,
                    ]}
                  >
                    {msg.text}
                  </Text>
                  <Text
                    style={[
                      styles.messageTime,
                      isUser ? styles.messageTimeUser : styles.messageTimeAssistant,
                    ]}
                  >
                    {msg.timestamp}
                  </Text>
                </View>

                {/* Suggested Chips if present */}
                {msg.suggestedChips ? (
                  <View style={styles.chipsWrap}>
                    {msg.suggestedChips.map((chip, cIdx) => (
                      <TouchableOpacity
                        key={cIdx}
                        style={styles.promptChip}
                        onPress={() => handleSend(chip)}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.chipSparkle}>✦</Text>
                        <Text style={styles.promptChipText}>{chip}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ) : null}

                {/* Stops Preview Stack if present */}
                {msg.stopsPreview ? (
                  <View style={styles.stopsPreviewContainer}>
                    {msg.stopsPreview.map((stop) => (
                      <View key={stop.stepNumber} style={styles.stopMiniCard}>
                        <Image
                          source={{ uri: stop.imageUrl }}
                          style={styles.stopMiniImg}
                        />
                        <View style={styles.stopMiniInfo}>
                          <View style={styles.stopTagRow}>
                            <Text style={styles.stopStepBadge}>
                              {stop.stepNumber}
                            </Text>
                            <Text style={styles.stopTag}>{stop.tag}</Text>
                            <Text style={styles.stopRating}>★ {stop.rating}</Text>
                          </View>
                          <Text style={styles.stopTitle}>{stop.title}</Text>
                          <Text style={styles.stopLoc}>{stop.location}</Text>
                          <View style={styles.stopCostRow}>
                            <Text style={styles.stopTimeTag}>{stop.time}</Text>
                            <Text style={styles.stopCost}>{stop.cost}</Text>
                          </View>
                          <Text style={styles.stopNote}>💡 {stop.note}</Text>
                        </View>
                      </View>
                    ))}

                    {/* Chat Stop Actions */}
                    <TouchableOpacity
                      style={[
                        styles.addPlanBtn,
                        isAddedToPlan && styles.addPlanBtnDone,
                      ]}
                      onPress={handleAddPlan}
                      activeOpacity={0.88}
                    >
                      <Text style={styles.addPlanText}>
                        {isAddedToPlan
                          ? '✓ Itinerary Saved to Calendar!'
                          : '📅 Add these to my Day Plan'}
                      </Text>
                    </TouchableOpacity>

                    <View style={styles.subActionsRow}>
                      <TouchableOpacity
                        style={styles.subActionBtn}
                        onPress={handleSwapSecondStop}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.subActionText}>⇄ Swap second stop</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.subActionBtn}
                        onPress={handleFareMath}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.subActionText}>🧾 Fare Math</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : null}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Floating Bottom Input Bar */}
      <View style={styles.inputDock}>
        <View style={styles.dockBar}>
          <TouchableOpacity
            style={styles.plusBtn}
            onPress={() => handleSend('Add photo or secret spot')}
          >
            <Text style={styles.plusIcon}>+</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.chatInput}
            placeholder="Ask anything about Cuttack, transport..."
            placeholderTextColor={colors.outline}
            value={inputVal}
            onChangeText={setInputVal}
            onSubmitEditing={() => handleSend()}
          />

          <TouchableOpacity
            style={styles.micBtn}
            onPress={() =>
              handleSend('Find quiet spots near the river with sunset view')
            }
          >
            <Text style={styles.micIcon}>🎙</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={() => handleSend()}
            activeOpacity={0.8}
          >
            <Text style={styles.sendIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  clearBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearIcon: {
    fontSize: 16,
  },
  statusSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.margin,
    paddingVertical: 10,
    backgroundColor: colors.surfaceContainerLow,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(35, 42, 37, 0.05)',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusWalletIcon: {
    fontSize: 16,
  },
  statusTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  allocatedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6,
  },
  pulsingGreenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  allocatedText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.onSecondaryContainer,
    fontWeight: '700',
  },
  chatScroll: {
    paddingHorizontal: spacing.margin,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 14,
  },
  timestampDivider: {
    alignItems: 'center',
    marginVertical: 4,
  },
  timestampText: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.secondary,
    backgroundColor: colors.surfaceContainer,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  messageRowAssistant: {
    justifyContent: 'flex-start',
  },
  messageRowUser: {
    justifyContent: 'flex-end',
  },
  assistantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  avatarSymbol: {
    fontSize: 16,
  },
  bubbleCol: {
    flex: 1,
    maxWidth: '88%',
    gap: 8,
  },
  bubble: {
    padding: 14,
    borderRadius: 20,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  bubbleAssistant: {
    backgroundColor: colors.surfaceContainerLow,
    borderTopLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: colors.primary,
    borderTopRightRadius: 4,
    alignSelf: 'flex-end',
  },
  messageText: {
    ...typography.bodyMd,
    lineHeight: 22,
  },
  messageTextAssistant: {
    color: colors.onSurface,
  },
  messageTextUser: {
    color: '#FFFFFF',
  },
  messageTime: {
    ...typography.labelSm,
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right',
  },
  messageTimeAssistant: {
    color: colors.secondary,
  },
  messageTimeUser: {
    color: colors.primaryFixedDim,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  promptChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    gap: 4,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  chipSparkle: {
    fontSize: 10,
    color: colors.tertiaryContainer,
  },
  promptChipText: {
    ...typography.labelMd,
    fontSize: 12,
    color: colors.primary,
  },
  stopsPreviewContainer: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 20,
    padding: spacing.md,
    gap: 12,
    shadowColor: '#232A25',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    marginTop: 4,
  },
  stopMiniCard: {
    flexDirection: 'row',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(35, 42, 37, 0.05)',
    paddingBottom: 10,
  },
  stopMiniImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  stopMiniInfo: {
    flex: 1,
    gap: 2,
  },
  stopTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stopStepBadge: {
    backgroundColor: colors.primary,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    width: 16,
    height: 16,
    borderRadius: 8,
    textAlign: 'center',
    lineHeight: 16,
  },
  stopTag: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.primary,
    fontWeight: '700',
    flex: 1,
  },
  stopRating: {
    ...typography.labelSm,
    fontSize: 10,
    color: colors.tertiaryContainer,
    fontWeight: 'bold',
  },
  stopTitle: {
    ...typography.titleMd,
    fontSize: 14,
    color: colors.onSurface,
  },
  stopLoc: {
    ...typography.bodySm,
    fontSize: 11,
    color: colors.secondary,
  },
  stopCostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  stopTimeTag: {
    ...typography.labelSm,
    fontSize: 10,
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    color: colors.onSurfaceVariant,
  },
  stopCost: {
    ...typography.labelSm,
    fontSize: 11,
    color: colors.primary,
    fontWeight: '700',
  },
  stopNote: {
    ...typography.bodySm,
    fontSize: 10,
    color: colors.secondary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  addPlanBtn: {
    backgroundColor: colors.primary,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  addPlanBtnDone: {
    backgroundColor: colors.primaryContainer,
  },
  addPlanText: {
    ...typography.labelLg,
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  subActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  subActionBtn: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    paddingVertical: 8,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subActionText: {
    ...typography.labelSm,
    color: colors.primary,
    fontWeight: '600',
    fontSize: 11,
  },
  inputDock: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.margin,
    paddingVertical: 14,
    backgroundColor: 'rgba(250, 248, 242, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(35, 42, 37, 0.06)',
  },
  dockBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 9999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: '#234E3D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 4,
  },
  plusBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIcon: {
    fontSize: 20,
    color: colors.secondary,
  },
  chatInput: {
    flex: 1,
    height: 42,
    paddingHorizontal: 8,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  micBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micIcon: {
    fontSize: 18,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
