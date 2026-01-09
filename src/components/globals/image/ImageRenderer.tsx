import { FasterImageView } from '@candlefinance/faster-image';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import GeneratedImages from '../../../assets/GeneratedImages';

interface Props {
    source?: string | number;
    hideLoadingIndicator?: boolean;
    style?: any;
    resizeMode?: any;
    testID?: string;
    onLoad?: () => void;
    onError?: () => void;
}

interface State {
    loaded: boolean;
}

export default class ImageRenderer extends React.PureComponent<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            loaded: false,
        };
    }

    onLoad = () => {
        this.setState({
            loaded: true,
        });
        this.props.onLoad?.();
    };

    onError = () => {
        this.setState({
            loaded: true,
        });
        this.props.onError?.();
    };

    renderImageWithPlaceholder = (source: any) => {
        const { style, hideLoadingIndicator, ...rest } = this.props;

        const isStaticSource = typeof source === 'number';
        return (
            <View style={[{ overflow: 'hidden' }, style]}>
                {!isStaticSource ? (
                    <FasterImageView
                        {...rest}
                        source={{
                            url: source?.uri ?? '',
                            resizeMode: rest.resizeMode ?? 'contain',
                            cachePolicy: 'memoryAndDisc',
                            showActivityIndicator:
                                !hideLoadingIndicator || true,
                        }}
                        onSuccess={this.onLoad}
                        onError={this.onError}
                        style={[styles.image]}
                    />
                ) : (
                    <Image
                        resizeMode={'contain'}
                        {...rest}
                        source={source}
                        style={[styles.image, style]}
                    />
                )}
            </View>
        );
    };

    render() {
        const { source } = this.props;
        let _source: any;
        if (source) {
            if (typeof source === 'string' && source.startsWith('http')) {
                _source = {
                    uri: source,
                };
            } else {
                _source = source;
            }
        } else {
            _source = GeneratedImages.adaptive_app_icon;
        }

        return this.renderImageWithPlaceholder(_source);
    }
}

const styles = StyleSheet.create({
    image: {
        flex: 1,
        width: '100%',
    },
    backgroundLoading: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
