import React from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { commonStyles } from '../common/commonStyles';
import { styles } from './ContactCard.styles';

export interface ContactCardData {
  icon: string;
  label: string;
  value: string;
  url: string;
  showExternalArrow?: boolean;
}

export function ContactCard({ contact }: { contact: ContactCardData }) {
  return (
    <Pressable onPress={() => Linking.openURL(contact.url)} style={[commonStyles.sectionCard, styles.card]}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{contact.icon}</Text>
      </View>
      <Text style={styles.label}>{contact.label}</Text>
      <Text style={styles.value}>
        {contact.value}{contact.showExternalArrow ? '  ↗' : ''}
      </Text>
    </Pressable>
  );
}
