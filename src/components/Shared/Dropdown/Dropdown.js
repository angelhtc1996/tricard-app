import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Image, Text, Pressable} from 'react-native';

import PickerAlert from 'components/Shared/Alerts/PickerAlert/PickerAlert';

import {validateArray} from 'utils/utils/validateArray';

import DownIcon from 'assets/images/arrow-down-back.webp';

const Dropdown = props => {
  const [text, setText] = useState('');
  const [alertData, setAlertData] = useState({
    title: '',
    summary: '',
    values: [],
    show: false,
  });

  useEffect(() => {
    const vals = props.values;
    const indexValue = props.defaultIndexValue;
    if (validateArray(vals) && indexValue != null) {
      const item = vals.find(
        val => parseInt(val.value) === parseInt(indexValue),
      );
      if (item != null) {
        const defaultText = item.label;
        setText(defaultText);
      }
    }
  }, [props.values]);

  const showPickerAlert = () => {
    setAlertData({
      title: props.title,
      summary: props.summary,
      values: props.values,
      show: true,
    });
  };

  const handlePickerChange = value => {
    const optionsArray = props.values;
    const indexValue = optionsArray.findIndex(item => item.value === value);
    if (indexValue !== -1) {
      setText(props.values[indexValue].label);
      props.onSelected(indexValue);
      setAlertData(null);
    }
  };

  return (
    <View>
      {alertData && alertData.show && (
        <PickerAlert
          data={alertData}
          onCancel={() => setAlertData(null)}
          onValue={value => handlePickerChange(value)}
        />
      )}

      <Pressable
        testID={props.testID}
        style={[styles.btn, styles.buttonRight]}
        activeOpacity={0.8}
        onPress={() => showPickerAlert()}>
        <Text style={styles.text}>{text}</Text>
        <Image
          source={props.icon ? props.icon : DownIcon}
          style={
            props.modeProfile ? styles.icon : [styles.icon, styles.iconRight]
          }
        />
      </Pressable>
    </View>
  );
};

Dropdown.propTypes = {
  defaultIndexValue: PropTypes.number,
  values: PropTypes.array,
  icon: PropTypes.number,
  onSelected: PropTypes.func,
};

export default Dropdown;
