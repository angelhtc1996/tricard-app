import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, Text, Pressable, Image} from 'react-native';

import {setupDocumentFolio} from 'store/modules/customer/customer.actions';

import DocumentIcon from 'assets/images/sidebar_search.webp';
import {currencyFormat} from 'utils/utils/currencyFormat';
import {dateFormat} from 'utils/utils/dateFormat';

const TicketItem = props => {
  const dispatch = useReduxDispatch();

  const getPdfDocument = async () => {
    if (props != null && props.item != null && props.item.folio != null) {
      try {
        props.onLoading(true);
        const response = await dispatch(
          setupDocumentFolio(props.item.folio),
        ).unwrap();
        props.onLoading(false);
        if (response !== null && response.content !== '') {
          props.setFolio(props.item.folio);
          props.onDocument(response.content);
        } else {
          props.onError();
        }
      } catch (e) {
        props.onError();
      }
    } else {
      props.onError();
    }
  };

  return (
    <View style={[styles.itemContainer, styles.card]}>
      {props.item && (
        <>
          <View style={styles.folioContainer}>
            <Text style={styles.title}>
              {props.item.folio ? props.item.folio : ''}
            </Text>
            <Text style={styles.subheading}>
              {props.item.branchDescription &&
              props.item.branchDescription !== 'null'
                ? props.item.branchDescription
                : ''}
            </Text>
          </View>

          <View>
            <Text style={styles.title}>
              {props.item.totalAmount
                ? currencyFormat(props.item.totalAmount)
                : ''}
            </Text>
            <Text style={styles.subheading}>
              {props.item.processDate ? dateFormat(props.item.processDate) : ''}
            </Text>
          </View>

          <Pressable
            testID="getPDF"
            onPress={getPdfDocument}
            style={styles.iconContainer}>
            <Image source={DocumentIcon} style={styles.pdfIcon} />
          </Pressable>
        </>
      )}
    </View>
  );
};

TicketItem.propTypes = {
  item: PropTypes.object.isRequired,
  onDocument: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
  setFolio: PropTypes.func,
  onLoading: PropTypes.func.isRequired,
};

export default TicketItem;
