import { StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme/theme';

/** Shared typography and surface styles used by more than one screen. */
export const commonStyles = StyleSheet.create({
  sectionCard: {
    backgroundColor: colors.bgCard,
    borderColor: colors.borderDefault,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  body: {
    color: colors.textSecondary,
    fontFamily: fonts.sans,
    fontSize: 16,
    lineHeight: 27,
    marginBottom: 14,
  },
  label: {
    color: colors.textMuted,
    fontFamily: fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 7,
  },
  subheading: {
    color: colors.textPrimary,
    fontFamily: fonts.sans,
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 12,
  },
  action: {
    color: colors.accentPrimary,
    fontFamily: fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  pill: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.markBorder,
    borderWidth: 1,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },
  pillText: { color: colors.markText, fontSize: 13, fontWeight: '600' },
});
