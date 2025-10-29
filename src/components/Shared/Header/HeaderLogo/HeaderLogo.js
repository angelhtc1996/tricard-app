import React from 'react';
import styles from './styles';

import {Image} from 'react-native';

import Logo from 'assets/images/tricot-visa-512.webp';

const HeaderLogo = () => (
  <Image testID="headerLogo" source={Logo} style={styles.image} />
);

export default HeaderLogo;
