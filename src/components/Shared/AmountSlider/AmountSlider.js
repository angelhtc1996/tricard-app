import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View} from 'react-native';

const AmountSlider = props => {
  const getProgress = () => {
    if (props.data) {
      let progress = 0;
      if (props.data >= 0 && props.data <= 100) {
        progress = props.data;
      } else if (props.data > 100) {
        progress = 100;
      }
      return {
        ...styles.progress,
        width: `${progress}%`,
      };
    }
    return styles.progress;
  };

  return (
    <View style={styles.sliderContainer}>
      <View testID="amountSlider" style={getProgress()} />
    </View>
  );
};

AmountSlider.propTypes = {
  data: PropTypes.number,
};

export default AmountSlider;
