import React from 'react';
import { LinkingOptions, NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme/theme';
import { RootStackParamList } from '../types/navigation';
import { AboutMeScreen } from '../screens/AboutMeScreen';
import { AbilitiesScreen } from '../screens/AbilitiesScreen';
import { ContactsScreen } from '../screens/ContactsScreen';
import { ExperienceScreen } from '../screens/ExperienceScreen';
import { AppHeader } from '../components/layout/AppHeader';

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['portfolio-joao-vitor://'],
  config: {
    screens: {
      Abilities: '',
      Experience: 'experiencia',
      Contacts: 'contatos',
      AboutMe: 'sobre-mim',
    },
  },
};

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bgPrimary,
    card: colors.bgHeader,
    text: colors.textPrimary,
    border: colors.borderSubtle,
    primary: colors.accentPrimary,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer linking={linking} theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Abilities"
        screenOptions={{
          header: props => <AppHeader {...props} />,
          headerShown: true,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.bgPrimary },
        }}
      >
        <Stack.Screen name="Abilities" component={AbilitiesScreen} />
        <Stack.Screen name="Experience" component={ExperienceScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="AboutMe" component={AboutMeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
