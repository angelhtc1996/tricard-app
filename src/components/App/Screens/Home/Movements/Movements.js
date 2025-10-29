import React from 'react';
import {useReduxSelector} from 'store';
import PropTypes from 'prop-types';
import {View, Text, Pressable, Image} from 'react-native';

import {currencyFormat} from 'utils/utils/currencyFormat';
import HomeDivider from '../HomeDivider/HomeDivider';

import styles from './styles';
import InIcon from 'assets/images/in.webp';
import OutIcon from 'assets/images/out.webp';
import {isPrepaid} from 'utils/utils/productType';

const Movements = props => {
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  const {movements, movementTitle, moreTitle, openPage} = props;

  const getIcon = item => {
    if (item) {
      if (item.type === 'Credito' || item.type === 'Crédito') {
        return isPrepaid(productSelected.productCode) ? InIcon : OutIcon;
      } else if (item.type === 'Debito' || item.type === 'Débito') {
        return isPrepaid(productSelected.productCode) ? OutIcon : InIcon;
      }
    }
    return OutIcon;
  };

  return (
    <View style={styles.section9}>
      <Text style={styles.lastTitle}>{movementTitle}</Text>
      <HomeDivider />
      <View style={styles.movementsContainer}>
        {movements.map((item, index) => {
          return (
            <View key={index}>
              <View style={styles.movementItem}>
                <Text style={styles.movementName} numberOfLines={2}>
                  {item.description}
                </Text>
                <View style={[styles.amountContainer]}>
                  <Text style={styles.movementAmount}>
                    {currencyFormat(item.amount)}
                  </Text>
                </View>
                <View style={styles.iconContainer}>
                  <Image source={getIcon(item)} style={styles.icon} />
                </View>
              </View>
              <HomeDivider />
            </View>
          );
        })}
      </View>
      <Pressable
        onPress={() => openPage()}
        testID="btn"
        style={styles.btnMoreContainer}>
        <Text style={styles.btnMore}>{moreTitle}</Text>
      </Pressable>
    </View>
  );
};

Movements.propTypes = {
  movementTitle: PropTypes.string,
  movements: PropTypes.array.isRequired,
  openPage: PropTypes.func,
  moreTitle: PropTypes.string,
};

export default Movements;
