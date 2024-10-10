import React, { type RefObject } from 'react';
import {
    StyleSheet,
    View,
    type TextInputProps,
    TextInput,
    type StyleProp,
    type ViewStyle,
} from 'react-native';
import { Dimensions, colorPalettes, theme } from '../../../theme';
import { IconButton } from 'react-native-paper';
import TextPrimary from '../text/TextPrimary';

interface IProps extends TextInputProps {
    containerStyle?: StyleProp<ViewStyle>;
    onBackPress?: () => void;
    inputRef?: RefObject<TextInput>;
    textOnly?: boolean;
    right?: React.ReactNode;
    left?: React.ReactNode;
}

export const SearchBar = React.memo((props: IProps) => {
    const {
        onBackPress,
        inputRef,
        containerStyle,
        textOnly,
        right,
        left,
        ...rest
    } = props;
    return (
        <View style={[styles.container, containerStyle]}>
            {left ?? (
                <IconButton
                    icon={'chevron-left'}
                    size={Dimensions.moderateScale(20)}
                    onPress={onBackPress}
                />
            )}
            {textOnly ? (
                <TextPrimary style={styles.searchBar} {...rest}>
                    {rest.value ?? ''}
                </TextPrimary>
            ) : (
                <TextInput
                    ref={inputRef}
                    underlineColorAndroid={'transparent'}
                    placeholderTextColor={colorPalettes.neutral['60']}
                    returnKeyType={'search'}
                    {...rest}
                    style={styles.searchBar}
                />
            )}
            {right ?? (
                <IconButton
                    icon={'magnify'}
                    size={Dimensions.moderateScale(20)}
                    onPress={() => {
                        inputRef?.current?.focus();
                    }}
                />
            )}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        height: Dimensions.moderateScale(56),
        backgroundColor: theme.color.surfaceContainer,
        borderRadius: Dimensions.moderateScale(56) / 2,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchBar: {
        flex: 1,
        ...theme.textVariants.body1,
        color: theme.color.onSurface,
        fontSize: theme.fontSize.fontSizeLarge,
    },
});
