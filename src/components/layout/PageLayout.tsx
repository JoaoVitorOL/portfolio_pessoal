import React from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors, fonts } from '../../theme/theme';
import { AppFooter } from './AppFooter';

interface PageLayoutProps extends React.PropsWithChildren {
  title: string;
}

export function PageLayout({ title, children }: PageLayoutProps) {
  const { width } = useWindowDimensions();
  const compact = width < 720;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
      <View style={[styles.page, compact && styles.pageCompact]}>
        <View style={styles.heading}>
          <Text style={[styles.title, compact && styles.titleCompact]}>{title}</Text>
          <View style={styles.titleUnderline} />
        </View>

        {children}
        <AppFooter />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  page: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingTop: 42,
    paddingHorizontal: 28,
    flexGrow: 1,
  },
  pageCompact: { paddingTop: 28, paddingHorizontal: 18 },
  heading: { marginBottom: 28 },
  title: {
    color: colors.textPrimary,
    fontFamily: fonts.sans,
    fontSize: 38,
    fontWeight: '800',
    lineHeight: 46,
  },
  titleCompact: { fontSize: 31, lineHeight: 38 },
  titleUnderline: {
    width: 58,
    height: 3,
    backgroundColor: colors.accentPrimary,
    borderRadius: 2,
    marginTop: 15,
  },
});
