import { StyleSheet } from 'react-native';
import { colors, radius } from '../theme/theme';

export const styles = StyleSheet.create({
  content: { flexDirection: 'row', alignItems: 'flex-start', gap: 25 },
  contentCompact: { flexDirection: 'column' },
  portraitCard: {
    width: 290,
    maxWidth: '100%',
    padding: 12,
    backgroundColor: colors.bgCard,
    borderColor: colors.borderDefault,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  portrait: { width: '100%', height: 335, borderRadius: 13 },
  portraitCompact: { height: 320 },
  biography: {
    flex: 1,
    padding: 22,
    backgroundColor: colors.bgCard,
    borderColor: colors.borderDefault,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  lastParagraph: { marginBottom: 0 },
  gifPanel: {
    minHeight: 115,
    marginTop: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgSecondary,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderDefault,
  },
  skeletonGif: { width: 135, height: 110 },
});
