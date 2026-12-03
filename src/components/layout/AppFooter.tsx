import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../../i18n/LanguageContext';
import { colors } from '../../theme/theme';
import { LanguageSwitch } from './LanguageSwitch';

export function AppFooter() {
  const { t } = useLanguage();

  return (
    <View style={styles.footer}>
      <View style={styles.copyright}>
        <Text style={styles.footerText}>{t.footer.texto1}</Text>
        <Text style={styles.footerText}>{t.footer.texto2}</Text>
      </View>
      <LanguageSwitch variant="footer" />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.borderDefault,
    paddingVertical: 23,
    marginTop: 30,
    marginBottom: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 15,
  },
  copyright: { gap: 5 },
  footerText: { color: colors.textMuted, fontSize: 12 },
});
