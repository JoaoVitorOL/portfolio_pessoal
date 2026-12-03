import React from 'react';
import { Image, Text, View, useWindowDimensions } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';
import { RichText } from '../components/RichText';
import { PageLayout } from '../components/layout/PageLayout';
import { commonStyles } from '../components/common/commonStyles';
import { ProjectCard } from '../components/projects/ProjectCard';
import { SkillGroups } from '../components/skills/SkillGroups';
import { StudySubjects } from '../components/skills/StudySubjects';
import { styles } from './AbilitiesScreen.styles';

export function AbilitiesScreen() {
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const compact = width < 760;
  const abilities = t.habilidades;

  return (
    <PageLayout title={abilities.titulo}>
      <View style={[styles.introduction, compact && styles.introductionCompact]}>
        <SkillGroups />
        <View style={styles.profileNote}>
          <Image
            source={require('../../assets/gifs/futaba.gif')}
            style={styles.profileGif}
            resizeMode="cover"
          />
          <RichText segments={abilities.parte1} style={commonStyles.body} />
          <RichText segments={abilities.parte2} style={commonStyles.body} />
          <RichText segments={abilities.parte3} style={commonStyles.body} />
          <RichText
            segments={abilities.parte4}
            style={[commonStyles.body, styles.lastParagraph]}
          />
        </View>
      </View>

      <StudySubjects title={abilities.parte5} subjects={abilities.materias} />

      <Text style={[commonStyles.body, styles.projectsIntroduction]}>
        {abilities.repositorio}
      </Text>
      <View style={[styles.projectGrid, compact && styles.projectGridCompact]}>
        {abilities.projetos.map(project => (
          <ProjectCard key={project.id} project={project} compact={compact} />
        ))}
      </View>
    </PageLayout>
  );
}
