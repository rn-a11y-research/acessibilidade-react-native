import { StyleSheet } from 'react-native';

import { palette } from '../../theme';

export const switchStyles = StyleSheet.create({
  row: {
    gap: 8,
  },
  label: {
    color: palette.grey500,
    letterSpacing: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  switchLabel: {
    color: palette.black,
    fontSize: 16,
    flexShrink: 1,
    marginRight: 12,
  },
  status: {
    color: palette.grey700,
    fontSize: 13,
    fontStyle: 'italic',
  },
});

export const TRACK_COLOR = {
  false: palette.grey300,
  true: palette.black,
};

export const THUMB_COLOR = palette.white;
