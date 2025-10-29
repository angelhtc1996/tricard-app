import React from 'react';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {StyleSheet} from 'react-native';
import PropTypes from 'prop-types';

import PinTricot from 'assets/images/pin-tricot.png';

const MapScreen = props => {
  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      customMapStyle={[]}
      showsUserLocation={false}
      showsMyLocationButton={false}
      zoomEnabled={true}
      style={styles.map}
      initialRegion={{
        latitude: props.lat,
        longitude: props.lng,
        latitudeDelta: 0.025,
        longitudeDelta: 0.025,
      }}>
      <Marker
        key={1}
        coordinate={{latitude: props.lat, longitude: props.lng}}
        image={PinTricot}
      />
    </MapView>
  );
};
const styles = StyleSheet.create({
  map: {
    // flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

MapScreen.propTypes = {
  lat: PropTypes.number.isRequired,
  lng: PropTypes.number.isRequired,
};

export default MapScreen;
