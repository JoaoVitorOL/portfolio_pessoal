import { StyleSheet } from 'react-native';
import { colors, radius } from '../../theme/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 0.88,
    padding: 18,
    backgroundColor: colors.bgSecondary,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderDefault,
  },
  group: { marginBottom: 13 },
  groupTitle: { color: colors.textPrimary, fontSize: 13, fontWeight: '800', marginBottom: 9 },
  skills: { flexDirection: 'row', flexWrap: 'wrap' },
});
