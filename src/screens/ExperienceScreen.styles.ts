import { StyleSheet } from 'react-native';
import { colors } from '../theme/theme';

export const styles = StyleSheet.create({
  experienceCard: { padding: 0, overflow: 'hidden' },
  companySummary: {
    minHeight: 94,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 15,
  },
  companyLogo: { width: 58, height: 58, borderRadius: 14, backgroundColor: colors.white },
  companyInfo: { flex: 1, gap: 5 },
  companyName: { color: colors.textPrimary, fontSize: 20, fontWeight: '800' },
  companyPeriod: { color: colors.textMuted, fontSize: 13 },
  expandIcon: { color: colors.accentPrimary, fontSize: 26, paddingHorizontal: 8 },
  details: {
    paddingHorizontal: 22,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: colors.borderDefault,
  },
  activityRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { color: colors.accentSecondary, fontSize: 19, lineHeight: 27 },
  activityText: { flex: 1 },
});
