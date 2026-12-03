import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { TextSegment } from '../i18n/translations';
import { colors } from '../theme/theme';

interface RichTextProps {
  segments: TextSegment[];
  style?: TextStyle | TextStyle[];
  markStyle?: TextStyle;
}

export const RichText: React.FC<RichTextProps> = ({ segments, style, markStyle }) => {
  return (
    <Text style={style}>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <Text key={idx} style={[styles.mark, markStyle]}>
            {seg.text}
          </Text>
        ) : (
          <Text key={idx}>{seg.text}</Text>
        )
      )}
    </Text>
  );
};

const styles = StyleSheet.create({
  mark: {
    backgroundColor: colors.markBg,
    color: colors.markText,
    fontWeight: '700',
    borderRadius: 4,
    paddingHorizontal: 4,
  },
});
