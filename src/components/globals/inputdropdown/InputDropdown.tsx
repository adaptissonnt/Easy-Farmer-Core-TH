import React, { useCallback, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Menu, TextInput } from 'react-native-paper';
import { Dimensions, theme } from '../../../theme';
import Input from '../input/Input';

export interface IInputDropdownMenuItem {
    title: string;
    value: any;
}

interface IProps {
    items: IInputDropdownMenuItem[];
    label: string;
    selectedItem?: IInputDropdownMenuItem;
    onItemPress: (item: IInputDropdownMenuItem, index: number) => void;
}

export const InputDropdown = React.memo((props: IProps) => {
    const { items, label, onItemPress, selectedItem } = props;
    const [visible, setVisible] = useState(false);
    const [menuWidth, setMenuWidth] = useState(0);

    const openMenu = useCallback(() => setVisible(true), []);

    const closeMenu = useCallback(() => setVisible(false), []);

    return (
        <Menu
            style={{
                width: menuWidth,
                marginTop: 0,
            }}
            contentStyle={styles.content}
            visible={visible}
            anchorPosition={'bottom'}
            onDismiss={closeMenu}
            anchor={
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={openMenu}
                    onLayout={(event) => {
                        setMenuWidth(event.nativeEvent.layout.width);
                    }}
                >
                    <Input
                        label={label}
                        right={
                            <TextInput.Icon
                                icon={'menu-down'}
                                size={Dimensions.moderateScale(24)}
                                color={theme.color.onSurfaceVariant}
                                onPress={openMenu}
                            />
                        }
                        editable={false}
                        value={selectedItem?.title}
                    />
                </TouchableOpacity>
            }
        >
            {items.map((item, index) => (
                <Menu.Item
                    key={index}
                    style={{
                        width: menuWidth,
                        maxWidth: menuWidth,
                    }}
                    contentStyle={{
                        width: menuWidth - 56,
                        maxWidth: menuWidth - 56,
                    }}
                    title={item.title}
                    onPress={() => {
                        onItemPress(item, index);
                        closeMenu();
                    }}
                    trailingIcon={
                        selectedItem?.value === item.value ? 'check' : undefined
                    }
                />
            ))}
        </Menu>
    );
});

const styles = StyleSheet.create({
    content: {
        backgroundColor: theme.color.surface,
    },
});
