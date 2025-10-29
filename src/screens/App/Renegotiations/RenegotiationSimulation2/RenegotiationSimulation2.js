import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector} from 'store';
import {View, Text, StatusBar, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {
  useNavigation,
  useFocusEffect,
  useRoute,
} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import ModalGeneralInfo from 'components/Shared/ModalGeneralInfo/ModalGeneralInfo';
import NoOptions from 'components/Shared/NoOptions/NoOptions';

import CONFIG from 'utils/config';
import {currencyFormat} from 'utils/utils/currencyFormat';
import {percentFormat} from 'utils/utils/percentFormat';

const steps = 2;

const RenegotiationSimulation2Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const beginning = useReduxSelector(state => state.renegotiation.beginning);
  const simulation = useReduxSelector(state => state.renegotiation.simulation);

  const [terms, setTerms] = useState(false);
  const [plan, setPlan] = useState(null);
  const [showModalGeneralInfo, setShowModalGeneralInfo] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent();
      parent.setOptions({tabBarVisible: false});
    }, []),
  );

  useEffect(() => {
    let deferral;
    if (route && route.params) {
      deferral = route.params.deferral;
    }

    const paymentPlan = simulation.response.paymentPlans.find(
      paymentPlanData => {
        return (
          paymentPlanData.quotas === simulation.quotas &&
          paymentPlanData.deferralCode === deferral
        );
      },
    );

    setPlan(paymentPlan);
  }, []);

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
    }
  };

  const handleSubmit = () => {
    goToPage('RenegotiationStep2', {plan});
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <HeaderDivider />

      {plan !== null && (
        <>
          <ScrollView
            style={{flex: 1}}
            bounces={false}
            showsVerticalScrollIndicator={true}>
            <View style={styles.stepperContainer}>
              <WithdrawalsStepper steps={steps} currentStep={2} />
            </View>

            <ModalGeneralInfo
              title={t('renegotiations.requirements.title')}
              description={
                <View>
                  <Text style={styles.description}>
                    {t('renegotiations.requirements.req-1')}
                  </Text>
                  <Text style={styles.description}>
                    {t('renegotiations.requirements.req-2')}
                  </Text>
                  <Text style={styles.description}>
                    {t('renegotiations.requirements.req-3')}
                  </Text>
                  <Text style={styles.description}>
                    {t('renegotiations.requirements.req-4')}
                  </Text>
                  <Text style={styles.description}>
                    {t('renegotiations.requirements.req-5')}
                  </Text>
                </View>
              }
              onCancel={() => setShowModalGeneralInfo(false)}
              show={showModalGeneralInfo}
            />

            <View style={[styles.content, styles.info]}>
              <View>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_1')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_2')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_3')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_4')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_5')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_6')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_7')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_8')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.simulation2.label_9')}
                </Text>
              </View>
              <View>
                <Text
                  testID="totalDebt"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {currencyFormat(beginning.balance.totalDebt)}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {currencyFormat(simulation.initialAmount)}
                </Text>
                <Text
                  testID="financingAmount"
                  style={[
                    styles.headingAmount,
                    styles.textmb,
                    styles.alignRight,
                  ]}>
                  {currencyFormat(simulation.response.financingAmount)}
                </Text>
                <Text
                  testID="deferralName"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {plan && plan.deferralName
                    ? plan.deferralName
                        .match(/(?:.*-\s+)([\w\s\d]+)(?:\s+\|.*)/)[1]
                        .trim()
                    : 0}
                </Text>
                <Text
                  testID="quotas"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {plan.quotas}
                </Text>
                <Text
                  testID="quotaAmount"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {currencyFormat(plan.quotaAmount)}
                </Text>
                <Text
                  testID="tnm"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {percentFormat(plan.tnm)}
                </Text>
                <Text
                  testID="cae"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {percentFormat(plan.cae)}
                </Text>
                <Text
                  testID="total"
                  style={[styles.summary, styles.textmb, styles.alignRight]}>
                  {currencyFormat(plan.total)}
                </Text>
              </View>
            </View>

            <View style={[styles.termsContainer, styles.content]}>
              <Checkbox
                type={`square`}
                active={terms}
                onChange={() => setTerms(!terms)}
              />
              <View style={styles.termsText}>
                <Text>
                  <Text style={styles.summary}>
                    {t('renegotiations.simulation2.label_10')}{' '}
                    <Text
                      style={styles.headingAmount}
                      onPress={() => setShowModalGeneralInfo(true)}>
                      {t('renegotiations.simulation2.label_11')}
                    </Text>
                  </Text>
                </Text>
              </View>
            </View>
          </ScrollView>
          <View style={styles.button}>
            <Button
              onPress={handleSubmit}
              text={t('renegotiations.simulation2.btn_0')}
              variant={`primary`}
              state={terms ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
            />
          </View>
        </>
      )}
      {plan === null && (
        <View style={styles.noOptionContainer}>
          <NoOptions text={t('renegotiations.simulation2.plan-not-found')} />
        </View>
      )}
    </SafeAreaView>
  );
};

export default RenegotiationSimulation2Screen;
