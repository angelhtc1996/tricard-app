import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {View, Text, Dimensions} from 'react-native';

export const {width} = Dimensions.get('window');

const WithdrawalsStepper = props => {
  const [opt, setOpt] = useState([]);

  useEffect(() => {
    buildOptions();
  }, [props]);

  const buildOptions = () => {
    if (
      props.steps != null &&
      typeof props.steps === 'number' &&
      props.currentStep != null &&
      typeof props.currentStep === 'number'
    ) {
      let array = [];
      for (let i = 0; i < props.steps; i++) {
        array.push({
          index: i,
          text: i + 1,
          active: props.currentStep === i + 1 ? true : false,
        });
      }
      setOpt(array);
    }
  };

  const renderOptions = () => {
    return (
      <View style={styles.itemContainer}>
        {opt.map((item, i) => (
          <React.Fragment key={i}>
            {i !== 0 && <View style={styles.divider} />}
            <View
              style={[
                styles.stepperContainer,
                item.active ? styles.active : styles.disabled,
              ]}>
              <Text style={styles.text}>{item.text}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    );
  };

  return <View>{renderOptions()}</View>;
};

WithdrawalsStepper.propTypes = {
  steps: PropTypes.number,
};

export default WithdrawalsStepper;
