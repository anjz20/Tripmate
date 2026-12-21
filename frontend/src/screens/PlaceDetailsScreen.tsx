import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Share,
  StatusBar,
} from 'react-native';
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  MapPin,
  Clock,
  Ticket,
  Sunrise,
  Play,
  Pause,
  Headphones,
  ScrollText,
  Bookmark,
  Compass,
} from 'lucide-react-native';
import { RootScreenName } from '../types';

interface PlaceDetailsScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onBack?: () => void;
  onOpenSwitcher?: () => void;
  placeId?: string;
}

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=400&q=80',
];

export const PlaceDetailsScreen: React.FC<PlaceDetailsScreenProps> = ({
  onNavigate,
  onBack,
}) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Check out Kiyomizu-dera Temple in Kyoto on TripMate AI!',
      });
    } catch {
      // ignore share cancel
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image with Floating Action Buttons */}
        <View style={styles.heroWrap}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
            }}
            style={styles.heroImage}
          />
          <View style={styles.heroTopActions}>
            <TouchableOpacity
              style={styles.circleActionBtn}
              onPress={() => (onBack ? onBack() : onNavigate('Home'))}
              activeOpacity={0.8}
            >
              <ArrowLeft size={18} color="#16231D" />
            </TouchableOpacity>

            <View style={styles.heroRightActions}>
              <TouchableOpacity
                style={styles.circleActionBtn}
                onPress={() => setIsFavorited((prev) => !prev)}
                activeOpacity={0.8}
              >
                <Heart
                  size={18}
                  color={isFavorited ? '#B87A56' : '#16231D'}
                  fill={isFavorited ? '#B87A56' : 'transparent'}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.circleActionBtn}
                onPress={handleShare}
                activeOpacity={0.8}
              >
                <Share2 size={17} color="#16231D" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Badge & Rating Row */}
          <View style={styles.badgeRow}>
            <View style={styles.unescoPill}>
              <Text style={styles.unescoText}>UNESCO Heritage</Text>
            </View>
            <View style={styles.ratingRow}>
              <Star size={13} color="#D97706" fill="#D97706" />
              <Text style={styles.ratingScore}>4.9</Text>
              <Text style={styles.ratingCount}>(2,430 reviews)</Text>
            </View>
          </View>

          {/* Title & Address */}
          <Text style={styles.title}>Kiyomizu-dera Temple</Text>
          <View style={styles.addressRow}>
            <MapPin size={13} color="#8D5B3E" />
            <Text style={styles.addressText}>
              1-294 Kiyomizu, Higashiyama Ward, Kyoto
            </Text>
          </View>

          {/* 3-Column Info Cards */}
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Clock size={15} color="#133C2D" style={styles.infoIcon} />
              <Text style={styles.infoLabel}>Hours</Text>
              <Text style={styles.infoValue}>06:00–18:00</Text>
            </View>
            <View style={styles.infoCard}>
              <Ticket size={15} color="#133C2D" style={styles.infoIcon} />
              <Text style={styles.infoLabel}>Entry fee</Text>
              <Text style={styles.infoValue}>¥400</Text>
            </View>
            <View style={styles.infoCard}>
              <Sunrise size={15} color="#133C2D" style={styles.infoIcon} />
              <Text style={styles.infoLabel}>Best time</Text>
              <Text style={styles.infoValue}>06:30 AM</Text>
            </View>
          </View>

          {/* Audio Field Guide */}
          <TouchableOpacity
            style={styles.audioCard}
            onPress={() => setIsPlayingAudio((prev) => !prev)}
            activeOpacity={0.85}
          >
            <View style={styles.audioLeft}>
              <View style={styles.playCircle}>
                {isPlayingAudio ? (
                  <Pause size={14} color="#FFFFFF" fill="#FFFFFF" />
                ) : (
                  <Play size={14} color="#FFFFFF" fill="#FFFFFF" />
                )}
              </View>
              <View>
                <Text style={styles.audioTitle}>Audio Field Guide</Text>
                <Text style={styles.audioSub}>
                  3 min · Architecture & timber joinery
                </Text>
              </View>
            </View>
            <Headphones size={18} color="#133C2D" />
          </TouchableOpacity>

          {/* About the destination */}
          <Text style={styles.sectionTitle}>About the destination</Text>
          <Text style={styles.aboutText}>
            Perched on the wooded slopes of Mount Otowa, Kiyomizu-dera is
            celebrated for its sweeping wooden stage built in 1633 without a
            single iron nail.
          </Text>

          {/* History & facts */}
          <View style={styles.historyCard}>
            <View style={styles.historyHeaderRow}>
              <ScrollText size={16} color="#8D5B3E" />
              <Text style={styles.historyTitle}>History & facts</Text>
            </View>
            <Text style={styles.historyBullet}>
              • Founded in 778 AD beside the Otowa Waterfall.
            </Text>
            <Text style={styles.historyBullet}>
              • Interlocking zelkova pillars absorb seismic motion naturally.
            </Text>
          </View>

          {/* Photo gallery */}
          <Text style={styles.sectionTitle}>Photo gallery</Text>
          <View style={styles.galleryRow}>
            {GALLERY_IMAGES.map((uri, idx) => (
              <Image
                key={idx}
                source={{ uri }}
                style={styles.galleryImage}
              />
            ))}
          </View>

          {/* Traveller notes */}
          <View style={styles.notesHeader}>
            <Text style={styles.sectionTitle}>Traveller notes</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.readAllText}>Read all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.noteCard}>
            <View style={styles.noteTopRow}>
              <View style={styles.noteAuthorRow}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                  }}
                  style={styles.noteAvatar}
                />
                <View>
                  <Text style={styles.noteAuthor}>Elena Vance</Text>
                  <Text style={styles.noteDate}>Visited Oct 2026</Text>
                </View>
              </View>
              <Text style={styles.noteScore}>5.0</Text>
            </View>
            <Text style={styles.noteQuote}>
              Arrive right at 06:15 when mist still sits in the valley. The walk
              down Ninenzaka for morning coffee is unforgettable.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom CTA Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            Alert.alert('Added', 'Kiyomizu-dera Temple added to your itinerary.');
            onNavigate('Itinerary');
          }}
          activeOpacity={0.9}
        >
          <Bookmark size={15} color="#FFFFFF" />
          <Text style={styles.addBtnText}>Add to Itinerary</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navBtn}
          onPress={() => Alert.alert('Navigation', 'Opening route to Kiyomizu-dera Temple...')}
          activeOpacity={0.85}
        >
          <Compass size={15} color="#16231D" />
          <Text style={styles.navBtnText}>Navigate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  heroWrap: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 260,
  },
  heroTopActions: {
    position: 'absolute',
    top: 46,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroRightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  circleActionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(247, 245, 240, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActionIcon: {
    fontSize: 16,
    color: '#16231D',
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  unescoPill: {
    backgroundColor: '#DCEFE0',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  unescoText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#133C2D',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingStar: {
    fontSize: 13,
    color: '#D97706',
  },
  ratingScore: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16231D',
  },
  ratingCount: {
    fontSize: 11,
    color: '#6B726E',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 6,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 16,
  },
  addressPin: {
    fontSize: 12,
  },
  addressText: {
    fontSize: 12,
    color: '#6B726E',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#EFECE6',
    borderRadius: 14,
    padding: 12,
  },
  infoIcon: {
    fontSize: 14,
    marginBottom: 6,
  },
  infoLabel: {
    fontSize: 11,
    color: '#6B726E',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16231D',
  },
  audioCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DCEFE0',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  audioLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#133C2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  audioTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16231D',
  },
  audioSub: {
    fontSize: 11,
    color: '#3B5246',
    marginTop: 2,
  },
  headphoneIcon: {
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#3B4540',
    marginBottom: 18,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECE8DF',
    marginBottom: 20,
  },
  historyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  historyBullet: {
    fontSize: 12,
    lineHeight: 19,
    color: '#3B4540',
    marginBottom: 4,
  },
  galleryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  galleryImage: {
    flex: 1,
    height: 92,
    borderRadius: 14,
  },
  notesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  readAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  noteTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  noteAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  noteAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  noteAuthor: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16231D',
  },
  noteDate: {
    fontSize: 11,
    color: '#6B726E',
  },
  noteScore: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16231D',
  },
  noteQuote: {
    fontSize: 12,
    lineHeight: 18,
    color: '#3B4540',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#F7F5F0',
    borderTopWidth: 1,
    borderTopColor: '#E8E4DC',
  },
  addBtn: {
    flex: 1.5,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#133C2D',
    borderRadius: 24,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    height: 46,
    borderWidth: 1,
    borderColor: '#D6D2C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
});
