import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Text, TouchableOpacity, Image} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import PinImage from 'assets/images/pin.webp';

const BranchItem = ({item, viewMap}) => {
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{item.commune}</Text>
      <View style={styles.card}>
        {item.branches.map((branch, index) => {
          return (
            <View style={{flex: 1, flexDirection: 'row'}} key={index}>
              <View style={styles.section}>
                <Text style={styles.summary} testID={`name-${index}`}>
                  {branch.name}
                </Text>
                <Text style={styles.summary}>
                  {branch.address}, {branch.region}
                </Text>
                <TouchableOpacity
                  testID={`viewOnMap-${branch.name}`}
                  style={styles.mapLink}
                  onPress={() => viewMap(branch)}>
                  <Text style={[styles.summary, styles.link]}>
                    {t('branches.map_view')}
                  </Text>
                  <Image source={PinImage} style={styles.pin} />
                </TouchableOpacity>
              </View>
              <View style={[styles.section, styles.sectionDate]}>
                <Text style={[styles.summary, styles.textTime]}>
                  {branch.days}
                </Text>
                <Text style={[styles.summary, styles.textTime]}>
                  {branch.schedule}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

BranchItem.propTypes = {
  item: PropTypes.object.isRequired,
  viewMap: PropTypes.func,
};

export default BranchItem;
