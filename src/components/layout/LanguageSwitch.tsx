import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../../i18n/LanguageContext';
import { Language } from '../../i18n/translations';
import { colors } from '../../theme/theme';

interface LanguageSwitchProps {
  variant: 'header' | 'footer';
}

const flags: Record<Language, number> = {
  en: require('../../../assets/usa.png'),
  pt: require('../../../assets/brasil.png'),
};

export function LanguageSwitch({ variant }: LanguageSwitchProps) {
  const { language, setLanguage, t } = useLanguage();

  if (variant === 'header') {
    const nextLanguage: Language = language === 'en' ? 'pt' : 'en';
    return (
      <Pressable
        onPress={() => setLanguage(nextLanguage)}
        style={styles.headerButton}
        accessibilityRole="button"
        accessibilityLabel={t.header.languageHint}
      >
        <Image source={flags[language]} style={styles.headerFlag} />
        <Text style={styles.headerText}>{language.toUpperCase()}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.footerOptions}>
      <Text style={styles.footerHint}>{t.footer.languagePrompt}</Text>
      {(['en', 'pt'] as Language[]).map(option => (
        <Pressable
          key={option}
          onPress={() => setLanguage(option)}
          style={[styles.footerButton, language === option && styles.footerButtonActive]}
          accessibilityRole="button"
          accessibilityState={{ selected: language === option }}
        >
          <Image source={flags[option]} style={styles.footerFlag} />
          <Text style={[styles.footerText, language === option && styles.footerTextActive]}>
            {option.toUpperCase()}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    height: 38,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    backgroundColor: colors.bgCard,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerFlag: { width: 19, height: 19, borderRadius: 10 },
  headerText: { color: colors.textPrimary, fontSize: 12, fontWeight: '800' },
  footerOptions: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  footerHint: { color: colors.textMuted, fontSize: 12, marginRight: 3 },
  footerButton: {
    borderWidth: 1,
    borderColor: colors.borderDefault,
    borderRadius: 9,
    paddingHorizontal: 8,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerButtonActive: { borderColor: colors.accentPrimary, backgroundColor: colors.accentSoft },
  footerFlag: { width: 16, height: 16, borderRadius: 9 },
  footerText: { color: colors.textMuted, fontSize: 11, fontWeight: '700' },
  footerTextActive: { color: colors.markText },
});
