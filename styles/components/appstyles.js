import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

export const appStyles = StyleSheet.create({
  header: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  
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
  
  searchCard: {
    margin: spacing.lg,
    padding: spacing.sm,
    elevation: 4,
  },
});
