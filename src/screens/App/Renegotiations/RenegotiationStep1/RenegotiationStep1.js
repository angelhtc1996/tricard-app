import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import NoOptions from 'components/Shared/NoOptions/NoOptions';
import RenegotiationCard from 'components/App/Screens/Renegotiation/RenegotiationCard/RenegotiationCard';
import RenegotiationModalDetail from 'components/App/Screens/Renegotiation/RenegotiationModalDetail/RenegotiationModalDetail';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {orderArrayByField} from 'utils/utils/orderArrayByField';

import {
  setupBeginning,
  setupSimulation,
} from 'store/modules/renegotiations/renegotiations.actions';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';
import normalize from 'react-native-normalize';

const steps = 3;

const RenegotiationStep1Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const beginning = useReduxSelector(state => state.renegotiation.beginning);

  const [headerData, setHeaderData] = useState(null);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [showNoOption, setShowNoOption] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState('');
  const [showDetail, setShowDetail] = useState(false);
  const [indexDetail, setIndexDetail] = useState(0);
  const [suggestedPaymentPlans, setSuggestedPaymentPlans] = useState(null);

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});
      loadInitialData();
    }, []),
  );

  useEffect(() => {
    if (beginning != null && beginning.balance != null) {
      const data = {
        total: beginning.balance.totalDebt,
        pie: beginning.minimumInitialAmount,
        amount: beginning.financingAmount,
      };
      setHeaderData(data);
    }
  }, [beginning]);

  const loadInitialData = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupBeginning()).unwrap();
      setShowLoader(false);
      setHasError(false);
    } catch (error) {
      setShowLoader(false);
      setHasError(true);
      const parseError = error.split(':');
      setShowNoOption(true);
      if (parseError && parseError[0] && parseError[1]) {
        setError(t(parseError[1]));
      } else {
        setError(error);
      }
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleError = error => {
    const parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      showAlertMessage(t(parseError[0]), t(parseError[1]));
    } else {
      showAlertMessage(t('error_title'), error);
    }
  };

  const onAction = async ({plan, useCreditLifeInsurance}) => {
    try {
      setShowLoader(true);
      const data = {
        initialAmount: headerData.pie,
        quotas: plan.quotas,
        quotaId: parseInt(plan.id),
        insuranceAccepted: useCreditLifeInsurance,
      };
      const setup = await dispatch(setupSimulation(data)).unwrap();
      if (setup.response.code === 0) {
        goToPage('RenegotiationStep2', {plan});
      }
      setShowLoader(false);
    } catch (error) {
      setShowLoader(false);
      handleError(error.message);
    }
  };

  const handleSubmit = () => {
    goToPage('RenegotiationSimulation1');
  };

  const buildOptions = () => {
    let paymentPlans = [];
    if (beginning != null && validateArray(beginning.suggestedPaymentPlans)) {
      paymentPlans = beginning.suggestedPaymentPlans;
    } else if (beginning != null && validateArray(beginning.paymentPlans)) {
      // Seleccionar los 3 con mayor cuota (quotas)
      paymentPlans = orderArrayByField(
        [...beginning.paymentPlans],
        'quotas',
      ).slice(0, 3);
    }

    return paymentPlans.map((item, index) => (
      <RenegotiationCard
        key={index}
        onDetail={() => {
          setIndexDetail(index);
          setSuggestedPaymentPlans(item);
          setShowDetail(true);
        }}
        index={index + 1}
        amount={item.quotaAmount}
        quotas={item.quotas}
        total={item.total}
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
      <HeaderDivider />

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      {showLoader && <Loader show={showLoader} />}

      {!showLoader && showNoOption && (
        <View style={styles.noOptionContainer}>
          <View style={styles.labelContainer}>
            <View style={{marginBottom: normalize(48)}}>
              <Text style={styles.label}>{t('renegotiations.label_0')}</Text>
              <Text style={styles.label}>{t('renegotiations.label_1')}</Text>
            </View>
            <NoOptions text={error} />
          </View>
          <View style={styles.button}>
            <Button
              onPress={() => goToPage('Home')}
              variant={'primary'}
              text={t('renegotiations.btn_0')}
              state={CONFIG.BTNSTATE[0]}
            />
          </View>
        </View>
      )}

      {!showLoader && !showNoOption && (
        <>
          <RenegotiationModalDetail
            show={showDetail}
            data={{
              data: suggestedPaymentPlans,
              index: indexDetail + 1,
            }}
            onCancel={() => setShowDetail(false)}
            onAction={data => {
              setShowDetail(false);
              onAction(data);
            }}
          />
          <ScrollView
            style={{flex: 1}}
            bounces={false}
            showsVerticalScrollIndicator={true}>
            {headerData !== null && (
              <>
                <View style={styles.stepperContainer}>
                  <WithdrawalsStepper steps={steps} currentStep={1} />
                </View>

                <View style={{marginTop: normalize(20)}}>
                  <Text style={styles.label}>
                    {t('renegotiations.label_0')}
                  </Text>
                  <Text style={styles.label}>
                    {t('renegotiations.label_1')}
                  </Text>
                </View>

                <View style={[styles.infoHeader, styles.content]}>
                  <View>
                    <Text style={[styles.summary, styles.textmb]}>
                      {t('renegotiations.step1.label_0')}
                    </Text>
                    <Text style={[styles.summary, styles.textmb]}>
                      {t('renegotiations.step1.label_1')}
                    </Text>
                    <Text style={[styles.summary, styles.textmb]}>
                      {t('renegotiations.step1.label_2')}
                    </Text>
                  </View>
                  <View>
                    <Text
                      testID={'total'}
                      style={[styles.summary, styles.textmb, styles.textRight]}>
                      {currencyFormat(headerData.total ? headerData.total : 0)}
                    </Text>
                    <Text
                      testID={'pie'}
                      style={[styles.summary, styles.textmb, styles.textRight]}>
                      {currencyFormat(headerData.pie ? headerData.pie : 0)}
                    </Text>
                    <Text
                      testID={'amount'}
                      style={[
                        styles.headingAmount,
                        styles.textmb,
                        styles.textRight,
                      ]}>
                      {currencyFormat(
                        headerData.amount ? headerData.amount : 0,
                      )}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardContainer}>{buildOptions()}</View>
              </>
            )}
          </ScrollView>
          {!showLoader && !hasError && (
            <View style={styles.button}>
              <Button
                onPress={handleSubmit}
                text={t('renegotiations.step1.btn_0')}
                variant={'primary'}
                state={CONFIG.BTNSTATE[0]}
              />
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

export default RenegotiationStep1Screen;
