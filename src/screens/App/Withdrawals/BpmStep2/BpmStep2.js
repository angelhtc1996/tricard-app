import React, {useState, useEffect, useLayoutEffect} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, Text, StatusBar, ScrollView, Image} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import WithdrawalsStepper from 'components/App/Screens/Withdrawals/WithdrawalsStepper/WithdrawalsStepper';
import Button from 'components/Shared/Buttons/Button/Button';
import ButtonOutline from 'components/Shared/Buttons/ButtonOutline/ButtonOutline';
import CreditInfo from '../CreditInfo/CreditInfo';
import ModalGeneralInfo from 'components/Shared/ModalGeneralInfo/ModalGeneralInfo';

import {setwithdrawalData} from 'store/modules/withdrawal';

import {currencyFormat} from 'utils/utils/currencyFormat';
import {validateArray} from 'utils/utils/validateArray';

import {dateFormat} from 'utils/utils/dateFormat';
import {percentFormat} from 'utils/utils/percentFormat';

import CONFIG from 'utils/config';

import checkIcon from 'assets/images/check-circle.webp';
import infoIcon from 'assets/images/info-insurance.webp';

const steps = 4;

const BpmStep2Screen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const simulation = useReduxSelector(state => state.withdrawal.simulation);
  const superMode = useReduxSelector(state => state.withdrawal.superMode);

  const lifeInsurance = useReduxSelector(
    state => state.withdrawal.lifeInsurance,
  );
  const creditLifeInsurance = useReduxSelector(
    state => state.withdrawal.creditLifeInsurance,
  );
  const unemploymentInsurance = useReduxSelector(
    state => state.withdrawal.unemploymentInsurance,
  );

  const [alertData, setAlertData] = useState(null);
  const [showModalInfo, setShowModalInfo] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [bpmId, setBpmId] = useState(null);
  const [amount, setAmount] = useState(0);
  const [quotaAmount, setQuotaAmount] = useState(0);
  const [quotas, setQuotas] = useState(0);
  const [cae, setCae] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [rate, setRate] = useState('');
  const [totalCost, setTotalCost] = useState(0);

  const [insurances] = useState([
    {title: 'Desgravamen', included: creditLifeInsurance},
    {title: 'Vida', included: lifeInsurance},
    {title: 'Cesantia', included: unemploymentInsurance},
  ]);
  const included_insurances = insurances.filter(
    insurance => insurance.included,
  );

  const [bpmPlan, setBpmPlan] = useState(null);
  const [btnActive, setBtnActive] = useState(false);

  useEffect(() => {
    if (
      simulation != null &&
      simulation.paymentPlans != null &&
      validateArray(simulation.paymentPlans)
    ) {
      const userQuotas = simulation.quota;
      const userDeferral = simulation.deferral;
      if (userQuotas && userDeferral) {
        /**
         * Dentro del arreglo de paymentPlans busca el primero que cumpla con
         * las preferencias en cuotas y aplazamiento de primera cuota del usuario
         */
        const bpmItem = simulation.paymentPlans.find(
          item =>
            item.quotas === userQuotas && item.deferralCode === userDeferral,
        );
        if (bpmItem) {
          setBtnActive(true);
          setBpmPlan(bpmItem);

          const bpmItemId = bpmItem.id ? bpmItem.id : null;
          const bpmAmount = simulation.amount ? simulation.amount : 0;
          const bpmquotaAmount = bpmItem.quotaAmount ? bpmItem.quotaAmount : 0;
          const bpmQuotas = bpmItem.quotas ? bpmItem.quotas : 0;
          const bpmDueDate = bpmItem.dueDate ? bpmItem.dueDate : '';
          const bpmRate = bpmItem.tnm ? bpmItem.tnm : 0;
          const bpmTotalCost = bpmItem.total ? bpmItem.total : 0;
          const eac = bpmItem.cae ? bpmItem.cae : 0;

          setBpmId(bpmItemId);
          setAmount(bpmAmount);
          setQuotaAmount(bpmquotaAmount);
          setQuotas(bpmQuotas);
          setDueDate(bpmDueDate);
          setRate(bpmRate);
          setTotalCost(bpmTotalCost);
          setCae(eac);
        } else {
          setBtnActive(false);
          showAlertMessage(
            t('withdrawals.error_title'),
            t('withdrawals.step2.error_0'),
          );
        }
      }
    }
  }, [simulation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: (
        <HeaderTitle
          title={
            superMode ? t('withdrawals.superTitle') : t('withdrawals.title')
          }
        />
      ),
    });
  }, [navigation, superMode]);

  const showAlertMessage = (titleText, summary) => {
    setAlertData({title: titleText, summary, show: true});
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const getQuotaText = () => {
    const mText =
      quotas > 1
        ? t('withdrawals.step2.option10')
        : t('withdrawals.step2.option9');
    return `${t('withdrawals.step2.option8')} ${quotas} ${mText}`;
  };

  const getButtonActionState = () => {
    if (btnActive) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const confirm = async () => {
    if (bpmId) {
      const payload = {
        plan: bpmPlan,
      };
      await dispatch(setwithdrawalData(payload));
      goToPage('BpmStep3');
    }
  };

  const displayInfo = (title, descriptionText) => {
    setShowModalInfo(true);
    setTitle(title);
    setDescription(descriptionText);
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

      <ModalGeneralInfo
        show={showModalInfo}
        title={title}
        description={<Text style={styles.description}>{description}</Text>}
        onCancel={() => setShowModalInfo(false)}
      />

      <View style={styles.stepperContainer}>
        <WithdrawalsStepper steps={steps} currentStep={2} />
      </View>

      <ScrollView
        style={{flex: 1}}
        bounces={false}
        showsVerticalScrollIndicator={true}>
        {/* <View style={{flex: 1}}> */}

        <View style={styles.content}>
          <View style={styles.infoHeader}>
            <Text style={styles.textHeader}>{getQuotaText()}</Text>
            <Text style={styles.quotaHeader}>
              {currencyFormat(quotaAmount)}
            </Text>
            <Text style={styles.textHeader}>
              {t('withdrawals.step2.option11')}
            </Text>
            <Text style={styles.amounHeader}>{currencyFormat(amount)}</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.infoRow}>
              <View>
                <View>
                  <View style={{height: 25}}>
                    <Text style={[styles.subheading, styles.ac]}>
                      {t('withdrawals.step2.option5')}
                    </Text>
                  </View>
                  <Text style={[styles.summary, styles.ac]}>
                    {dateFormat(dueDate)}
                  </Text>
                </View>
                <View>
                  <Text style={[styles.subheading, styles.ac]}>
                    {t('withdrawals.step2.option6')}
                  </Text>
                  <Text style={[styles.summary, styles.ac]}>
                    {percentFormat(rate)}
                  </Text>
                </View>
              </View>
              <View>
                <Text
                  testID="caeInfo"
                  style={[styles.subheading, styles.ac]}
                  onPress={() =>
                    displayInfo(
                      t('credit-info.cae'),
                      t('credit-info.cae-description'),
                    )
                  }>
                  {t('withdrawals.step2.option4') + ' '}
                  <Image source={infoIcon} style={styles.iconInfo}></Image>
                </Text>
                <Text style={[styles.summary, styles.ac]}>
                  {percentFormat(cae)}
                </Text>
              </View>
              <View>
                <Text
                  testID="creditInfo"
                  style={[styles.subheading, styles.ac]}
                  onPress={() =>
                    displayInfo(
                      t('credit-info.total-credit-cost'),
                      t('credit-info.total-credit-cost-description'),
                    )
                  }>
                  {t('withdrawals.step2.option7') + ' '}
                  <Image source={infoIcon} style={styles.iconInfo}></Image>
                </Text>
                <Text style={[styles.summary, styles.ac]}>
                  {currencyFormat(totalCost)}
                </Text>
              </View>
              {/* <View>
                <Text style={[styles.subheading, styles.ac]}>{t('withdrawals.step2.option2')}</Text>
                <Text style={[styles.summary, styles.ac]}>{currencyFormat(quotaAmount)}</Text>
              </View> */}
              {/* <View>
                <Text style={[styles.subheading, styles.ac]}>{t('withdrawals.step2.option3')}</Text>
                <Text style={[styles.summary, styles.ac]}>{quotas}</Text>
              </View> */}
            </View>

            {included_insurances.length > 0 && (
              <>
                <View style={styles.insurances}>
                  <Text style={[styles.summary, styles.border_bottom]}>
                    {t('withdrawals.step2.voluntary-insurance-included')}
                  </Text>
                </View>

                <View style={styles.insurances}>
                  {included_insurances.map((insurance, index) => {
                    return (
                      <View key={index} style={styles.insurancesList}>
                        <View style={{flex: 1}}>
                          <Text style={styles.summary}>{insurance.title}</Text>
                        </View>
                        <View style={styles.iconContainer}>
                          <Image source={checkIcon} style={styles.icon}></Image>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>

      <View style={styles.button}>
        <View style={styles.prevContainer}>
          <ButtonOutline
            onPress={() => goToPage('BpmStep1')}
            text={t('withdrawals.button_text_3')}
            variant={`primary`}
          />
        </View>

        <Button
          onPress={() => confirm()}
          text={t('withdrawals.button_text_1')}
          variant={`primary`}
          state={getButtonActionState()}
        />
        <CreditInfo />
      </View>
    </SafeAreaView>
  );
};

export default BpmStep2Screen;
