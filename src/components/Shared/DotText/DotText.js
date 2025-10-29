import React from 'react';
import {View, Text} from 'react-native';

import styles from './styles';

const DotText = props => {
  const {times, color} = props;

  return (
    <View style={styles.dotContainer}>
      {Array(times)
        .fill()
        .map((_value, index) => (
          <Text key={index} style={[styles.dot, styles[color]]}></Text>
        ))}
    </View>
  );
};

export default DotText;
