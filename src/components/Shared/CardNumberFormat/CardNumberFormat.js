import React from 'react';
import DotText from 'components/Shared/DotText/DotText';
import {View, Text} from 'react-native';
import styles from './styles';

const CardNumberFormat = props => {
  const {value, color} = props;
  const lastDigits = value.substring(value.length - 4, value.length);

  return (
    <View style={{flexDirection: 'row'}}>
      <DotText times={4} color={color} />
      <DotText times={4} color={color} />
      <DotText times={4} color={color} />
      <Text style={[styles.digits, {color}]}>{lastDigits}</Text>
    </View>
  );
};

export default CardNumberFormat;
