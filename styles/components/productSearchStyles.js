import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';

export const productSearchStyles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  
  label: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semiBold,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  
  input: {
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: typography.fontSizes.lg,
    backgroundColor: colors.cardBackground,
    marginBottom: spacing.lg,
    minHeight: 80,
  },
  
  searchButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  
  disabledButton: {
    backgroundColor: colors.textMuted,
  },
  
  searchButtonText: {
    color: colors.textLight,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semiBold,
  },
});
