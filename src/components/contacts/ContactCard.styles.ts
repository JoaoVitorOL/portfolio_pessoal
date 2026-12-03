import { StyleSheet } from 'react-native';
import { colors } from '../../theme/theme';

export const styles = StyleSheet.create({
  card: {
    flexBasis: '47%',
    flexGrow: 1,
    minWidth: 245,
    minHeight: 190,
    justifyContent: 'center',
    marginBottom: 0,
  },
  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    marginBottom: 17,
  },
  icon: { color: colors.markText, fontSize: 19, fontWeight: '800' },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontWeight: '700',
    marginBottom: 8,
  },
  value: { color: colors.textPrimary, fontSize: 15, lineHeight: 22, fontWeight: '600' },
});
