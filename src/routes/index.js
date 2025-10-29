import React, {useEffect, useState} from 'react';

import {useReduxSelector, useReduxDispatch} from 'store';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Snackbar from 'react-native-snackbar';
import UserInactivity from 'react-native-user-inactivity';
import NetInfo from '@react-native-community/netinfo';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Rooted from 'components/App/Screens/Rooted/Rooted';
import Updater from 'components/App/Screens/Updater/Updater';

import {setNetworkStatus} from 'store/modules/network';
import {setAppIsLoading} from 'store/modules/app';
import {clearToken} from 'store/modules/auth';
import {signOut} from 'services/TRICOT/TRICOR067';

import {RED, WHITE} from 'utils/colors';

import SplashScreen from 'screens/Main/Splash/Splash';

import AuthStack from './AuthStack';
import AppStack from './AppStack';

import {getDeviceIsRoot} from 'utils/utils/getDeviceIsRoot';
import {checkAppUpdate} from 'utils/utils/checkAppUpdate';
import CONFIG from 'utils/config';

const Stack = createStackNavigator();

const Navigator = () => {
  const dispatch = useReduxDispatch();

  const credentials = useReduxSelector(state =>
    state.authentication ? state.authentication.credentials : null,
  );
  const accessToken = useReduxSelector(state =>
    state.authentication ? state.authentication.accessToken : null,
  );
  const authToken = useReduxSelector(state =>
    state.authentication ? state.authentication.token : null,
  );
  const isNetworkConnected = useReduxSelector(state =>
    state.network ? state.network.isConnected : null,
  );
  const isLoading = useReduxSelector(state =>
    state.app ? state.app.isLoading : false,
  );

  const {t} = useTranslation();

  const [active, setActive] = useState(true);
  const [alertData, setAlertData] = useState(null);
  const [isDeviceRoot, setIsDeviceRoot] = useState(false);
  const [needsUpdate, setNeedsUpdate] = useState(false);
  const [updateUrl, setUpdateUrl] = useState('');

  useEffect(() => {
    dispatch(setAppIsLoading());
  }, []);

  useEffect(() => {
    const getInfoDevice = async () => {
      const version = await checkAppUpdate();
      setNeedsUpdate(version.needsUpdate);
      setUpdateUrl(version.url);
      const data = await getDeviceIsRoot();
      setIsDeviceRoot(data.isDeviceRoot);
    };
    getInfoDevice();
  }, []);

  useEffect(() => {
    const monitorUnsubscribe = NetInfo.addEventListener(state => {
      const payload = {
        isConnected: state.isConnected,
        type: state.type ? state.type : null,
      };
      dispatch(setNetworkStatus(payload));
    });

    return () => {
      monitorUnsubscribe();
    };
  }, []);

  useEffect(() => {
    if (
      isNetworkConnected !== undefined &&
      isNetworkConnected !== null &&
      !isNetworkConnected
    ) {
      Snackbar.show({
        text: `${t('no_network')}`,
        duration: Snackbar.LENGTH_INDEFINITE,
        backgroundColor: RED,
        textColor: WHITE,
      });
    } else {
      Snackbar.dismiss();
    }
  }, [isNetworkConnected]);

  useEffect(() => {
    if (authToken != null && !active) {
      setAlertData({
        title: t('inactivity.title'),
        summary: t('inactivity.message'),
        show: true,
      });
    }
  }, [active]);

  return (
    <SafeAreaProvider>
      <InfoAlert
        data={alertData}
        confirmText={'Aceptar'}
        onConfirm={async () => {
          const params = {
            rut: credentials.rut,
            token: authToken,
            access_token: accessToken,
          };
          try {
            await signOut(params, dispatch);
            dispatch(clearToken());
          } catch (error) {
            dispatch(clearToken());
          }
          setAlertData({title: '', summary: '', show: false});
        }}
      />
      {needsUpdate && <Updater url={updateUrl} />}
      {isDeviceRoot && <Rooted />}
      {!needsUpdate && !isDeviceRoot && (
        <NavigationContainer initialRouteName="Splash">
          {isLoading && (
            <Stack.Navigator>
              <Stack.Screen
                name="Splash"
                component={SplashScreen}
                options={{
                  headerShown: false,
                  animationEnabled: false,
                }}
              />
            </Stack.Navigator>
          )}
          {!isLoading && authToken === null && <AuthStack />}
          {!isLoading && authToken !== null && (
            <UserInactivity
              isActive={active}
              timeForInactivity={CONFIG.INACTIVETIME}
              onAction={isActive => {
                setActive(isActive);
              }}>
              <AppStack />
            </UserInactivity>
          )}
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
};

export default Navigator;
