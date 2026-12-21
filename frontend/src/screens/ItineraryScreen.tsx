import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { ArrowLeft, Pencil, FileText, Footprints } from 'lucide-react-native';
import { BottomNav } from '../components/BottomNav';
import { RootScreenName } from '../types';

interface ItineraryScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onOpenSwitcher?: () => void;
}

const DAYS = [
  { id: 'day1', label: 'Day 1 · Higashiyama' },
  { id: 'day2', label: 'Day 2 · Arashiyama' },
  { id: 'day3', label: 'Day 3 · Uji' },
];

const STOPS = [
  {
    id: 'kiyomizu',
    time: '07:00 AM · 1h 30m',
    cost: '¥400',
    title: 'Kiyomizu-dera Temple',
    description: 'Morning cedar terrace walk before peak crowds.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=300&q=80',
    dotColor: '#133C2D',
    hasDetails: true,
    walkNext: '1.4 km · 18 min walk down Ninenzaka',
  },
  {
    id: 'camellia',
    time: '09:15 AM · 1h 00m',
    cost: '¥1,800',
    title: 'Camellia Tea House',
    description: 'Ceremonial Uji matcha overlooking a moss garden.',
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=300&q=80',
    dotColor: '#B87A56',
    hasDetails: false,
  },
  {
    id: 'pontocho',
    time: '06:30 PM · Dinner',
    cost: '¥2,400',
    title: 'Pontocho Ramen Bistro',
    description: 'Recommended · Handmade yuzu-shio broth.',
    image:
      'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=300&q=80',
    dotColor: '#133C2D',
    hasDetails: false,
  },
];

export const ItineraryScreen: React.FC<ItineraryScreenProps> = ({
  onNavigate,
}) => {
  const [selectedDay, setSelectedDay] = useState('day1');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Action Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => onNavigate('Home')}
            activeOpacity={0.8}
          >
            <ArrowLeft size={18} color="#16231D" />
          </TouchableOpacity>

          <View style={styles.topActions}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => Alert.alert('Edit', 'Edit mode enabled.')}
              activeOpacity={0.8}
            >
              <Pencil size={13} color="#16231D" />
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.exportBtn}
              onPress={() => Alert.alert('Export PDF', 'Generating itinerary PDF...')}
              activeOpacity={0.9}
            >
              <FileText size={13} color="#FFFFFF" />
              <Text style={styles.exportBtnText}>Export PDF</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Trip Title */}
        <Text style={styles.dateEyebrow}>NOV 12 – NOV 16 · 5 DAYS</Text>
        <Text style={styles.tripTitle}>Kyoto Autumn Escape</Text>

        {/* Budget Summary Card */}
        <View style={styles.budgetCard}>
          <View style={styles.budgetTopRow}>
            <Text style={styles.budgetLabel}>Total estimated budget</Text>
            <Text style={styles.budgetTotal}>$1,240</Text>
          </View>

          <View style={styles.budgetBreakdown}>
            <View style={styles.budgetCol}>
              <Text style={styles.breakdownLabel}>Stays</Text>
              <Text style={styles.breakdownValue}>$620</Text>
            </View>
            <View style={styles.budgetCol}>
              <Text style={styles.breakdownLabel}>Dining</Text>
              <Text style={styles.breakdownValue}>$380</Text>
            </View>
            <View style={styles.budgetCol}>
              <Text style={styles.breakdownLabel}>Tickets</Text>
              <Text style={styles.breakdownValue}>$240</Text>
            </View>
          </View>
        </View>

        {/* Day Selector Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysRow}
        >
          {DAYS.map((day) => {
            const isActive = selectedDay === day.id;
            return (
              <TouchableOpacity
                key={day.id}
                style={[styles.dayPill, isActive && styles.dayPillActive]}
                onPress={() => setSelectedDay(day.id)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.dayPillText,
                    isActive && styles.dayPillTextActive,
                  ]}
                >
                  {day.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Timeline Stops */}
        <View style={styles.timeline}>
          {STOPS.map((stop) => (
            <View key={stop.id}>
              <View style={styles.timelineItem}>
                <View style={styles.timelineRail}>
                  <View
                    style={[
                      styles.timelineDot,
                      { backgroundColor: stop.dotColor },
                    ]}
                  />
                  <View style={styles.timelineLine} />
                </View>

                <View style={styles.stopCard}>
                  <View style={styles.stopHeader}>
                    <Text style={styles.stopTime}>{stop.time}</Text>
                    <Text style={styles.stopCost}>{stop.cost}</Text>
                  </View>

                  <View style={styles.stopBody}>
                    <Image
                      source={{ uri: stop.image }}
                      style={styles.stopImage}
                    />
                    <View style={styles.stopInfo}>
                      <Text style={styles.stopTitle}>{stop.title}</Text>
                      <Text style={styles.stopDesc}>{stop.description}</Text>
                    </View>
                  </View>

                  <View style={styles.stopActions}>
                    <TouchableOpacity
                      style={styles.swapBtn}
                      onPress={() =>
                        Alert.alert('Swap Stop', `Finding alternatives for ${stop.title}...`)
                      }
                      activeOpacity={0.8}
                    >
                      <Text style={styles.swapBtnText}>Swap Stop</Text>
                    </TouchableOpacity>

                    {stop.hasDetails && (
                      <TouchableOpacity
                        onPress={() =>
                          onNavigate('PlaceDetails', { placeId: stop.id })
                        }
                        activeOpacity={0.7}
                      >
                        <Text style={styles.detailsLink}>Details</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>

              {stop.walkNext && (
                <View style={styles.walkRow}>
                  <Footprints size={13} color="#6B726E" />
                  <Text style={styles.walkText}>{stop.walkNext}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Add Stop Button */}
        <TouchableOpacity
          style={styles.addStopBtn}
          onPress={() => Alert.alert('Add Stop', 'Choose a place to add to Day 1.')}
          activeOpacity={0.85}
        >
          <Text style={styles.addStopText}>+ Add Stop to Day 1</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNav currentScreen="AITripPlanner" onNavigate={onNavigate} />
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFECE6',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  editBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#133C2D',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  exportBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dateEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8D5B3E',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  tripTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 16,
  },
  budgetCard: {
    backgroundColor: '#EFECE6',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  budgetTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  budgetLabel: {
    fontSize: 12,
    color: '#525E58',
    fontWeight: '500',
  },
  budgetTotal: {
    fontSize: 22,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  budgetBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  budgetCol: {
    flex: 1,
  },
  breakdownLabel: {
    fontSize: 11,
    color: '#6B726E',
    marginBottom: 2,
  },
  breakdownValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16231D',
  },
  daysRow: {
    gap: 8,
    paddingBottom: 18,
  },
  dayPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E4DC',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  dayPillActive: {
    backgroundColor: '#133C2D',
    borderColor: '#133C2D',
  },
  dayPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  dayPillTextActive: {
    color: '#FFFFFF',
  },
  timeline: {
    gap: 12,
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 10,
  },
  timelineRail: {
    alignItems: 'center',
    width: 14,
    paddingTop: 14,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: 4,
  },
  timelineLine: {
    flex: 1,
    width: 1.5,
    backgroundColor: '#E4E0D8',
  },
  stopCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECE8DF',
  },
  stopHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  stopTime: {
    fontSize: 11,
    color: '#6B726E',
    fontWeight: '500',
  },
  stopCost: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16231D',
  },
  stopBody: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  stopImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  stopInfo: {
    flex: 1,
  },
  stopTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 3,
  },
  stopDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: '#525E58',
  },
  stopActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  swapBtn: {
    backgroundColor: '#EFECE6',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  swapBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16231D',
  },
  detailsLink: {
    fontSize: 11,
    fontWeight: '600',
    color: '#16231D',
    textDecorationLine: 'underline',
  },
  walkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 24,
    paddingVertical: 8,
  },
  walkText: {
    fontSize: 11,
    color: '#6B726E',
  },
  addStopBtn: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C5C0B6',
    borderRadius: 24,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addStopText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16231D',
  },
});
