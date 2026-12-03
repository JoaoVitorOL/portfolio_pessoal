import React from 'react';
import { View } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';
import { ContactCard, ContactCardData } from '../components/contacts/ContactCard';
import { Callout } from '../components/common/Callout';
import { PageLayout } from '../components/layout/PageLayout';
import { styles } from './ContactsScreen.styles';

export function ContactsScreen() {
  const { t } = useLanguage();
  const contacts = t.contatos;
  const contactCards: ContactCardData[] = [
    {
      icon: '☎',
      label: contacts.telefoneLabel,
      value: contacts.telefoneValue,
      url: 'tel:+5548991759959',
    },
    {
      icon: '✉',
      label: 'Email',
      value: contacts.emailValue,
      url: `mailto:${contacts.emailValue}`,
    },
    {
      icon: 'in',
      label: contacts.linkedinLabel,
      value: contacts.link,
      url: 'https://www.linkedin.com/in/joãovitordeoliveira-lima',
      showExternalArrow: true,
    },
    {
      icon: '⌘',
      label: contacts.githubLabel,
      value: contacts.link,
      url: 'https://github.com/JoaoVitorOL?tab=repositories',
      showExternalArrow: true,
    },
  ];

  return (
    <PageLayout title={contacts.titulo}>
      <View style={styles.contactGrid}>
        {contactCards.map(contact => (
          <ContactCard key={contact.label} contact={contact} />
        ))}
      </View>
      <Callout>{contacts.aviso}</Callout>
    </PageLayout>
  );
}
