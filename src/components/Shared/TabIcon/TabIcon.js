import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Image} from 'react-native';

const TabIcon = props => (
  <Image testID="icon" source={props.icon} style={styles.icon} />
);

TabIcon.propTypes = {
  icon: PropTypes.number,
};

export default TabIcon;
