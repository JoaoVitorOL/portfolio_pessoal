import { StyleSheet } from 'react-native';
import { colors } from '../../theme/theme';

export const styles = StyleSheet.create({
  subjects: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  subject: {
    minWidth: 160,
    flexGrow: 1,
    flexBasis: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.bgCardSubtle,
    borderRadius: 11,
    padding: 12,
  },
  number: { color: colors.accentPrimary, fontSize: 11, fontWeight: '800' },
  name: { color: colors.textSecondary, fontSize: 13, fontWeight: '600', flexShrink: 1 },
});
