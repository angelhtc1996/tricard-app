import React, {useEffect, useState, useRef} from 'react';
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
import SuccessAlert from 'components/Shared/Alerts/SuccessAlert/SuccessAlert';
import FormInput from 'components/Shared/FormInput/FormInput';
import Button from 'components/Shared/Buttons/Button/Button';
import Recaptcha from 'components/Shared/Recaptcha/Recaptcha';

import {
  setupAccessToken,
  setupRecoverInfo,
  setupSecurityCode,
} from 'store/modules/auth/auth.actions';

import {validateRutv2} from 'utils/utils/validateRut';
import {resetRutFormat} from 'utils/utils/resetRutFormat';
import {getRutFormat} from 'utils/utils/getRutFormat';

import CONFIG from 'utils/config';

const RecoverPasswordScreen = () => {
  let captchaRef = useRef(null);
  let captchaRef2 = useRef(null);
  let inputRef = useRef(null);

  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();

  const [alertData, setAlertData] = useState(null);
  const [successAlertData, setSuccessAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [actionBtnState, setActionBtnState] = useState(CONFIG.BTNSTATE[1]);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaToken2, setCaptchaToken2] = useState(null);
  const [recoverInfo, setRecoverInfo] = useState(null);

  const [rut, setRut] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (captchaToken != null && !captchaToken.includes('no token')) {
      handleRecover();
    }

    return () => {
      setCaptchaToken(null);
    };
  }, [captchaToken]);

  useEffect(() => {
    if (captchaToken2 != null && !captchaToken2.includes('no token')) {
      handleSecurityCode();
    }

    return () => {
      setCaptchaToken2(null);
    };
  }, [captchaToken2]);

  const goToPage = page => {
    navigation.navigate(page);
  };

  const validateForm = async () => {
    if (actionBtnState === CONFIG.BTNSTATE[1]) {
      return;
    }

    if (rut === null) {
      showAlertMessage(
        t('recoverPassword.error_title_0'),
        t('recoverPassword.error_summary_0'),
      );
      return;
    }

    setShowLoader(true);
    generateRecaptcha();
  };

  const handleRecover = async () => {
    if (rut == null || captchaToken == null) {
      showAlertMessage(t('recoverPassword.error_title_1'));
      setShowLoader(false);
      return;
    }

    try {
      await dispatch(setupAccessToken()).unwrap();
      const params = {
        rut: resetRutFormat(rut),
        captchaToken,
      };
      const recoverData = await dispatch(setupRecoverInfo(params)).unwrap();
      if (recoverData) {
        setRecoverInfo(recoverData.response);
        captchaRef2.current.refreshToken();
      }
    } catch (e) {
      setShowLoader(false);
      const parseError = e.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage(t('error_title'), e.message);
      }
    }
  };

  const handleSecurityCode = async () => {
    if (captchaToken2 == null) {
      showAlertMessage(t('recoverPassword.error_title_1'));
      setShowLoader(false);
      return;
    }

    try {
      const paramsSecurityCode = {
        rut: resetRutFormat(rut),
        captchaToken: captchaToken2,
      };

      await dispatch(setupSecurityCode(paramsSecurityCode)).unwrap();

      setShowLoader(false);
      showSuccessAlertMessage(
        t('recoverPassword.alert_title_0'),
        `${t('recoverPassword.alert_summary_0')} ${
          recoverInfo.maskedPhone
        }, ${t('recoverPassword.alert_summary_1')}`,
      );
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

  const validateFormInput = (value, property) => {
    if (property === 'rut') {
      const rutIsValid = validateRutv2(getRutFormat(value));
      if (rutIsValid) {
        setError(null);
        setRut(resetRutFormat(value));
        setActionBtnState(CONFIG.BTNSTATE[0]);
      } else {
        setError('Rut inválido');
        setActionBtnState(CONFIG.BTNSTATE[1]);
      }
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const showSuccessAlertMessage = (title, summary) => {
    setSuccessAlertData({title, summary, show: true});
  };

  const generateRecaptcha = () => {
    if (captchaRef) {
      captchaRef.current.refreshToken();
    }
  };

  const handleTokenError = e => {
    console.error(e);
    setShowLoader(false);
    showAlertMessage(t('recoverPassword.error_title_3'));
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
        }}
      />

      <Recaptcha
        ref={captchaRef}
        testID={'recaptcha'}
        onReceiveToken={token => setCaptchaToken(token)}
        onError={e => handleTokenError(e)}
      />

      <Recaptcha
        ref={captchaRef2}
        testID={'recaptcha2'}
        onReceiveToken={token => setCaptchaToken2(token)}
        onError={e => handleTokenError(e)}
      />

      <SuccessAlert
        data={successAlertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setSuccessAlertData({title: '', summary: '', show: false});
          goToPage('CreateNewPassword');
        }}
      />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
          <View style={styles.content}>
            <Text style={styles.title}>{t('recoverPassword.title_0')}</Text>
            <Text style={styles.title}>{t('recoverPassword.title_1')}</Text>
            <Text style={styles.summary}>{t('recoverPassword.summary')}</Text>

            <View style={styles.formContent}>
              <Text style={styles.label}>{t('recoverPassword.label0')}</Text>
              <FormInput
                ref={inputRef}
                name={`rut`}
                placeholder={t('recoverPassword.placeholder0')}
                keyboardType={`default`}
                maxLength={10}
                type={`rut`}
                onChange={value => {
                  validateFormInput(value, 'rut');
                }}
              />
              {error && <Text style={styles.textError}>{error}</Text>}
            </View>
          </View>
        </ScrollView>

        <View style={styles.button}>
          <Button
            onPress={() => validateForm()}
            text={t('recoverPassword.btn')}
            variant={`primary`}
            state={actionBtnState}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default RecoverPasswordScreen;
