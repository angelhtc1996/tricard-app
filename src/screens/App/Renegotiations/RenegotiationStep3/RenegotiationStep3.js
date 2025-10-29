import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView, Image} from 'react-native';

import {setupConfirmation} from 'store/modules/renegotiations/renegotiations.actions';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {
  useNavigation,
  useFocusEffect,
  useRoute,
} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {percentFormat} from 'utils/utils/percentFormat';

import SuccessImage from 'assets/images/check-circle.webp';
import ErrorImage from 'assets/images/error-circle.webp';

import CONFIG from 'utils/config';
import {generateRequestToken} from 'utils/utils/generateRequestToken';

const steps = 3;

const RenegotiationStep3Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useReduxDispatch();

  const [showLoader, setShowLoader] = useState(false);
  const [approved, setApproved] = useState(null);
  const [description, setDescription] = useState(null);

  const payment = useReduxSelector(state => state.renegotiation.payment);
  const customer = useReduxSelector(state => state.customer.data);

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});
    }, []),
  );

  useEffect(() => {
    const setConfirmation = async () => {
      setShowLoader(true);
      try {
        let gateway = {};

        if (route && route.params) {
          gateway = route.params;
        }

        let params = {
          token: generateRequestToken('RENEGWEB'),
          ...gateway,
        };
        const confirmation = await dispatch(setupConfirmation(params)).unwrap();

        setApproved(confirmation.response.code === 0);
        setDescription(confirmation.response.description);
        setShowLoader(false);
      } catch (error) {
        setShowLoader(false);
        setApproved(false);
        const parseError = error.split(':');
        if (parseError && parseError[0] && parseError[1]) {
          setDescription(t(parseError[1]));
        } else {
          setDescription(error);
        }
      }
    };
    setConfirmation();
  }, []);

  const handleSubmit = () => {
    navigation.reset({
      index: 0,
      routes: [{name: 'Home'}],
    });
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

      <ScrollView
        style={{flex: 1}}
        bounces={false}
        showsVerticalScrollIndicator={true}>
        <View style={styles.stepperContainer}>
          <WithdrawalsStepper steps={steps} currentStep={3} />
        </View>

        {approved === true && (
          <>
            <View style={styles.successContainer}>
              <Image source={SuccessImage} style={styles.image} />
              <Text style={styles.successText}>
                {t('renegotiations.step3.label_0')}
              </Text>
            </View>

            <View style={[styles.dataContainer, styles.content]}>
              <View>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_1')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_2')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_3')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_4')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_5')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_6')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step3.label_7')}
                </Text>
              </View>
              <View>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {payment.quotas}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {currencyFormat(payment.refinancedAmount)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {currencyFormat(payment.initialAmount)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {currencyFormat(payment.quotaAmount)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {percentFormat(payment.rate)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {percentFormat(payment.eac)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}>
                  {currencyFormat(payment.totalCost)}
                </Text>
              </View>
            </View>

            <View style={[styles.content, styles.info]}>
              <Text style={[styles.summary, styles.textmb]}>
                {t('renegotiations.step3.label_8')} {customer.email}
              </Text>
              <Text style={[styles.summary, styles.textmb]}>
                {t('renegotiations.step3.label_9')}
              </Text>
            </View>
          </>
        )}

        {approved === false && (
          <View style={[styles.errorContainer, styles.messageContainer]}>
            <Image source={ErrorImage} style={styles.image} />
            <Text style={styles.title}>
              {description ? description : t('renegotiations.label_4')}
            </Text>
          </View>
        )}
      </ScrollView>
      <View style={styles.button}>
        <Button
          onPress={handleSubmit}
          text={t('renegotiations.step3.btn_0')}
          variant={'primary'}
          state={CONFIG.BTNSTATE[0]}
        />
      </View>
    </SafeAreaView>
  );
};

export default RenegotiationStep3Screen;
