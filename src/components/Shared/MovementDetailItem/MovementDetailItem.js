import React from 'react';
import {View, Text} from 'react-native';
import {currencyFormat} from 'utils/utils/currencyFormat';
import styles from './styles';
import moment from 'moment';
import 'moment/locale/es';
moment.locale('es');

const MovementDetailItem = props => {
  const {date, branchName, amount} = props.item;
  const index = props.index;
  return (
    <View style={[styles.itemContainer, index === 0 && styles.borderTop]}>
      <View style={styles.date}>
        <Text style={styles.day}>{moment(date).format('DD')}</Text>
        <Text style={styles.month}>{moment(date).format('MMM')}</Text>
      </View>
      <Text style={styles.description} numberOfLines={1}>
        {branchName}
      </Text>
      <Text style={styles.amount} numberOfLines={1}>
        {currencyFormat(amount)}
      </Text>
    </View>
  );
};

export default MovementDetailItem;
