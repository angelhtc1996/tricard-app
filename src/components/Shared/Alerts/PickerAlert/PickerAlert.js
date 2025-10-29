import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Modal, View, Text, Pressable, FlatList} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Button from 'components/Shared/Buttons/Button/Button';

import CONFIG from 'utils/config';

const PickerAlert = props => {
  const {t} = useTranslation();

  const [pickerOptions, setPickerOptions] = useState([]);

  useEffect(() => {
    if (props && props.data && props.data.values) {
      const values = props.data.values;
      setPickerOptions(values);
    }
  }, [props]);

  const renderItem = ({item}) => (
    <Pressable
      testID={`item-${item.value}`}
      style={styles.item}
      onPress={() => props.onValue(item.value)}>
      <Text style={styles.optText}>{item.label}</Text>
    </Pressable>
  );

  return (
    <Modal
      animationType="none"
      transparent
      visible={props.data ? props.data.show : false}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.modalContainer}>
        <View style={styles.modalBody}>
          {props.data && (
            <View style={styles.content}>
              <Text style={styles.title}>
                {props.data.title ? props.data.title : ''}
              </Text>
              <Text style={styles.summary}>
                {props.data.summary ? props.data.summary : ''}
              </Text>
              <FlatList
                data={pickerOptions}
                renderItem={renderItem}
                keyExtractor={item => item.value.toString()}
                showsVerticalScrollIndicator
              />
            </View>
          )}

          <View style={styles.footer}>
            <View style={styles.dividerGray} />
            <View style={styles.btnContainer}>
              <Button
                onPress={() => props.onCancel()}
                text={props.cancelText ? props.cancelText : t('cancel')}
                variant={'secondary'}
                state={CONFIG.BTNSTATE[0]}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

PickerAlert.propTypes = {
  data: PropTypes.object,
  cancelText: PropTypes.string,
  onCancel: PropTypes.func.isRequired,
};

export default PickerAlert;
