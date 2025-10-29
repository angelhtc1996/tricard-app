import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Text,
  StatusBar,
  Switch,
  ScrollView,
  NativeModules,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import NoOptions from 'components/Shared/NoOptions/NoOptions';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {setNegativeRecords} from 'services/TRICOT/TRICOR039';
import {getNegativeRecords} from 'services/TRICOT/TRICOR038';
import {setCreditCardStatus} from 'services/TRICOT/TRICOR048';

import {setupCustomer} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';
import {GRAY_0, GREEN, WHITE} from 'utils/colors';

const {ISReactModule} = NativeModules;

import VALUES from 'utils/values';
import Plastic from 'components/App/Screens/Home/Plastic/Plastic';

const LockCardScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();

  const customer = useReduxSelector(state => state.customer.data);

  const {rut} = useReduxSelector(state => state.authentication.credentials);
  const token = useReduxSelector(state => state.authentication.token);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );
  const {productCode, entityCode} = productSelected;

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [showNoOption, setShowNoOption] = useState(false);

  const [isCardEnabled, setIsCardEnabled] = useState(true);
  const [isNatEnabled, setIsNatEnabled] = useState(true);
  const [isPreEnabled, setIsPreEnabled] = useState(true);
  const [isIntEnabled, setIsIntEnabled] = useState(true);

  useEffect(() => {
    ISReactModule.trackAction('App - Bloqueo por Perdida');
    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: false});

    return () => {
      parent.setOptions({tabBarVisible: true});
    };
  }, []);

  useEffect(() => {
    loadDataCard();
  }, [customer]);

  const loadDataCard = () => {
    if (customer !== null) {
      if (
        customer.creditCardStatusCode === 0 ||
        customer.creditCardStatusCode === 22
      ) {
        setIsCardEnabled(customer.creditCardStatusCode === 0);
        getStates();
      } else {
        setShowNoOption(true);
      }
    }
  };

  const getStates = async () => {
    try {
      setShowLoader(true);
      const params = {
        rut,
        access_token,
        token,
        productCode,
        entityCode,
      };
      const response = await getNegativeRecords(params, dispatch);
      setShowLoader(false);
      setIsIntEnabled(true);
      setIsNatEnabled(true);
      setIsPreEnabled(true);
      if (validateArray(response)) {
        response.forEach(item => {
          if (item.code === '4') {
            setIsIntEnabled(false);
          }
          if (item.code === '3') {
            setIsNatEnabled(false);
          }

          if (item.code === '5') {
            setIsPreEnabled(false);
          }
        });
      }
    } catch (e) {
      setShowLoader(false);
      showAlertMessage('Error', VALUES.GET_NEGATIVE_RECORDS_ERROR);
    }
  };

  const changeCardQuotaState = async (state, type) => {
    try {
      const params = {
        rut,
        access_token,
        token,
        state,
        type,
        entityCode,
        productCode,
      };
      return await setNegativeRecords(params, dispatch);
    } catch (e) {
      setShowLoader(false);
      showAlertMessage('Error', VALUES.SET_GENERAL_CARD_LOCK_ERROR);
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const toggleCardStatus = async state => {
    try {
      setShowLoader(true);
      setIsCardEnabled(previousState => !previousState);
      const params = {
        rut,
        access_token,
        token,
        state,
        entityCode,
        productCode,
      };
      const response = await setCreditCardStatus(params, dispatch);
      if (response !== null) {
        await dispatch(setupCustomer()).unwrap();
      }
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      setIsCardEnabled(!state);
      showAlertMessage('Error', VALUES.SET_GENERAL_CARD_LOCK_ERROR);
    }
  };

  const toggleIntStatus = async state => {
    try {
      setShowLoader(true);
      setIsIntEnabled(state);
      await changeCardQuotaState(state, 4);
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      setIsIntEnabled(!state);
      showAlertMessage('Error', VALUES.SET_GENERAL_CARD_LOCK_ERROR);
    }
  };

  const toggleNatStatus = async state => {
    try {
      setShowLoader(true);
      setIsNatEnabled(previousState => !previousState);
      await changeCardQuotaState(state, 3);
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      showAlertMessage('Error', VALUES.SET_GENERAL_CARD_LOCK_ERROR);
    }
  };

  const togglePreStatus = async state => {
    try {
      setShowLoader(true);
      setIsPreEnabled(previousState => !previousState);
      await changeCardQuotaState(state, 5);
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      showAlertMessage('Error', VALUES.SET_GENERAL_CARD_LOCK_ERROR);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <HeaderDivider />

      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={'Aceptar'}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      {showNoOption && (
        <View style={styles.noOptionContainer}>
          <NoOptions text={t('lockCard.label_0')} />
        </View>
      )}

      {!showNoOption && (
        <ScrollView bounces={false}>
          <View style={styles.content}>
            <View style={styles.cardActive}>
              <Plastic
                displayBtnData={false}
                showExpiredDate={false}
                showCVV={false}
              />
            </View>
            <View style={styles.statusContainer}>
              <Text style={styles.stateText}>
                <Text style={styles.summary}>Estado de la tarjeta: </Text>
                <Text style={styles.subheader}>
                  {isCardEnabled
                    ? t('lockCard.active')
                    : t('lockCard.inactive')}
                </Text>
              </Text>
              <Switch
                testID="cardStatus"
                trackColor={{false: GRAY_0, true: GREEN}}
                ios_backgroundColor={GRAY_0}
                thumbColor={WHITE}
                onValueChange={toggleCardStatus}
                value={isCardEnabled}
              />
            </View>

            <HeaderDivider />
            <Text style={styles.title}>{t('lockCard.nationalTitle')}</Text>
            <View style={styles.statusContainer}>
              <Text style={styles.stateText}>
                <Text style={styles.summary}>
                  {t('lockCard.nationalSummary')}{' '}
                </Text>
                <Text style={styles.subheader}>
                  {!isCardEnabled || !isNatEnabled
                    ? t('lockCard.inactive')
                    : t('lockCard.active')}
                </Text>
              </Text>
              <Switch
                testID="natStatus"
                disabled={!isCardEnabled}
                trackColor={{false: GRAY_0, true: GREEN}}
                ios_backgroundColor={GRAY_0}
                thumbColor={WHITE}
                onValueChange={toggleNatStatus}
                value={!isCardEnabled ? isCardEnabled : isNatEnabled}
              />
            </View>
            <HeaderDivider />

            <Text style={styles.title}>{t('lockCard.preTitle')}</Text>
            <View style={styles.statusContainer}>
              <Text style={styles.stateText}>
                <Text style={styles.summary}>{t('lockCard.preSummary')} </Text>
                <Text style={styles.subheader}>
                  {!isCardEnabled || !isPreEnabled
                    ? t('lockCard.inactive')
                    : t('lockCard.active')}
                </Text>
              </Text>
              <Switch
                testID="preStatus"
                disabled={!isCardEnabled}
                trackColor={{false: GRAY_0, true: GREEN}}
                ios_backgroundColor={GRAY_0}
                thumbColor={WHITE}
                onValueChange={togglePreStatus}
                value={!isCardEnabled ? isCardEnabled : isPreEnabled}
              />
            </View>

            <HeaderDivider />

            <Text style={styles.title}>{t('lockCard.InternationalTitle')}</Text>
            <View style={styles.statusContainer}>
              <Text style={styles.stateText}>
                <Text style={styles.summary}>
                  {t('lockCard.InternationalSummary')}{' '}
                </Text>
                <Text style={styles.subheader}>
                  {!isCardEnabled || !isIntEnabled
                    ? t('lockCard.inactive')
                    : t('lockCard.active')}
                </Text>
              </Text>
              <Switch
                testID="intStatus"
                disabled={!isCardEnabled}
                trackColor={{false: GRAY_0, true: GREEN}}
                ios_backgroundColor={GRAY_0}
                thumbColor={WHITE}
                onValueChange={toggleIntStatus}
                value={!isCardEnabled ? isCardEnabled : isIntEnabled}
              />
            </View>

            <HeaderDivider />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default LockCardScreen;
