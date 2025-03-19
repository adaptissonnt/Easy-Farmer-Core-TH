import React from 'react';
import { Text, type TextProps } from 'react-native';
import { theme } from '../../../theme';

interface IProps extends TextProps {
    children?: any | any[];
    variant?: keyof typeof theme.textVariants;
    color?: string;
}

const TextPrimary = React.memo((props: IProps) => {
    const {
        children,
        variant = 'body1',
        color = theme.color.onSurface,
        style,
        ...rest
    } = props;
    return (
        <Text
            style={[theme.textVariants[variant], { color }, style]}
            allowFontScaling={false}
            {...rest}
        >
            {children}
        </Text>
    );
});

export default TextPrimary;
