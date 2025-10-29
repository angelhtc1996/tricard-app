import React from 'react';
import {
  Placeholder,
  PlaceholderMedia,
  PlaceholderLine,
  Fade,
} from 'rn-placeholder';
import {View} from 'react-native';
import styles from './styles';

const CardPlaceholder = () => {
  return (
    <View style={styles.container}>
      <Placeholder Animation={Fade} Left={PlaceholderMedia}>
        <PlaceholderLine width={20} />
        <PlaceholderLine width={50} />
      </Placeholder>
      <Placeholder>
        <PlaceholderLine />
      </Placeholder>
    </View>
  );
};

export default CardPlaceholder;
