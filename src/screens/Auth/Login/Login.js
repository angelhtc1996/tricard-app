import React, {useEffect, useState, useRef, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Text,
  Image,
  ScrollView,
  StatusBar,
  Pressable,
  NativeModules,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Recaptcha from 'components/Shared/Recaptcha/Recaptcha';
import Video from 'react-native-video';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import ErrorAlert from 'components/Shared/Alerts/ErrorAlert/ErrorAlert';
import FormInputBlur from 'components/Shared/FormInputBlur/FormInputBlur';
import ButtonLink from 'components/Shared/Buttons/ButtonLink/ButtonLink';
import Button from 'components/Shared/Buttons/Button/Button';
import Biometric from 'components/Auth/Biometric/Biometric';
import MCReactModule from 'react-native-marketingcloudsdk';
const {ISReactModule} = NativeModules;

import {getAppVersion} from 'utils/utils/appVersion';
import {wait} from 'utils/utils/wait';
import {validateRutv2} from 'utils/utils/validateRut';
import {validatePassword} from 'utils/utils/validatePassword';
import {resetRutFormat} from 'utils/utils/resetRutFormat';
import {getRutFormat, getHashRut} from 'utils/utils/getRutFormat';
import {decrypt} from 'utils/utils/decrypt';
import {openUrlAction} from 'utils/utils/openUrlAction';

import {setupAccessToken, setupUserAuth} from 'store/modules/auth/auth.actions';
import {clearToken, clearCredentials} from 'store/modules/auth';
import {setAppIsLoading} from 'store/modules/app';
import {resetCustomerState} from 'store/modules/customer';

import SplashMp4 from 'assets/video/video_splash.mp4';

import Logo from 'assets/images/tricot-visa-512.webp';
import PhoneIcon from 'assets/images/login_phone.webp';
import BranchesIcon from 'assets/images/login_branches.webp';

import VALUES from 'utils/values';
import CONFIG from 'utils/config';
const LoginScreen = () => {
  const dispatch = useReduxDispatch();

  const credentials = useReduxSelector(state =>
    state.authentication ? state.authentication.credentials : null,
  );
  const accessToken = useReduxSelector(state =>
    state.authentication ? state.authentication.accessToken : null,
  );
  const customer = useReduxSelector(state =>
    state.customer ? state.customer.data : null,
  );
  const isNetworkConnected = useReduxSelector(state =>
    state.network ? state.network.isConnected : null,
  );

  const navigation = useNavigation();
  const {t} = useTranslation();

  let captchaRef = useRef(null);
  const inputRutRef = useRef(null);
  const inputPasswordRef = useRef(null);

  const [pageActive, setPageActive] = useState(false);

  const [appVersion, setAppVersion] = useState('');
  const [alertData, setAlertData] = useState(null);
  const [errorData, setErrorData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [actionBtnState, setActionBtnState] = useState(CONFIG.BTNSTATE[0]);
  const [origin, setOrigin] = useState(CONFIG.ORIGIN_MOBILE);

  const [rut, setRut] = useState(null);
  const [password, setPassword] = useState(null);
  const [visiblePassword, setVisiblePassword] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);

  const [prevNetworkStatus, setPrevNetworkStatus] = useState(true);

  useEffect(() => {
    const setMCData = async () => {
      setPageActive(true);
      setVersion();

      const contact_key1 = await MCReactModule.getContactKey();
      console.log('Contact MC', contact_key1);

      const user_is = await ISReactModule.getUser();
      console.log('Contact IS', user_is);

      return () => {
        setPageActive(false);
      };
    };
    setMCData();
  }, []);

  useEffect(() => {
    if (captchaToken != null && !captchaToken.includes('no token')) {
      signinHandle();
    }

    return () => {
      setCaptchaToken(null);
    };
  }, [captchaToken]);

  useEffect(() => {
    if (credentials) {
      validateCredentials();
    }
  }, []);

  useEffect(() => {
    if (
      isNetworkConnected !== undefined &&
      isNetworkConnected !== null &&
      !isNetworkConnected
    ) {
      setActionBtnState(CONFIG.BTNSTATE[1]);
      setPrevNetworkStatus(false);
    } else {
      setActionBtnState(CONFIG.BTNSTATE[0]);
      if (!prevNetworkStatus) {
        reloadWebviewRecaptcha();
        setPrevNetworkStatus(true);
      }
    }
  }, [isNetworkConnected]);

  useFocusEffect(
    useCallback(() => {
      clearLoginInputs();
    }, []),
  );

  const clearLoginInputs = () => {
    if (inputRutRef && inputRutRef.current && inputRutRef.current.clearInput) {
      inputRutRef.current.clearInput();
    }

    if (
      inputPasswordRef &&
      inputPasswordRef.current &&
      inputPasswordRef.current.clearInput
    ) {
      inputPasswordRef.current.clearInput();
    }

    setVisiblePassword(false);
  };

  const validateCredentials = () => {
    if (
      credentials != null &&
      credentials.rut != null &&
      credentials.password != null &&
      accessToken != null
    ) {
      setRut(credentials.rut);
    }
  };

  const setVersion = async () => {
    if (!appVersion || appVersion.trim().length === 0) {
      try {
        const applicationVersion = await getAppVersion();
        const version = `${t('version')} ${applicationVersion}`;
        setAppVersion(version);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const onBiometricValidation = () => {
    const passwordDecrypt = decrypt(credentials.password, accessToken);
    if (passwordDecrypt) {
      setTimeout(() => {
        setPassword(passwordDecrypt);
        setOrigin(CONFIG.ORIGIN_MOBILE_WITH_BIOMETRIC);
        getLoginInformation(passwordDecrypt);
      }, 500);
    }
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const showErrorMessage = error => {
    setErrorData(error);
    wait(CONFIG.ALERTDURATION).then(() => setErrorData(null));
  };

  const generateRecaptcha = () => {
    if (captchaRef && captchaRef.current) {
      captchaRef.current.refreshToken();
    }
  };

  const reloadWebviewRecaptcha = () => {
    if (captchaRef && captchaRef.current) {
      captchaRef.current.reload();
    }
  };

  const handleTokenError = e => {
    console.error('handle token error ' + e);
    setShowLoader(false);
    showAlertMessage(VALUES.LOGIN_ERROR_TITLE, VALUES.LOGIN_RECAPTCHA_ERROR);
    setActionBtnState(CONFIG.BTNSTATE[0]);
  };

  const validateForm = async () => {
    try {
      if (rut) {
        const rutIsValid = validateRutv2(getRutFormat(rut));
        if (!rutIsValid) {
          showErrorMessage(VALUES.LOGIN_ERROR_2);
          return;
        }
      } else {
        showErrorMessage(VALUES.LOGIN_ERROR_1);
        return;
      }
      const passwordIsValid = await validatePassword(password);
      if (passwordIsValid !== undefined && passwordIsValid !== null) {
        if (passwordIsValid !== 1) {
          showErrorMessage(VALUES.LOGIN_ERROR_4);
          return;
        }
      } else {
        showErrorMessage(VALUES.LOGIN_ERROR_3);
        return;
      }
      setOrigin(CONFIG.ORIGIN_MOBILE);
      getLoginInformation(password);
    } catch (e) {
      console.error(e);
      setShowLoader(false);
      setActionBtnState(CONFIG.BTNSTATE[0]);
      showErrorMessage(VALUES.COMMON_API_ERROR);
    }
  };

  const getLoginInformation = async passwordParams => {
    try {
      setShowLoader(true);
      setActionBtnState(CONFIG.BTNSTATE[1]);
      const params = {
        password: passwordParams,
      };
      await dispatch(setupAccessToken(params)).unwrap();
      generateRecaptcha();
    } catch (e) {
      setShowLoader(false);
      setActionBtnState(CONFIG.BTNSTATE[0]);
      showErrorMessage(VALUES.COMMON_API_ERROR);
    }
  };

  const setContactKey = async rut => {
    try {
      const hash = await getHashRut(rut);
      MCReactModule.setContactKey(hash);
      MCReactModule.setAttribute('rut', hash);
      ISReactModule.setUser(hash);
      ISReactModule.setAttribute('rut', hash);
    } catch (error) {
      console.log('Err', error);
    }
  };

  const signinHandle = async () => {
    if (rut == null || password == null || captchaToken == null) {
      setShowLoader(false);
      setActionBtnState(CONFIG.BTNSTATE[0]);
      showAlertMessage(VALUES.AUTH_ERROR_TITLE, VALUES.LOGIN_ERROR_5);
      return;
    }

    if (captchaToken == null || captchaToken.includes('no token')) {
      setShowLoader(false);
      setActionBtnState(CONFIG.BTNSTATE[0]);
      showAlertMessage(VALUES.LOGIN_ERROR_TITLE, VALUES.LOGIN_RECAPTCHA_ERROR);
      return;
    }

    try {
      const userId = resetRutFormat(rut);
      const params = {
        rut: userId,
        password,
        captchaToken,
        origin,
      };

      dispatch(setupUserAuth(params))
        .unwrap()
        .then(response => {
          setContactKey(response.rut);
          setShowLoader(false);
          setActionBtnState(CONFIG.BTNSTATE[0]);
        })
        .catch(e => {
          if (
            e.message.includes(
              'Customer was not found for parameters {identificationNumber=',
            )
          ) {
            showAlertMessage(
              VALUES.LOGIN_ERROR_TITLE,
              VALUES.LOGIN_NOT_FOUND_USER,
            );
          } else if (
            e.message.includes(
              'NotAuthenticatedException: Autenticación Fallida',
            )
          ) {
            showAlertMessage(VALUES.LOGIN_ERROR_TITLE, VALUES.LOGIN_ERROR_5);
          } else {
            showAlertMessage(
              VALUES.LOGIN_ERROR_TITLE,
              VALUES.AUTH_COMMON_ERROR,
            );
          }
          setShowLoader(false);
          setActionBtnState(CONFIG.BTNSTATE[0]);
        });
    } catch (e) {
      setActionBtnState(CONFIG.BTNSTATE[0]);
      setShowLoader(false);
      showAlertMessage(VALUES.LOGIN_ERROR_TITLE, VALUES.AUTH_COMMON_ERROR);
    }
  };

  const getCustomerName = () => {
    return customer && customer.name ? customer.name : '';
  };

  const clearAllStates = () => {
    MCReactModule.setContactKey('0');
    MCReactModule.clearAttribute('rut');
    ISReactModule.setUser('');
    ISReactModule.clearAttribute('rut');
    dispatch(setAppIsLoading());
    dispatch(resetCustomerState());
    dispatch(clearCredentials());
    dispatch(clearToken());
  };

  return (
    <View style={styles.container}>
      <StatusBar
        animated={true}
        barStyle={'light-content'}
        hidden={false}
        translucent={true}
        backgroundColor={'transparent'}
        networkActivityIndicatorVisible={true}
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
        onReceiveToken={token => setCaptchaToken(token)}
        onError={e => handleTokenError(e)}
        testID={'recaptcha'}
      />

      {pageActive && customer !== null && (
        <Biometric
          description={`${t('biometric.description')}`}
          onBiometricValidation={() => onBiometricValidation()}
        />
      )}

      <Video
        source={SplashMp4}
        onError={e => console.log('Load video error ' + e)}
        paused={false}
        muted={true}
        repeat={true}
        resizeMode={'cover'}
        playInBackground={true}
        playWhenInactive={true}
        ignoreSilentSwitch={'obey'}
        style={styles.backgroundVideo}
        rate={1}
      />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ScrollView bounces={false}>
          <View style={styles.content}>
            <Image source={Logo} style={styles.logo} />

            {customer === null && (
              <View>
                <Text style={styles.title}>{t('login.title')}</Text>
                <Text style={styles.summary}>{t('login.summary')}</Text>
              </View>
            )}

            {customer !== null && (
              <Text style={styles.greeting}>{`${t(
                'login.hi',
              )} ${getCustomerName()}`}</Text>
            )}
            <View style={styles.errorContainer}>
              <ErrorAlert text={errorData} />
            </View>
            <View style={styles.formContent}>
              {customer === null && (
                <View style={styles.rutInput}>
                  <Text style={styles.label}>{t('rut')}:</Text>
                  <FormInputBlur
                    ref={inputRutRef}
                    name={'rut'}
                    placeholder={''}
                    keyboardType={'default'}
                    maxLength={10}
                    type={'rut'}
                    autoCorrect={false}
                    autoCompleteType={'off'}
                    variant={'secondary'}
                    onChange={value => setRut(value)}
                    testID={'rut'}
                  />
                </View>
              )}

              <Text style={styles.label}>{t('password')}:</Text>
              <FormInputBlur
                ref={inputPasswordRef}
                mode={'password'}
                name={'password'}
                placeholder={''}
                visiblePassword={visiblePassword}
                keyboardType={'numeric'}
                maxLength={4}
                variant={'secondary'}
                onChange={value => setPassword(value)}
                changeVisibility={() => setVisiblePassword(!visiblePassword)}
                testID={'password'}
              />
            </View>

            <Button
              onPress={() => validateForm()}
              text={t('login.enter')}
              variant={'primary'}
              state={actionBtnState}
            />

            <View style={styles.recoverContainer}>
              <ButtonLink
                onPress={() => goToPage('RecoverPassword')}
                text={t('login.forgot')}
                variant={'secondary'}
              />
            </View>

            {customer !== null && (
              <View style={styles.clearContainer}>
                <ButtonLink
                  onPress={() => clearAllStates()}
                  text={`${t('login.iam_not')} ${getCustomerName()}`}
                  variant={'secondary'}
                />
              </View>
            )}

            <View style={styles.actionContainer}>
              <Pressable
                style={styles.actionHandler}
                onPress={() => openUrlAction('phone', CONFIG.PHONESERVICE0)}>
                <Image source={PhoneIcon} style={styles.actionIcon} />
                <Text style={styles.actionText}>{CONFIG.PHONESERVICE0}</Text>
              </Pressable>

              <Pressable
                style={styles.actionHandler}
                onPress={() => goToPage('Branch')}>
                <Image source={BranchesIcon} style={styles.actionIcon} />
                <Text style={styles.actionText}>{t('login.branches')}</Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.version}>{appVersion}</Text>
        </ScrollView>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default LoginScreen;
