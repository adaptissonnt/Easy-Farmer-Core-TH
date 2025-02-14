import React from 'react';
import {
    ActivityIndicator,
    Image,
    ImageURISource,
    StyleSheet,
    View,
} from 'react-native';
import FastImage, { type ResizeMode } from 'react-native-fast-image';
import GeneratedImages from '../../../assets/GeneratedImages';

interface Props {
    source?: string | number;
    hideLoadingIndicator?: boolean;
    style?: any;
    resizeMode?: ResizeMode;
    defaultSource?: number | ImageURISource | undefined;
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
    };

    onError = () => {
        this.setState({
            loaded: true,
        });
    };

    renderImageWithPlaceholder = (source: any) => {
        const { style, hideLoadingIndicator, ...rest } = this.props;
        const { loaded } = this.state;

        const isStaticSource = typeof source === 'number';

        return (
            <View style={style}>
                {!loaded && !hideLoadingIndicator && !isStaticSource ? (
                    <View style={styles.backgroundLoading}>
                        <ActivityIndicator
                            animating
                            size={'large'}
                            color={'gray'}
                        />
                    </View>
                ) : null}
                {!isStaticSource ? (
                    <FastImage
                        resizeMode={'contain'}
                        {...rest}
                        source={source}
                        style={[styles.image, style]}
                        onLoad={this.onLoad}
                        onError={this.onError}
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
                    priority: FastImage.priority.normal,
                };
            } else {
                _source = source;
            }
        } else {
            _source = GeneratedImages.appicon;
        }

        return this.renderImageWithPlaceholder(_source);
    }
}

const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
    },
    backgroundLoading: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
