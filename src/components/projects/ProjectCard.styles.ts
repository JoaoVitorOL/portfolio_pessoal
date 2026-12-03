import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme/theme';

export const styles = StyleSheet.create({
  card: { marginBottom: 0, padding: 18, flexGrow: 1, flexBasis: '46%', maxWidth: '48%' },
  cardCompact: { width: '100%', maxWidth: '100%', flexBasis: 'auto' },
  title: {
    color: colors.textPrimary,
    fontFamily: fonts.sans,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '800',
    minHeight: 50,
    marginBottom: 12,
  },
  videoFrame: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#050912',
    borderRadius: 12,
    overflow: 'hidden',
  },
  video: { width: '100%', height: '100%' },
  videoCover: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  playButton: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.accentPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.75)',
  },
  playIcon: { color: colors.bgPrimary, fontSize: 19, marginLeft: 3 },
  projectLink: {
    alignSelf: 'flex-start',
    marginTop: 13,
    borderRadius: 9,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.accentSoft,
  },
  projectLinkText: { color: colors.markText, fontSize: 13, fontWeight: '800' },
  tools: { color: colors.textSecondary, fontSize: 14, lineHeight: 22 },
  description: { color: colors.textMuted, fontSize: 14, lineHeight: 23 },
});
