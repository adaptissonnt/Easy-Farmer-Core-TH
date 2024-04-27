import React from 'react';
import {
    StyleSheet,
    type TextStyle,
    type ViewStyle,
    TouchableOpacity,
} from 'react-native';
import { Button, type ButtonProps } from 'react-native-elements';
import { theme } from '../../../theme';

type ButtonType = keyof typeof theme.buttonVariants;
interface IProps extends ButtonProps {
    buttonType?: ButtonType;
}

const getButtonStyle = (buttonType: ButtonType): ViewStyle => {
    switch (buttonType) {
        case 'filled':
            return styles.defaultButton;
        case 'outline':
            return styles.outlinedButton;
        case 'transparent':
            return styles.transparentButton;
    }
};

const getButtonTitleStyle = (buttonType: ButtonType): TextStyle => {
    switch (buttonType) {
        case 'filled':
            return styles.defaultTitle;
        case 'outline':
            return styles.outlineTitle;
        case 'transparent':
            return styles.transparentTitle;
    }
};

const TextButton = React.memo((props: IProps) => {
    const {
        buttonStyle,
        titleStyle,
        containerStyle,
        buttonType = 'filled',
        loading,
        disabled,
        ...rest
    } = props;

    return (
        <Button
            containerStyle={[styles.defaultButtonContainer, containerStyle]}
            buttonStyle={[getButtonStyle(buttonType), buttonStyle]}
            titleStyle={[getButtonTitleStyle(buttonType), titleStyle]}
            disabledStyle={
                loading
                    ? getButtonStyle(buttonType)
                    : theme.buttonVariants[buttonType].disabledButton
            }
            disabledTitleStyle={
                loading
                    ? getButtonTitleStyle(buttonType)
                    : theme.buttonVariants[buttonType].disabledText
            }
            activeOpacity={0.8}
            TouchableComponent={TouchableOpacity}
            loadingProps={{
                color: theme.color.onPrimary,
            }}
            loading={loading}
            disabled={disabled || loading}
            {...rest}
        />
    );
});

const styles = StyleSheet.create({
    defaultButton: theme.buttonVariants.filled.button,
    defaultTitle: theme.buttonVariants.filled.text,
    defaultDisabledButton: theme.buttonVariants.filled.disabledButton,
    defaultDisabledTitle: theme.buttonVariants.filled.disabledText,
    defaultButtonContainer: {},
    transparentButton: theme.buttonVariants.transparent.button,
    transparentTitle: theme.buttonVariants.transparent.text,
    disabledTransparentButton: theme.buttonVariants.transparent.disabledButton,
    disalbedTransparentTitle: theme.buttonVariants.transparent.disabledText,
    outlinedButton: theme.buttonVariants.outline.button,
    outlineTitle: theme.buttonVariants.outline.text,
    disabledOutlinedButton: theme.buttonVariants.outline.disabledButton,
    disabledOutlineTitle: theme.buttonVariants.outline.disabledText,
});

export default TextButton;
