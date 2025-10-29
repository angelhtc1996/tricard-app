import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';

import {useRoute} from '@react-navigation/native';

import MapScreen from 'components/Shared/MapScreen/MapScreen';
import styles from './styles';

const BranchesMap = () => {
  const route = useRoute();

  const [lat, setLat] = useState(0);
  const [lng, setLng] = useState(0);
  const [branch, setBranch] = useState({});

  useEffect(() => {
    if (route != null && route.params != null && route.params.branch != null) {
      setBranch(route.params.branch);
      const latLng = route.params.branch.latLng.split(',');
      setLat(Number(latLng[0].trim()));
      setLng(Number(latLng[1].trim()));
    }
  }, []);

  return (
    <View style={styles.mapContainer}>
      {lat !== 0 && lng !== 0 && <MapScreen lat={lat} lng={lng} />}

      <View style={styles.mapContainerInfo}>
        <View style={{flex: 1}}>
          <Text style={styles.infoText}>{branch.name}</Text>
          <Text style={styles.infoText}>{branch.address}</Text>
        </View>
        <View style={{flex: 1}}>
          <Text style={[styles.infoText, styles.alignRight]}>
            {branch.days}
          </Text>
          <Text style={[styles.infoText, styles.alignRight]}>
            {branch.schedule}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BranchesMap;
