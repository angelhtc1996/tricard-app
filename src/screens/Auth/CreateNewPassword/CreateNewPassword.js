import React, {useState} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, Text, ScrollView, StatusBar} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import FormInput from 'components/Shared/FormInput/FormInput';
import ButtonInfo from 'components/Shared/Buttons/ButtonInfo/ButtonInfo';
import ModalPasswordInfo from 'components/Shared/ModalPasswordInfo/ModalPasswordInfo';
import Button from 'components/Shared/Buttons/Button/Button';
import SuccessAlert from 'components/Shared/Alerts/SuccessAlert/SuccessAlert';

import {setupGeneratePassword} from 'store/modules/auth/auth.actions';

import {validatePassword} from 'utils/utils/validatePassword';
import {validateSecurityCode} from 'utils/utils/validateSecurityCode';
import {validatePasswords} from 'utils/utils/comparePasswords';

import CONFIG from 'utils/config';
import VALUES from 'utils/values';

const formOptions = [
  {
    testID: 'code',
    name: 'code',
    value: null,
    label: 'label0',
    placeholder: '',
    validate: false,
    keyboardType: 'number-pad',
    maxLength: 5,
  },
  {
    testID: 'password',
    name: 'password',
    mode: 'password',
    value: null,
    label: 'label1',
    placeholder: '',
    validate: false,
    keyboardType: 'numeric',
    maxLength: 4,
  },
  {
    testID: 'confirm',
    name: 'confirm',
    mode: 'password',
    value: null,
    label: 'label2',
    placeholder: '',
    validate: false,
    keyboardType: 'numeric',
    maxLength: 4,
  },
];

const CreateNewPasswordScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();

  const [alertData, setAlertData] = useState(null);
  const [successAlertData, setSuccessAlertData] = useState(null);
  const [backHome, setBackHome] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [showModalInfo, setShowModalInfo] = useState(false);

  const [formOpt, setFormOpt] = useState(formOptions);

  const [visiblePassword1, setVisiblePassword1] = useState(false);
  const [visiblePassword2, setVisiblePassword2] = useState(false);

  const [actionBtnState, setActionBtnState] = useState(CONFIG.BTNSTATE[1]);

  const goToPage = page => {
    navigation.navigate(page);
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const showSuccessAlertMessage = (title, summary) => {
    setSuccessAlertData({title, summary, show: true});
  };

  const updateFormOpt = (value, index, validate) => {
    let formOptAux = [...formOpt];
    formOptAux[index].value = value;
    formOptAux[index].validate = validate;
    setFormOpt(formOptAux);
  };

  const validateFormInput = async (name, value, index) => {
    let inputIsValid = 0;
    if (name === 'code') {
      inputIsValid = await validateSecurityCode(value);
    } else if (name === 'password' || name === 'confirm') {
      inputIsValid = await validatePassword(value);
    }

    if (inputIsValid !== 1) {
      updateFormOpt(value, index, false);
    } else {
      updateFormOpt(value, index, true);
    }

    verifyFormValidations();
  };

  const verifyFormValidations = () => {
    if (formOpt.every(item => item.validate)) {
      setActionBtnState(CONFIG.BTNSTATE[0]);
      return true;
    } else {
      setActionBtnState(CONFIG.BTNSTATE[1]);
      return false;
    }
  };

  const validateForm = async () => {
    const password = formOpt[1].value;
    const confirm = formOpt[2].value;

    if (!validatePasswords(password, confirm)) {
      showAlertMessage(
        t('createNewPassword.alert_title_1'),
        t('createNewPassword.error_0'),
      );
      return;
    }
    try {
      setShowLoader(true);
      const code = formOpt[0].value;
      const params = {
        code,
        password,
      };

      const response = await dispatch(setupGeneratePassword(params)).unwrap();

      setShowLoader(false);
      if (response.statusRetry === VALUES.OTP_MAX_RETRY) {
        setBackHome(true);
        showAlertMessage(
          t('services_errors.common_title_error'),
          t('services_errors.max_retry_otp'),
        );
      } else {
        showSuccessAlertMessage(
          t('createNewPassword.alert_title_0'),
          t('createNewPassword.alert_summary_0'),
        );
      }
    } catch (error) {
      setShowLoader(false);
      const parseError = error.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage(
          t('services_errors.common_title_error'),
          error.message,
        );
      }
    }
  };

  const getVisiblePassword = inputName => {
    if (inputName === 'password') {
      return visiblePassword1;
    } else if (inputName === 'confirm') {
      return visiblePassword2;
    } else {
      return undefined;
    }
  };

  const visibilityHandle = inputName => {
    if (inputName === 'password') {
      setVisiblePassword1(!visiblePassword1);
    } else if (inputName === 'confirm') {
      setVisiblePassword2(!visiblePassword2);
    } else {
      return undefined;
    }
  };

  const buildForm = () => {
    return formOpt.map((item, index) => (
      <View key={index}>
        <Text style={styles.label}>{t(`createNewPassword.${item.label}`)}</Text>
        <FormInput
          testID={item.testID}
          name={item.name}
          placeholder={item.placeholder}
          keyboardType={item.keyboardType}
          maxLength={item.maxLength}
          mode={item.mode}
          visiblePassword={getVisiblePassword(item.name)}
          changeVisibility={() => visibilityHandle(item.name)}
          onChange={value => validateFormInput(item.name, value, index)}
        />
      </View>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
          if (backHome) {
            goToPage('Login');
          }
        }}
      />

      <SuccessAlert
        data={successAlertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setSuccessAlertData({title: '', summary: '', show: false});
          goToPage('Login');
        }}
      />

      <ModalPasswordInfo
        show={showModalInfo}
        onCancel={() => setShowModalInfo(false)}
      />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
          <View style={styles.content}>
            <Text style={styles.title}>{t('createNewPassword.title_0')}</Text>
            <Text style={styles.title}>{t('createNewPassword.title_1')}</Text>

            <View style={styles.titleContainer}>
              <Text style={styles.rememberTitle}>
                {t('createNewPassword.remember')}
              </Text>
              <View style={styles.infoButton}>
                <ButtonInfo
                  onPress={() => setShowModalInfo(true)}
                  showLabel={false}
                />
              </View>
            </View>

            <View style={styles.formContent}>{buildForm()}</View>
          </View>
        </ScrollView>

        <View style={styles.button}>
          <Button
            onPress={() => validateForm()}
            text={t('createNewPassword.btn')}
            variant={`primary`}
            state={actionBtnState}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default CreateNewPasswordScreen;
