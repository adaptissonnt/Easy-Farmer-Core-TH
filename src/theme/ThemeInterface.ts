import type { TextStyle, ViewStyle } from 'react-native';
export interface ITextVariant extends TextStyle {
    fontFamily: string;
    fontSize: number;
    fontWeight?:
        | 'normal'
        | 'bold'
        | '100'
        | '200'
        | '300'
        | '400'
        | '500'
        | '600'
        | '700'
        | '800'
        | '900';
}

export interface ITheme {
    color: {
        primary: string;
        primaryContainer: string;
        secondary: string;
        secondaryContainer: string;
        tertiary: string;
        tertiaryContainer: string;
        surface: string;
        surfaceVariant: string;
        surfaceDisabled: string;
        surfaceContainer: string;
        background: string;
        error: string;
        errorContainer: string;
        onPrimary: string;
        onPrimaryContainer: string;
        onSecondary: string;
        onSecondaryContainer: string;
        onTertiary: string;
        onTertiaryContainer: string;
        onSurface: string;
        onSurfaceVariant: string;
        onSurfaceDisabled: string;
        onError: string;
        onErrorContainer: string;
        onBackground: string;
        outline: string;
        outlineVariant: string;
        inverseSurface: string;
        inverseOnSurface: string;
        inversePrimary: string;
        shadow: string;
        scrim: string;
        backdrop: string;
        elevation: any;
    };
    spacing: {
        extraTiny: number;
        tiny: number;
        small: number;
        medium: number;
        large: number;
        extraLarge: number;
        huge: number;
        extraHuge: number;
        extraExtraHuge: number;
        giant: number;
    };
    fontSize: {
        fontSizeVeryVeryTiny: number;
        fontSizeVeryTiny: number;
        fontSizeTiny: number;
        fontSizeSmall: number;
        fontSizeMedium: number;
        fontSizeLarge: number;
        fontSizeExtraLarge: number;
        fontSizeExtraExtraLarge: number;
        fontSizeExtraExtraExtraLarge: number;
        fontSizeHuge: number;
        fontSizeGiant: number;
    };
    textVariants: {
        header: ITextVariant;
        subHeader: ITextVariant;
        title1: ITextVariant;
        title2: ITextVariant;
        title3: ITextVariant;
        subtitle1: ITextVariant;
        subtitle2: ITextVariant;
        body1: ITextVariant;
        body2: ITextVariant;
        body3: ITextVariant;
        label1: ITextVariant;
        label2: ITextVariant;
        button1: ITextVariant;
        button2: ITextVariant;
    };
    buttonVariants: {
        filled: {
            button: ViewStyle;
            text: TextStyle;
            disabledButton: ViewStyle;
            disabledText: TextStyle;
        };
        outline: {
            button: ViewStyle;
            text: TextStyle;
            disabledButton: ViewStyle;
            disabledText: TextStyle;
        };
        transparent: {
            button: ViewStyle;
            text: TextStyle;
            disabledButton: ViewStyle;
            disabledText: TextStyle;
        };
    };
}
