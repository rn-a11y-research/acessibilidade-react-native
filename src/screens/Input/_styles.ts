import { StyleSheet } from 'react-native';

import { palette } from '../../theme';

export const inputStyles = StyleSheet.create({
  row: {
    gap: 6,
  },
  label: {
    color: palette.grey500,
    letterSpacing: 1,
  },
  nativeInput: {
    borderWidth: 1,
    borderColor: palette.grey300,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: palette.black,
    backgroundColor: palette.white,
  },
});
