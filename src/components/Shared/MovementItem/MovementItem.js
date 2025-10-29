import React from 'react';
import PropTypes from 'prop-types';
import {useReduxSelector} from 'store';
import styles from './styles';

import {View, Text, Image} from 'react-native';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {movementDateForm} from 'utils/utils/movementDateForm';

import InIcon from 'assets/images/in.webp';
import OutIcon from 'assets/images/out.webp';
import {isPrepaid} from 'utils/utils/productType';

const MovementItem = props => {
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  const getIcon = () => {
    if (props.type) {
      if (props.type === 'Credito' || props.type === 'Crédito') {
        return isPrepaid(productSelected.productCode) ? InIcon : OutIcon;
      } else if (props.type === 'Debito' || props.type === 'Débito') {
        return isPrepaid(productSelected.productCode) ? OutIcon : InIcon;
      }
    }
    return isPrepaid(productSelected.productCode) ? InIcon : OutIcon;
  };

  return (
    <View style={styles.card}>
      <View style={[styles.infoContainer]}>
        <Text style={styles.name}>{props.name}</Text>
        <Text style={styles.date}>{movementDateForm(props.date)}</Text>
      </View>
      <View style={[styles.amountContainer]}>
        <Text style={styles.amount} adjustsFontSizeToFit numberOfLines={1}>
          {currencyFormat(props.amount)}
        </Text>
      </View>
      <View style={styles.iconContainer}>
        {props.mode === 1 && <Image source={getIcon()} style={styles.icon} />}
        {props.quota && (
          <Text adjustsFontSizeToFit numberOfLines={1} style={styles.date}>
            Cuota {props.quota}
          </Text>
        )}
      </View>
    </View>
  );
};

MovementItem.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string,
  date: PropTypes.string,
  quota: PropTypes.string,
  amount: PropTypes.number,
  mode: PropTypes.number,
};

export default MovementItem;
