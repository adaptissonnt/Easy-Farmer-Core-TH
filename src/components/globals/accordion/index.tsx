import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withTiming,
    type SharedValue,
} from 'react-native-reanimated';

interface IProps {
    isExpanded: SharedValue<boolean>;
    children?: React.ReactNode;
    viewKey: string;
    style?: StyleProp<ViewStyle>;
    duration?: number;
}

export const AccordionItem = React.memo((props: IProps) => {
    const { isExpanded, viewKey, children, duration = 500, style } = props;
    const height = useSharedValue(0);

    const derivedHeight = useDerivedValue(() =>
        withTiming(height.value * Number(isExpanded.value), {
            duration,
        })
    );
    const bodyStyle = useAnimatedStyle(() => ({
        height: derivedHeight.value,
    }));

    return (
        <Animated.View
            key={`accordionItem_${viewKey}`}
            style={[styles.animatedView, bodyStyle, style]}
        >
            <View
                onLayout={(e) => {
                    height.value = e.nativeEvent.layout.height;
                }}
                style={styles.wrapper}
            >
                {children}
            </View>
        </Animated.View>
    );
});

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
    },
    animatedView: {
        width: '100%',
        overflow: 'hidden',
    },
});
