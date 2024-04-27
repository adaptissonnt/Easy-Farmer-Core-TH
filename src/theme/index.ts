import { themeDefault } from './ThemeDefault';
import React from 'react';

export const theme = {
    ...themeDefault,
};

export { FontNames } from './ThemeDefault';

export const ThemeContext = React.createContext(theme);

export * from './Dimensions';
export * from './ColorPalettes';
export * from './Styles';
export * from './ThemeInterface';
