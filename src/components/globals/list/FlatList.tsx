import React, { useCallback, useRef } from 'react';
import {
    ActivityIndicator,
    FlatList,
    type FlatListProps,
    StyleSheet,
    View,
} from 'react-native';
import TextPrimary from '../text/TextPrimary';
import { theme, colorPalettes } from '../../../theme';
import { useTranslation } from 'react-i18next';

interface IProps extends FlatListProps<any> {
    emptyText?: string;
    separatorType?: 'space' | 'line';
    separatorSize?: number;
    isLoadMore?: boolean;
    isLoading?: boolean;
}

const Separator = React.memo((props: any) => {
    const { style } = props;
    return <View style={style} />;
});

const LineSeparator = React.memo((props: any) => {
    const { style } = props;
    return <View style={[styles.lineSeparator, style]} />;
});

const MyFlatList = React.memo((props: IProps) => {
    const { separatorType, isLoading, isLoadMore, emptyText, separatorSize } =
        props;
    const _list = useRef<FlatList>();
    const { t } = useTranslation();

    const renderEmpty = useCallback(() => {
        const text = emptyText ? emptyText : t('listEmpty');
        return (
            <View style={styles.emptyContainer}>
                <TextPrimary style={styles.label}>{text}</TextPrimary>
            </View>
        );
    }, [emptyText, t]);

    const renderLoadMore = useCallback(() => {
        if (isLoadMore) {
            return (
                <View style={styles.viewCenter}>
                    <ActivityIndicator
                        animating
                        size={'large'}
                        color={theme.color.primary}
                    />
                </View>
            );
        }

        return null;
    }, [isLoadMore]);

    const renderSeparator = useCallback(() => {
        switch (separatorType) {
            case 'line':
                return (
                    <LineSeparator
                        style={{
                            height: props.horizontal ? 0 : separatorSize,
                            width: props.horizontal ? separatorSize : 0,
                        }}
                    />
                );
            case 'space':
                return (
                    <Separator
                        style={{
                            marginTop: props.horizontal ? 0 : separatorSize,
                            marginRight: props.horizontal ? separatorSize : 0,
                        }}
                    />
                );
            default:
                return null;
        }
    }, [separatorType, separatorSize, props.horizontal]);

    if (isLoading) {
        return (
            <View style={styles.viewCenter}>
                <ActivityIndicator
                    animating
                    size={'large'}
                    color={theme.color.primary}
                />
            </View>
        );
    }
    return (
        <FlatList
            style={{ width: '100%' }}
            contentContainerStyle={styles.contentContainer}
            ListEmptyComponent={renderEmpty}
            ItemSeparatorComponent={renderSeparator}
            ListFooterComponent={renderLoadMore}
            initialNumToRender={5}
            onEndReachedThreshold={0.6}
            extraData={isLoadMore}
            {...props}
            ref={(ref: FlatList) => (_list.current = ref)}
        />
    );
});

const styles = StyleSheet.create({
    contentContainer: {
        paddingHorizontal: theme.spacing.large,
        paddingVertical: theme.spacing.large,
        backgroundColor: theme.color.background,
    },
    lineSeparator: {
        height: 1,
        backgroundColor: colorPalettes.neutral['80'],
    },
    emptyContainer: {
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.large,
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        color: theme.color.onSurfaceVariant,
    },
    viewCenter: {
        width: '100%',
        paddingHorizontal: theme.spacing.medium,
        paddingVertical: theme.spacing.medium,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default MyFlatList;
