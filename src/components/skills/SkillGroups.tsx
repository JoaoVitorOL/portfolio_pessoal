import React from 'react';
import { Text, View } from 'react-native';
import { useLanguage } from '../../i18n/LanguageContext';
import { skillGroups } from '../../data/skillGroups';
import { commonStyles } from '../common/commonStyles';
import { styles } from './SkillGroups.styles';

export function SkillGroups() {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      {skillGroups.map(group => (
        <View key={group.id} style={styles.group}>
          <Text style={styles.groupTitle}>{t.habilidades[group.translationKey]}</Text>
          <View style={styles.skills}>
            {group.items.map(skill => (
              <View key={skill} style={commonStyles.pill}>
                <Text style={commonStyles.pillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
