import { StyleSheet } from 'react-native';
import { colors, radius } from '../theme/theme';

export const styles = StyleSheet.create({
  introduction: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
    marginBottom: 8,
  },
  introductionCompact: { flexDirection: 'column' },
  profileNote: {
    flex: 1.25,
    padding: 20,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    borderRadius: radius.lg,
  },
  profileGif: {
    width: '100%',
    height: 110,
    borderRadius: 12,
    marginBottom: 19,
    backgroundColor: colors.bgPrimary,
  },
  lastParagraph: { marginBottom: 0 },
  projectsIntroduction: { marginTop: 8, marginBottom: 15 },
  projectGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'stretch' },
  projectGridCompact: { flexDirection: 'column' },
});
