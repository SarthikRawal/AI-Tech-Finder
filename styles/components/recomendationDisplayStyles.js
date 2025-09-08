import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius, shadows } from '../theme';

export const recommendationStyles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  
  analysisCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.healthtech,
  },
  
  analysisTitle: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
    color: colors.success,
    marginBottom: spacing.sm,
  },
  
  analysisText: {
    fontSize: typography.fontSizes.md,
    color: colors.textPrimary,
    lineHeight: typography.lineHeights.normal,
  },
  
  resultsHeader: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  
  productCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  
  productTitleContainer: {
    flex: 1,
    marginRight: spacing.lg,
  },
  
  productName: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  
  brandName: {
    fontSize: typography.fontSizes.md,
    color: colors.textSecondary,
    fontWeight: typography.fontWeights.medium,
  },
  
  priceContainer: {
    alignItems: 'flex-end',
  },
  
  price: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    color: colors.danger,
  },
  
  scoreContainer: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginTop: spacing.xs,
  },
  
  score: {
    color: colors.textLight,
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.bold,
  },
  
  category: {
    fontSize: typography.fontSizes.sm,
    color: colors.accent,
    backgroundColor: colors.entertainment,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
  },
  
  description: {
    fontSize: typography.fontSizes.md,
    color: colors.textPrimary,
    lineHeight: typography.lineHeights.normal,
    marginBottom: spacing.lg,
  },
  
  matchSection: {
    backgroundColor: colors.homeImprovement,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  
  sectionTitle: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  
  matchReason: {
    fontSize: typography.fontSizes.md,
    color: '#856404',
    lineHeight: typography.lineHeights.normal,
  },
  
  featuresSection: {
    marginBottom: spacing.lg,
  },
  
  feature: {
    fontSize: typography.fontSizes.md,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  
  detailsButton: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
  },
  
  detailsButtonText: {
    color: colors.textLight,
    fontWeight: typography.fontWeights.semiBold,
    fontSize: typography.fontSizes.md,
  },
});
