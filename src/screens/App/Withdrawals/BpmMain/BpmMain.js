import React, {useCallback, useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, StatusBar, NativeModules} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import SubMenuItem from 'components/Shared/SubMenuItem/SubMenuItem';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Loader from 'components/Shared/Loader/Loader';
import NoOptions from 'components/Shared/NoOptions/NoOptions';

import {setSuperMode} from 'store/modules/withdrawal';
import {
  setupFeseability,
  setupSuperFeseability,
} from 'store/modules/withdrawal/withdrawal.actions';

const {ISReactModule} = NativeModules;

const BpmMainScreen = () => {
  const {t} = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [alertData, setAlertData] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(false);

  const options = [
    {
      name: 'withdrawal',
      page: 'BpmStep1',
      superMode: false,
      icon: 9,
      description: t('withdrawals.main.description-withdrawal'),
    },
    {
      name: 'super_withdrawal',
      page: 'BpmStep1',
      superMode: true,
      icon: 10,
      description: t('withdrawals.main.description-super-withdrawal'),
    },
  ];

  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const isSuperModeAvailable = useReduxSelector(
    state => state.withdrawal.isSuperModeAvailable,
  );

  const handleError = e => {
    const parseError = e.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      setError(t(parseError[1]));
    } else {
      setError(error);
    }
  };

  useEffect(() => {
    const setFeseability = async () => {
      try {
        setIsLoading(true);
        await dispatch(setupFeseability()).unwrap();
        const response = await dispatch(setupSuperFeseability()).unwrap();
        setIsLoading(false);
        if (!response) {
          dispatch(setSuperMode(false));
          navigation.navigate('BpmStep1');
        }
      } catch (e) {
        setIsLoading(false);
        setHasError(true);
        handleError(e.message);
      }
    };
    setFeseability();
  }, []);

  useEffect(() => {
    ISReactModule.trackAction('App - Solicitud de Avance');
  }, []);

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});
    }, []),
  );

  const handleOption = (page, superMode) => {
    dispatch(setSuperMode(superMode));
    navigation.navigate(page);
  };

  const renderOptions = () => {
    return options
      .filter(
        item => !item.superMode || (item.superMode && isSuperModeAvailable),
      )
      .map((item, index) => (
        <SubMenuItem
          key={index}
          name={t(`withdrawals.main.${item.name}`)}
          icon={item.icon}
          description={item.description}
          onPress={() => handleOption(item.page, item.superMode)}
        />
      ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      {isLoading && <Loader show={isLoading} />}
      <HeaderDivider />
      {hasError && (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <NoOptions text={error} />
        </View>
      )}

      {!isLoading && !hasError && (
        <View style={styles.optionsContainer}>{renderOptions()}</View>
      )}

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />
    </SafeAreaView>
  );
};

export default BpmMainScreen;
