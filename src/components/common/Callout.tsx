import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/theme';

export function Callout({ children }: React.PropsWithChildren) {
  return (
    <View style={styles.container}>
      <Text style={styles.mark}>✦</Text>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: colors.accentSoft,
    borderColor: colors.markBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  mark: { color: colors.accentSecondary, fontSize: 20 },
  text: { flex: 1, color: colors.textSecondary, fontSize: 15, lineHeight: 24 },
});
