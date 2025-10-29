import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Text} from 'react-native';

const HeaderTitle = props => <Text style={styles.title}>{props.title}</Text>;

HeaderTitle.propTypes = {
  title: PropTypes.string,
};

export default HeaderTitle;
