import { StyleSheet } from 'react-native';

import { palette } from '../../theme';

export const buttonStyles = StyleSheet.create({
  row: {
    gap: 6,
  },
  label: {
    color: palette.grey500,
    letterSpacing: 1,
  },
  pressable: {
    backgroundColor: palette.black,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  pressablePressed: {
    backgroundColor: palette.grey900,
  },
  pressableDisabled: {
    backgroundColor: palette.grey500,
  },
  pressableText: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '600',
  },
  inlineRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  segment: {
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.grey300,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  segmentSelected: {
    backgroundColor: palette.black,
    borderColor: palette.black,
  },
  segmentText: {
    color: palette.black,
    fontSize: 14,
    fontWeight: '500',
  },
  segmentTextSelected: {
    color: palette.white,
  },
  panel: {
    marginTop: 8,
    padding: 12,
    backgroundColor: palette.grey100,
    borderRadius: 6,
  },
  panelText: {
    color: palette.grey900,
  },
  question: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.black,
    marginBottom: 8,
  },
});
