import React from 'react';
import { Image, Linking, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { ScreenName } from '../../types/navigation';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitch } from './LanguageSwitch';
import { styles } from './AppHeader.styles';

const navigationItems: {
  route: ScreenName;
  label: 'experiencia' | 'habilidades' | 'contatos' | 'sobremim';
  icon: string;
}[] = [
  { route: 'Experience', label: 'experiencia', icon: '▤' },
  { route: 'Abilities', label: 'habilidades', icon: '✳' },
  { route: 'Contacts', label: 'contatos', icon: '↗' },
  { route: 'AboutMe', label: 'sobremim', icon: '◎' },
];

export function AppHeader({ navigation, route }: NativeStackHeaderProps) {
  const { width } = useWindowDimensions();
  const compact = width < 760;
  const { t } = useLanguage();

  return (
    <View style={[styles.header, compact && styles.headerCompact]}>
      <View style={styles.headerContent}>
        <View style={[styles.identity, compact && styles.identityCompact]}>
          <Image
            source={require('../../../assets/foto.jpg')}
            style={styles.avatar}
            accessibilityLabel={t.header.photoAlt}
          />
          <Text style={styles.name}>João Vitor</Text>
        </View>

        <ScrollView
          horizontal
          style={compact ? styles.mobileNavigation : undefined}
          contentContainerStyle={[styles.navigation, compact && styles.mobileNavigationContent]}
          showsHorizontalScrollIndicator={false}
        >
          {navigationItems.map(item => {
            const selected = route.name === item.route;

            return (
              <Pressable
                key={item.route}
                onPress={() => navigation.navigate(item.route)}
                style={[
                  styles.navigationItem,
                  selected && styles.navigationItemSelected,
                  compact && styles.navigationItemCompact,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <Text style={[styles.navigationIcon, selected && styles.navigationTextSelected]}>
                  {item.icon}
                </Text>
                <Text style={[styles.navigationText, selected && styles.navigationTextSelected]}>
                  {t.header[item.label]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.actions}>
          <LanguageSwitch variant="header" />
          {!compact && (
            <>
              <SocialLink
                label="GitHub"
                url="https://github.com/JoaoVitorOL?tab=repositories"
                icon={require('../../../assets/svg/github.svg')}
              />
              <SocialLink
                label="LinkedIn"
                url="https://www.linkedin.com/in/joãovitordeoliveira-lima"
                icon={require('../../../assets/svg/linkedin.svg')}
              />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

interface SocialLinkProps {
  label: string;
  url: string;
  icon: number;
}

function SocialLink({ label, url, icon }: SocialLinkProps) {
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      style={styles.socialButton}
      accessibilityRole="link"
      accessibilityLabel={label}
    >
      <Image source={icon} style={styles.socialIcon} />
    </Pressable>
  );
}
