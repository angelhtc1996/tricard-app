import React, {useState} from 'react';
import styles from './styles';

import {View, Text, ScrollView, Image} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useReduxSelector, useReduxDispatch} from 'store';
import {useNavigation} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import Button from 'components/Shared/Buttons/Button/Button';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import VerificationCode from 'components/Shared/VerificationCode/VerificationCode';
import ModalConfirm from 'components/Shared/ModalConfirm/ModalConfirm';

import {setupCustomer} from 'store/modules/customer/customer.actions';
import {setupUpdateContactabilityData} from 'store/modules/profile/profile.actions';

import PhoneIcon from 'assets/images/phone-icon.webp';

import CONFIG from 'utils/config';

const modalInitialValues = {show: false, approved: false, message: ''};

const EditEmailConfirmScreen = () => {
  const navigation = useNavigation();

  const {t} = useTranslation();

  const dispatch = useReduxDispatch();

  const otpData = useReduxSelector(state => state.profile.otp);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [modalConfirmData, setModalConfirmData] = useState(modalInitialValues);
  const [isValid, setIsValid] = useState(false);
  const [userCode, setUserCode] = useState('');

  const getButtonActionState = () => {
    if (isValid) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const onCodeChange = code => {
    if (code != null && code.length === 6) {
      setUserCode(code);
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  };

  const validateForm = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupUpdateContactabilityData(userCode)).unwrap();
      await dispatch(setupCustomer()).unwrap();
      setShowLoader(false);
      setModalConfirmData({
        show: true,
        approved: true,
        message: `${t('editEmail.label_8')}`,
      });
    } catch (e) {
      setShowLoader(false);
      // console.error('validate form e ' + e.message);
      setModalConfirmData({
        show: true,
        approved: false,
        message: `${t('editEmail.label_9')}`,
      });
    }
  };

  const onModalConfirm = () => {
    setModalConfirmData(null);
    navigation.reset({
      index: 0,
      routes: [{name: 'Home'}],
    });
  };

  return (
    <View style={styles.container}>
      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ModalConfirm
          onCancel={() => onModalConfirm()}
          data={modalConfirmData}
          buttonText={t('editEmail.label_10')}
        />

        <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
          <View style={styles.content}>
            <Text style={styles.title}>{t('editEmail.label_1')}</Text>

            <Text style={styles.summary}>{t('editEmail.label_5')}</Text>

            <View style={styles.emailContainer}>
              <Image source={PhoneIcon} style={styles.icon} />
              <Text style={styles.emailText}>
                {otpData && otpData.maskedDestination
                  ? otpData.maskedDestination
                  : ''}
              </Text>
            </View>

            <Text style={styles.label}>{t('editEmail.label_6')}</Text>
            <View style={styles.codeContainer}>
              <VerificationCode
                testID="code"
                onChange={value => onCodeChange(value)}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>

      <View style={styles.button}>
        <Button
          onPress={() => validateForm()}
          text={t('editEmail.label_7')}
          variant={'primary'}
          state={getButtonActionState()}
        />
      </View>
    </View>
  );
};

export default EditEmailConfirmScreen;
