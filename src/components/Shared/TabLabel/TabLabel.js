import React from 'react';
import styles from './styles';

import {View, Text} from 'react-native';

const TabLabel = ({label, _focused, color}) => {
  const getLabelSplit = () => {
    return label.split(/ (.*)/);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, {color}]}>
        {getLabelSplit()[0] ? getLabelSplit()[0] : ''}
      </Text>
      <Text style={[styles.label, {color}]}>
        {getLabelSplit()[1] ? getLabelSplit()[1] : ''}
      </Text>
    </View>
  );
};

export default TabLabel;
