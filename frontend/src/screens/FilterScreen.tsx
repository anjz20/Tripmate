import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { ArrowLeft, RotateCcw } from 'lucide-react-native';
import { RootScreenName } from '../types';

interface FilterScreenProps {
  onNavigate: (screen: RootScreenName, params?: any) => void;
  onBack?: () => void;
}

const CATEGORIES = ['Heritage', 'Nature', 'Food', 'Adventure', 'Tea Houses'];
const DISTANCES = ['Within 2 km', 'Within 5 km', 'Within 8 km', 'Any distance'];
const BUDGETS = ['Free entry', 'Under ¥1,000', 'Under ¥2,500', 'Any budget'];

export const FilterScreen: React.FC<FilterScreenProps> = ({
  onNavigate,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('Heritage');
  const [selectedDistance, setSelectedDistance] = useState('Within 8 km');
  const [selectedBudget, setSelectedBudget] = useState('Any budget');

  const handleReset = () => {
    setSelectedCategory('Heritage');
    setSelectedDistance('Within 8 km');
    setSelectedBudget('Any budget');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => (onBack ? onBack() : onNavigate('Home'))}
          activeOpacity={0.8}
        >
          <ArrowLeft size={18} color="#16231D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filters</Text>
        <TouchableOpacity
          style={styles.resetBtn}
          onPress={handleReset}
          activeOpacity={0.7}
        >
          <RotateCcw size={15} color="#6B726E" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Category */}
        <Text style={styles.sectionTitle}>Category</Text>
        <View style={styles.chipsWrap}>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Distance */}
        <Text style={styles.sectionTitle}>Distance</Text>
        <View style={styles.chipsWrap}>
          {DISTANCES.map((dist) => {
            const isActive = selectedDistance === dist;
            return (
              <TouchableOpacity
                key={dist}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedDistance(dist)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {dist}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Budget */}
        <Text style={styles.sectionTitle}>Entry & Budget</Text>
        <View style={styles.chipsWrap}>
          {BUDGETS.map((budget) => {
            const isActive = selectedBudget === budget;
            return (
              <TouchableOpacity
                key={budget}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedBudget(budget)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {budget}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Apply Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={() => onNavigate('Home')}
          activeOpacity={0.9}
        >
          <Text style={styles.applyBtnText}>Apply Filters</Text>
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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
  },
  resetBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EFECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16231D',
    fontFamily: 'serif',
    marginBottom: 12,
    marginTop: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E4DC',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chipActive: {
    backgroundColor: '#133C2D',
    borderColor: '#133C2D',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16231D',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#F7F5F0',
    borderTopWidth: 1,
    borderTopColor: '#ECE8DF',
  },
  applyBtn: {
    backgroundColor: '#133C2D',
    borderRadius: 26,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
