import React from 'react';
import {
    Image,
    type ImageSourcePropType,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import Modal from 'react-native-modal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dimensions, theme } from '../../../theme';
import TextPrimary from '../text/TextPrimary';

export interface IMenuItem {
    icon?: ImageSourcePropType;
    title: string;
    tintColor?: string;
}

interface IProps {
    visible: boolean;
    items: IMenuItem[];
    onPress: (item: IMenuItem, index: number) => void;
    onClose: () => void;
}

export const MenuModal = React.memo((props: IProps) => {
    const { items, onClose, onPress, visible } = props;
    const insets = useSafeAreaInsets();
    return (
        <Modal
            style={styles.modal}
            isVisible={visible}
            onDismiss={onClose}
            onBackdropPress={onClose}
            hideModalContentWhileAnimating
            useNativeDriver
        >
            <View
                style={[
                    styles.content,
                    {
                        paddingBottom: insets.bottom,
                    },
                ]}
            >
                {items.map((item, index) => {
                    return (
                        <TouchableOpacity
                            key={index}
                            style={styles.item}
                            onPress={() => {
                                onPress(item, index);
                            }}
                        >
                            <View style={styles.iconContainer}>
                                <Image
                                    style={styles.icon}
                                    resizeMode="contain"
                                    source={item.icon}
                                    tintColor={item.tintColor}
                                />
                            </View>
                            <TextPrimary style={styles.text}>
                                {item.title}
                            </TextPrimary>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </Modal>
    );
});

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
        alignItems: 'stretch',
    },
    content: {
        backgroundColor: theme.color.background,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 56,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        width: Dimensions.moderateScale(16),
        height: Dimensions.moderateScale(16),
    },
    text: {
        fontSize: theme.fontSize.fontSizeLarge,
        flex: 1,
        marginRight: theme.spacing.large,
    },
});
