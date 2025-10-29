import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, Text, Pressable, Image, Platform} from 'react-native';

import {setupDocumentDetail} from 'store/modules/customer/customer.actions';

import DocumentIcon from 'assets/images/sidebar_search.webp';
import {dateFormat} from 'utils/utils/dateFormat';
import {downloadFileAsBlob} from 'utils/utils/downloadFileAsBlob';

const PdfItem = props => {
  const dispatch = useReduxDispatch();

  const getPdfDocument = async () => {
    if (props.item && props.item.electronicCode && props.item.date) {
      try {
        props.onLoading(true);
        const params = {
          folio: props.item.electronicCode,
          date: props.item.date,
        };
        const content = await dispatch(setupDocumentDetail(params)).unwrap();
        props.onLoading(false);
        props.onDocument(content);
      } catch (e) {
        props.onLoading(false);
        props.onError();
      }
    } else if (props.item && props.item.documentUrl) {
      if (Platform.OS === 'ios') {
        props.onDocument(props.item.documentUrl);
      } else {
        try {
          props.onLoading(true);
          const blob = await downloadFileAsBlob(props.item.documentUrl);
          props.onLoading(false);
          props.onDocument(blob);
        } catch (e) {
          console.error('error to get a blob document ' + e);
          props.onLoading(false);
          props.onDocument(null);
          props.onError();
        }
      }
    } else {
      props.onError();
    }
  };

  const getPdfName = () => {
    if (props.item.description) {
      return props.item.description;
    } else if (props.item.monthName && props.item.year) {
      return props.item.monthName + ' ' + props.item.year;
    } else {
      return props.item.type;
    }
  };

  return (
    <View style={[styles.itemContainer, styles.cardMode]}>
      {props.mode === 1 && (
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>{getPdfName()}</Text>
          <Text style={styles.billingText}>{dateFormat(props.item.date)}</Text>
        </View>
      )}

      {props.mode === 0 && (
        <>
          <Text style={styles.listText}>{getPdfName()}</Text>
          <Text style={styles.billingText}>
            {dateFormat(props.item.billingDate)}
          </Text>
        </>
      )}

      <Pressable
        testID="getDocumentBtn"
        onPress={getPdfDocument}
        style={styles.iconContainer}>
        <Image source={DocumentIcon} style={styles.pdfIcon} />
      </Pressable>
    </View>
  );
};

PdfItem.propTypes = {
  mode: PropTypes.number,
  item: PropTypes.object.isRequired,
  onDocument: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
  onLoading: PropTypes.func.isRequired,
};

export default PdfItem;
