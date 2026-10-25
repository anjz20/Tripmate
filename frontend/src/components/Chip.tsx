import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors, typography } from '../theme';

interface ChipProps {
  label: string;
  icon?: string;
  isSelected?: boolean;
  onPress?: () => void;
  variant?: 'default' | 'sage' | 'terracotta';
}

export const Chip: React.FC<ChipProps> = ({
  label,
  icon,
  isSelected = false,
  onPress,
  variant = 'default',
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        isSelected ? styles.chipSelected : styles.chipResting,
        variant === 'terracotta' && isSelected && styles.chipTerracotta,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text
        style={[
          styles.label,
          isSelected ? styles.labelSelected : styles.labelResting,
          variant === 'terracotta' && isSelected && styles.labelTerracotta,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 9999,
    marginRight: 8,
    borderWidth: 1,
  },
  chipResting: {
    backgroundColor: colors.surfaceContainerLowest,
    borderColor: 'rgba(35, 42, 37, 0.08)',
  },
  chipSelected: {
    backgroundColor: colors.secondaryContainer,
    borderColor: colors.primary,
  },
  chipTerracotta: {
    backgroundColor: colors.tertiaryFixed,
    borderColor: colors.tertiaryContainer,
  },
  icon: {
    fontSize: 14,
    marginRight: 6,
  },
  label: {
    ...typography.labelMd,
  },
  labelResting: {
    color: colors.onSurface,
  },
  labelSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  labelTerracotta: {
    color: colors.tertiary,
    fontWeight: '700',
  },
});
