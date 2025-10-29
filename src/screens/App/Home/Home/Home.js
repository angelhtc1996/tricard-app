import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, StatusBar, NativeModules} from 'react-native';

import {useNavigation, useIsFocused} from '@react-navigation/native';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import HomeBanners from 'components/App/Screens/Home/HomeBanners/HomeBanners';

import {resetWithdrawalState} from 'store/modules/withdrawal';
import Products from 'components/App/Screens/Home/Products/Products';

const {ISReactModule} = NativeModules;

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const isFocused = useIsFocused();

  const [showLoader, setShowLoader] = useState(false);
  const [alertData, setAlertData] = useState(null);

  useEffect(() => {
    if (isFocused) {
      ISReactModule.trackAction('App - Tricard Homepage');

      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: true});

      getDataHome();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const getDataHome = () => {
    try {
      dispatch(resetWithdrawalState());
    } catch (error) {
      console.log('Error', error);
      setShowLoader(false);
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={'Aceptar'}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <View style={styles.banners}>
        <HomeBanners />
      </View>

      <View style={styles.cardInfoContainer}>
        <Products
          onLoader={() => setShowLoader(true)}
          loaderCancel={() => setShowLoader(false)}
          openPage={(page, params) => goToPage(page, params)}
        />
      </View>
    </View>
  );
};

export default HomeScreen;
