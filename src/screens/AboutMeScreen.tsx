import React from 'react';
import { Image, Text, View, useWindowDimensions } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';
import { RichText } from '../components/RichText';
import { PageLayout } from '../components/layout/PageLayout';
import { commonStyles } from '../components/common/commonStyles';
import { styles } from './AboutMeScreen.styles';

export function AboutMeScreen() {
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const compact = width < 720;
  const about = t.sobremim;

  return (
    <PageLayout title={about.titulo}>
      <View style={[styles.content, compact && styles.contentCompact]}>
        <View style={styles.portraitCard}>
          <Image
            source={require('../../assets/foto.jpg')}
            style={[styles.portrait, compact && styles.portraitCompact]}
            accessibilityLabel={t.header.photoAlt}
          />
        </View>

        <View style={styles.biography}>
          <Text style={commonStyles.body}>{about.texto1}</Text>
          <RichText segments={about.texto2} style={commonStyles.body} />
          <Text style={commonStyles.body}>{about.texto3}</Text>
          <Text style={[commonStyles.body, styles.lastParagraph]}>{about.texto4}</Text>
        </View>
      </View>

      <View style={styles.gifPanel}>
        <Image
          source={require('../../assets/gifs/sqeleto.gif')}
          style={styles.skeletonGif}
          resizeMode="contain"
        />
      </View>
    </PageLayout>
  );
}
