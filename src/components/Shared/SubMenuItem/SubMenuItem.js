import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {Pressable, View, Text, Image} from 'react-native';

import ArrowImage from 'assets/images/arrow-right.webp';
import Icon0 from 'assets/images/payments.webp';
import Icon1 from 'assets/images/sidebar_document.webp';
import Icon2 from 'assets/images/sidebar_search.webp';
import Icon3 from 'assets/images/sidebar_shield.webp';
import Icon4 from 'assets/images/personal.webp';
import Icon5 from 'assets/images/commercial.webp';
import Icon6 from 'assets/images/password.webp';
import Icon7 from 'assets/images/email0.webp';
import Icon8 from 'assets/images/phone0.webp';
import Icon9 from 'assets/images/dollar-2.png';
import Icon10 from 'assets/images/dollar.png';

const icons = [
  Icon0,
  Icon1,
  Icon2,
  Icon3,
  Icon4,
  Icon5,
  Icon6,
  Icon7,
  Icon8,
  Icon9,
  Icon10,
];

const SubMenuItem = props => {
  const getImage = () => {
    if (props.icon != null) {
      return icons[props.icon];
    }
    return Icon0;
  };

  return (
    <Pressable style={styles.mainContainer} onPress={() => props.onPress()}>
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          {props.icon != null && (
            <Image source={getImage()} style={styles.iconImage} />
          )}
          <Text style={styles.text}>{props.name ? props.name : ''}</Text>
        </View>
        <Image source={ArrowImage} style={styles.icon} />
      </View>
      {props.description && (
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>{props.description}</Text>
        </View>
      )}
    </Pressable>
  );
};

SubMenuItem.propTypes = {
  icon: PropTypes.number,
  name: PropTypes.string,
  description: PropTypes.string,
  onPress: PropTypes.func,
};

export default SubMenuItem;
