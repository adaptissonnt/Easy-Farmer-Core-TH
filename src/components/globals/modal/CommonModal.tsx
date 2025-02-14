import React from 'react';
import { Image, type ImageURISource, StyleSheet, View } from 'react-native';
import Modal from 'react-native-modal';
import { Dimensions, FontNames, theme } from '../../../theme';
import TextPrimary from '../text/TextPrimary';
import { Box } from '../view/Box';
import RenderHTML from 'react-native-render-html';
import TextButton from '../button/TextButton';
import GeneratedImages from '../../../assets/GeneratedImages';

interface IProps {
    visible: boolean;
    iconSource?: ImageURISource;
    iconWidth?: number;
    iconHeight?: number;
    iconTintColor?: string;
    title: string;
    message?: string;
    messsageHTML?: string;
    closeButtonTitle?: string;
    actionButtonTitle?: string;
    onClosePress: () => void;
    onActionPress?: () => void;
}

export const CommonModal = React.memo((props: IProps) => {
    const {
        onClosePress,
        title,
        visible,
        actionButtonTitle,
        closeButtonTitle,
        iconHeight,
        iconSource,
        iconWidth,
        iconTintColor,
        message,
        messsageHTML,
        onActionPress,
    } = props;

    return (
        <Modal
            style={styles.modalContainer}
            isVisible={visible}
            useNativeDriver
            useNativeDriverForBackdrop
            deviceHeight={Dimensions.screenHeight()}
            onBackdropPress={onClosePress}
            onBackButtonPress={onClosePress}
        >
            <View style={styles.modalContent}>
                <Image
                    style={{
                        width: iconWidth ?? Dimensions.moderateScale(18),
                        height: iconHeight ?? Dimensions.moderateScale(14),
                        tintColor: iconTintColor,
                        alignSelf: 'center',
                    }}
                    source={iconSource ?? GeneratedImages.icon_check}
                />
                <TextPrimary style={styles.title}>{title}</TextPrimary>
                {message || messsageHTML ? (
                    <View
                        style={{
                            paddingHorizontal: theme.spacing.large,
                        }}
                    >
                        <Box marginTop={theme.spacing.large} />
                        {message && <TextPrimary>{message}</TextPrimary>}
                        {messsageHTML && (
                            <RenderHTML
                                source={{
                                    html: messsageHTML,
                                }}
                                contentWidth={312 - 2 * theme.spacing.large}
                                // @ts-ignore
                                baseStyle={{
                                    ...theme.textVariants.body1,
                                }}
                                tagsStyles={{
                                    p: {
                                        fontFamily: FontNames.Normal,
                                        fontSize: theme.fontSize.fontSizeMedium,
                                        marginVertical: theme.spacing.small,
                                        color: theme.color.onSurface,
                                    },
                                    span: {
                                        fontFamily: FontNames.Normal,
                                        fontSize: theme.fontSize.fontSizeMedium,
                                        marginVertical: theme.spacing.small,
                                        color: theme.color.onSurface,
                                    },
                                    div: {
                                        marginVertical: theme.spacing.small,
                                    },
                                }}
                            />
                        )}
                    </View>
                ) : null}
                {closeButtonTitle || actionButtonTitle ? (
                    <>
                        <View style={styles.divider} />
                        <View style={styles.buttonRow}>
                            {actionButtonTitle && (
                                <TextButton
                                    title={actionButtonTitle}
                                    titleStyle={styles.buttonTitle}
                                    onPress={onActionPress}
                                    buttonType="transparent"
                                />
                            )}
                            {closeButtonTitle && (
                                <TextButton
                                    title={closeButtonTitle}
                                    titleStyle={styles.buttonTitle}
                                    onPress={onClosePress}
                                    buttonType="transparent"
                                />
                            )}
                        </View>
                    </>
                ) : null}
            </View>
        </Modal>
    );
});

const styles = StyleSheet.create({
    modalContainer: {
        margin: 0,
        padding: 0,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalContent: {
        width: 312,
        backgroundColor: '#E4EAE0',
        borderRadius: 28,
        paddingTop: theme.spacing.huge,
        alignItems: 'stretch',
    },
    title: {
        fontSize: theme.fontSize.fontSizeHuge,
        textAlign: 'center',
        marginTop: theme.spacing.large,
        marginHorizontal: theme.spacing.large,
    },
    buttonTitle: {
        color: theme.color.primary,
    },
    divider: {
        height: 1,
        backgroundColor: theme.color.outlineVariant,
        marginTop: theme.spacing.large,
    },
    buttonRow: {
        flexDirection: 'row',
        paddingVertical: theme.spacing.extraLarge,
        justifyContent: 'flex-end',
        paddingRight: theme.spacing.small,
    },
});
