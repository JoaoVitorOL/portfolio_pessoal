import React, { useState } from 'react';
import { Asset } from 'expo-asset';
import { Image, Linking, Pressable, Text, View } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';
import { TranslationContent } from '../i18n/translations';
import { RichText } from '../components/RichText';
import { Callout } from '../components/common/Callout';
import { commonStyles } from '../components/common/commonStyles';
import { PageLayout } from '../components/layout/PageLayout';
import { styles } from './ExperienceScreen.styles';

export function ExperienceScreen() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const experience = t.experiencia;

  return (
    <PageLayout title={experience.titulo}>
      <View style={[commonStyles.sectionCard, styles.experienceCard]}>
        <Pressable
          onPress={() => setExpanded(isExpanded => !isExpanded)}
          style={styles.companySummary}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
        >
          <Image source={require('../../assets/jobs/upquerylogo.jpg')} style={styles.companyLogo} />
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>UpQuery</Text>
            <Text style={styles.companyPeriod}>{experience.periodo2}</Text>
          </View>
          <Text style={styles.expandIcon}>{expanded ? '−' : '+'}</Text>
        </Pressable>

        {expanded && <ExperienceDetails experience={experience} />}
      </View>

      <Callout>{experience.aviso}</Callout>
    </PageLayout>
  );
}

function ExperienceDetails({ experience }: { experience: TranslationContent['experiencia'] }) {
  return (
    <View style={styles.details}>
      <Text style={commonStyles.label}>{experience.empresa1}</Text>
      <RichText segments={experience.empresa2} style={commonStyles.body} />

      <Text style={commonStyles.label}>{experience.periodo1}</Text>
      <Text style={commonStyles.body}>{experience.periodo2}</Text>

      <Text style={commonStyles.label}>{experience.funcao1}</Text>
      <RichText segments={experience.funcao2} style={commonStyles.body} />

      <Text style={commonStyles.label}>{experience.atividades1}</Text>
      {experience.atividades2.map((activity, index) => (
        <View key={index} style={styles.activityRow}>
          <Text style={styles.bullet}>•</Text>
          <RichText segments={activity} style={[commonStyles.body, styles.activityText]} />
        </View>
      ))}

      <Text style={commonStyles.label}>{experience.recomendacao1}</Text>
      <Pressable onPress={openRecommendation} accessibilityRole="link">
        <Text style={commonStyles.action}>↗  {experience.recomendacao2}</Text>
      </Pressable>
    </View>
  );
}

async function openRecommendation() {
  const recommendation = Asset.fromModule(
    require('../../assets/downloads/Recomendacao-Upquery.pdf'),
  );
  await recommendation.downloadAsync();

  if (recommendation.localUri) {
    await Linking.openURL(recommendation.localUri);
  }
}
