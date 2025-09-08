import { StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from './theme';

export const globalStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  scrollView: {
    flex: 1,
  },
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  spaceBetween: {
    justifyContent: 'space-between',
  },
  
  // Typography
  title: {
    fontSize: typography.fontSizes.title,
    fontWeight: typography.fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  
  subtitle: {
    fontSize: typography.fontSizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  bodyText: {
    fontSize: typography.fontSizes.md,
    color: colors.textPrimary,
    lineHeight: typography.lineHeights.normal,
  },
  
  captionText: {
    fontSize: typography.fontSizes.sm,
    color: colors.textMuted,
  },
  
  // Cards
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  
  // Buttons
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  
  primaryButtonText: {
    color: colors.textLight,
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semiBold,
  },
  
  secondaryButton: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
  },
  
  secondaryButtonText: {
    color: colors.textLight,
    fontWeight: typography.fontWeights.semiBold,
    fontSize: typography.fontSizes.md,
  },
  
  disabledButton: {
    backgroundColor: colors.textMuted,
  },
  
  // Inputs
  input: {
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: typography.fontSizes.lg,
    backgroundColor: colors.cardBackground,
    minHeight: 80,
  },
  
  inputLabel: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.semiBold,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  
  // Status indicators
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxxl,
  },
  
  loadingText: {
    marginTop: spacing.lg,
    fontSize: typography.fontSizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  placeholderContainer: {
    padding: spacing.xxxl,
    alignItems: 'center',
  },
  
  placeholderText: {
    fontSize: typography.fontSizes.lg,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: typography.lineHeights.relaxed,
  },
});
