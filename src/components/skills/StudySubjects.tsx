import React from 'react';
import { Text, View } from 'react-native';
import { commonStyles } from '../common/commonStyles';
import { styles } from './StudySubjects.styles';

interface StudySubjectsProps {
  title: string;
  subjects: string[];
}

export function StudySubjects({ title, subjects }: StudySubjectsProps) {
  return (
    <View style={commonStyles.sectionCard}>
      <Text style={commonStyles.subheading}>{title}</Text>
      <View style={styles.subjects}>
        {subjects.map((subject, index) => (
          <View key={`${subject}-${index}`} style={styles.subject}>
            <Text style={styles.number}>{String(index + 1).padStart(2, '0')}</Text>
            <Text style={styles.name}>{subject}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
