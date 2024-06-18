import React from 'react';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Content } from './Content';

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <PaperProvider>
                    <Content />
                </PaperProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
