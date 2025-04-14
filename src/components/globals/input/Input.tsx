import React from 'react';
import {
    type ImageSourcePropType,
    TextInput as RNInput,
    type StyleProp,
    StyleSheet,
    type TextStyle,
    View,
    type ViewStyle,
} from 'react-native';
import { TextInput, type TextInputProps } from 'react-native-paper';
import { colorPalettes, theme } from '../../../theme';
import TextPrimary from '../text/TextPrimary';

export interface IProps extends TextInputProps {
    iconWidth?: number;
    iconHeight?: number;
    iconSource?: ImageSourcePropType;
    errorMessage?: string;
    disabledErrorIcon?: boolean;
    containerStyle?: StyleProp<ViewStyle>;
    inputContainerStyle?: StyleProp<ViewStyle>;
    inputStyle?: StyleProp<TextStyle>;
    outlineStyle?: StyleProp<ViewStyle>;
    getRef?: (ref: RNInput | null) => void;
}

const Input = React.memo((props: IProps) => {
    const {
        inputContainerStyle,
        inputStyle,
        outlineStyle,
        containerStyle,
        // iconSource,
        // iconHeight,
        // iconWidth,
        errorMessage,
        // disabledErrorIcon = true,
        left,
        right,
        getRef,
        editable,
        ...rest
    } = props;

    return (
        <View style={[styles.container, containerStyle]}>
            <TextInput
                mode={'outlined'}
                underlineColorAndroid={'transparent'}
                style={[styles.inputContainer, inputContainerStyle]}
                contentStyle={[styles.input, inputStyle]}
                outlineStyle={[styles.outlineContainer, outlineStyle]}
                placeholderTextColor={colorPalettes.neutral['40']}
                outlineColor={theme.color.outline}
                activeOutlineColor={theme.color.outline}
                error={Boolean(errorMessage)}
                editable={editable}
                pointerEvents={
                    editable || editable === undefined ? 'auto' : 'none'
                }
                // left={iconSource ? <Image
                //     style={{
                //         width: iconWidth ?? 24,
                //         height: iconHeight ?? 24,
                //         marginRight: theme.spacing.small,
                //     }}
                //     resizeMode={'contain'}
                //     source={iconSource} /> : undefined
                // }
                // right={Boolean(errorMessage) && !disabledErrorIcon ? <TextInput.Icon
                //     icon={GeneratedImages.icon_info_red}
                //     size={Dimensions.moderateScale(24)}
                //     color={theme.color.error}
                //     style={{
                //         marginTop: Dimensions.moderateScale(14)
                //     }}
                // /> : right}
                ref={(ref: RNInput) => getRef?.(ref)}
                {...rest}
                render={(inputProps) => {
                    return (
                        <View style={styles.customContainer}>
                            {left && (
                                <View style={styles.adornmentContainer}>
                                    {left}
                                </View>
                            )}
                            <RNInput
                                {...inputProps}
                                placeholderTextColor={
                                    colorPalettes.neutral['40']
                                }
                                style={[inputProps.style, styles.customInput]}
                            />
                            {right && (
                                <View style={styles.adornmentContainer}>
                                    {right}
                                </View>
                            )}
                        </View>
                    );
                }}
            />
            {errorMessage && (
                <TextPrimary style={styles.error}>{errorMessage}</TextPrimary>
            )}
        </View>
    );
});

const styles = StyleSheet.create({
    textOnly: {
        paddingVertical: theme.spacing.small,
        flex: 1,
    },
    input: {
        ...theme.textVariants.body1,
        textAlign: 'auto',
        color: theme.color.onSurface,
    },
    outlineContainer: {
        ...theme.buttonVariants.outline,
        borderRadius: 4,
    },
    container: {
        paddingHorizontal: 0,
    },
    label: {
        color: theme.color.outline,
        fontWeight: '400',
    },
    error: {
        fontSize: theme.fontSize.fontSizeTiny,
        color: theme.color.error,
        marginTop: theme.spacing.small,
        marginLeft: theme.spacing.large,
    },
    inputContainer: {
        backgroundColor: 'transparent',
    },
    customContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        paddingHorizontal: theme.spacing.large,
        paddingVertical: theme.spacing.tiny,
    },
    customInput: {
        flex: 1,
        height: '100%',
        paddingHorizontal: 0,
        ...theme.textVariants.body1,
        color: theme.color.onSurface,
    },
    adornmentContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        // padding: theme.spacing.medium,
    },
});

export default Input;
