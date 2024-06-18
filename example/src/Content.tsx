import React from 'react';

import {
    InputDropdown,
    type IInputDropdownMenuItem,
} from '@easy-harvest/shared';
import { View } from 'react-native';

export const Content = React.memo(() => {
    const [selectedItem, setSelectedItem] =
        React.useState<IInputDropdownMenuItem>();

    return (
        <View style={{ flex: 1, justifyContent: 'center' }}>
            <InputDropdown
                label="Menu dropdown"
                items={[
                    { title: 'Option 1', value: '1' },
                    { title: 'Option 2', value: '2' },
                    { title: 'Option 3', value: '3' },
                    { title: 'Option 4', value: '4' },
                    { title: 'Option 4', value: '4' },
                ]}
                onItemPress={setSelectedItem}
                selectedItem={selectedItem}
            />
        </View>
    );
});
