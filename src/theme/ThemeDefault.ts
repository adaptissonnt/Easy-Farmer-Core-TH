import { ms } from 'react-native-size-matters';
import { colorPalettes } from './ColorPalettes';
import { type ITheme } from './ThemeInterface';

const moderateScale = (size: number) => ms(size);

const FontSize = {
    fontSizeVeryVeryTiny: moderateScale(6),
    fontSizeVeryTiny: moderateScale(8),
    fontSizeTiny: moderateScale(10),
    fontSizeSmall: moderateScale(12),
    fontSizeMedium: moderateScale(14),
    fontSizeLarge: moderateScale(16),
    fontSizeExtraLarge: moderateScale(18),
    fontSizeExtraExtraLarge: moderateScale(20),
    fontSizeExtraExtraExtraLarge: moderateScale(22),
    fontSizeHuge: moderateScale(24),
    fontSizeGiant: moderateScale(36),
};

const color = {
    primary: '#005020',
    primaryContainer: colorPalettes.primary['90'],
    secondary: colorPalettes.primary['40'],
    secondaryContainer: '#C6EFC6',
    tertiary: colorPalettes.tertiary['40'],
    tertiaryContainer: '#8EC75F',
    surface: '#F6FBF1',
    surfaceVariant: '#F6FBF1',
    surfaceDisabled: '#1D1B201F',
    surfaceContainer: '#EAF0E6',
    background: '#F6FBF1',
    error: colorPalettes.danger['40'],
    errorContainer: colorPalettes.danger['90'],
    onPrimary: colorPalettes.primary['100'],
    onPrimaryContainer: colorPalettes.primary['10'],
    onSecondary: colorPalettes.secondary['100'],
    onSecondaryContainer: '#2D5133',
    onTertiary: '#0C2000',
    onTertiaryContainer: colorPalettes.tertiary['10'],
    onSurface: '#171D17',
    onSurfaceVariant: '#3F4A3E',
    onSurfaceDisabled: '#171D1750',
    onError: colorPalettes.danger['100'],
    onErrorContainer: colorPalettes.danger['90'],
    onBackground: colorPalettes.neutral['10'],
    outline: '#6F7A6D',
    outlineVariant: '#BECABB',
    inverseSurface: '#2C322C',
    inverseOnSurface: colorPalettes.neutral['95'],
    inversePrimary: colorPalettes.primary['80'],
    shadow: colorPalettes.neutral['0'],
    scrim: colorPalettes.neutral['0'],
    backdrop: colorPalettes.neutral['0'] + '20',
    elevation: {},
};

const spacing = {
    extraTiny: 2,
    tiny: 4,
    small: 8,
    medium: 12,
    large: 16,
    extraLarge: 20,
    huge: 24,
    extraHuge: 28,
    extraExtraHuge: 32,
    giant: 40,
};

export const FontNames = {
    ExtraBold: 'Roboto-ExtraBold',
    Bold: 'Roboto-Bold',
    SemiBold: 'Roboto-SemiBold',
    Normal: 'Roboto-Regular',
    Medium: 'Roboto-Medium',
    Light: 'Roboto-Light',
};

export const themeDefault: ITheme = {
    color,
    spacing,
    fontSize: FontSize,
    textVariants: {
        header: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeExtraExtraExtraLarge,
            fontWeight: '400',
        },
        subHeader: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeTiny,
            fontWeight: '500',
        },
        title1: {
            fontFamily: FontNames.Medium,
            fontSize: FontSize.fontSizeLarge,
            fontWeight: '500',
        },
        title2: {
            fontFamily: FontNames.Medium,
            fontSize: FontSize.fontSizeLarge,
            fontWeight: '500',
        },
        title3: {
            fontFamily: FontNames.Medium,
            fontSize: FontSize.fontSizeLarge,
            fontWeight: '500',
        },
        subtitle1: {
            fontFamily: FontNames.SemiBold,
            fontSize: FontSize.fontSizeSmall,
            fontWeight: '600',
        },
        subtitle2: {
            fontFamily: FontNames.SemiBold,
            fontSize: FontSize.fontSizeSmall,
            fontWeight: '600',
        },
        body1: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeMedium,
            fontWeight: '400',
        },
        body2: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeSmall,
            fontWeight: '400',
        },
        body3: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeTiny,
            fontWeight: '400',
        },
        button1: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeMedium,
            fontWeight: '400',
        },
        button2: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeSmall,
            fontWeight: '400',
        },
        label1: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeTiny,
            fontWeight: '400',
        },
        label2: {
            fontFamily: FontNames.Normal,
            fontSize: FontSize.fontSizeVeryTiny,
            fontWeight: '400',
        },
    },
    buttonVariants: {
        filled: {
            button: {
                borderRadius: 28,
                minHeight: 56,
                backgroundColor: color.primary,
                paddingHorizontal: spacing.huge,
                justifyContent: 'center',
                alignItems: 'center',
            },
            text: {
                fontFamily: FontNames.Medium,
                fontSize: FontSize.fontSizeMedium,
                fontWeight: '500',
                color: color.onPrimary,
            },
            disabledButton: {
                backgroundColor: color.surfaceDisabled,
            },
            disabledText: {
                color: color.onSurfaceDisabled,
            },
        },
        outline: {
            button: {
                borderRadius: 28,
                minHeight: 56,
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: color.outline,
                paddingHorizontal: spacing.huge,
                justifyContent: 'center',
                alignItems: 'center',
            },
            text: {
                fontFamily: FontNames.Medium,
                fontSize: FontSize.fontSizeMedium,
                fontWeight: '500',
                color: color.primary,
            },
            disabledButton: {
                borderColor: color.surfaceDisabled,
            },
            disabledText: {
                color: color.surfaceDisabled,
            },
        },
        transparent: {
            button: {
                backgroundColor: 'transparent',
                paddingHorizontal: spacing.huge,
                paddingVertical: spacing.medium,
                justifyContent: 'center',
                alignItems: 'center',
            },
            text: {
                fontFamily: FontNames.SemiBold,
                fontSize: FontSize.fontSizeMedium,
                fontWeight: '500',
                color: color.primary,
            },
            disabledButton: {},
            disabledText: {
                color: color.surfaceDisabled,
            },
        },
    },
};
