import React, {useState} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';
import {useNavigation} from '@react-navigation/native';

import {View, Text, ScrollView, StatusBar} from 'react-native';

import {useFormik} from 'formik';
import * as Yup from 'yup';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {SafeAreaView} from 'react-native-safe-area-context';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import FormInput from 'components/Shared/FormInput/FormInput';
import Button from 'components/Shared/Buttons/Button/Button';
import ButtonInfo from 'components/Shared/Buttons/ButtonInfo/ButtonInfo';
import ModalPasswordInfo from 'components/Shared/ModalPasswordInfo/ModalPasswordInfo';
import ModalConfirm from 'components/Shared/ModalConfirm/ModalConfirm';
import ErrorAlert from 'components/Shared/Alerts/ErrorAlert/ErrorAlert';
import {setupUpdatePassword} from 'store/modules/auth/auth.actions';
import CONFIG from 'utils/config';

const initialValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const ChangePassword = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [errorData, setErrorData] = useState(null);

  const [visiblePassword0, setVisiblePassword0] = useState(false);
  const [visiblePassword1, setVisiblePassword1] = useState(false);
  const [visiblePassword2, setVisiblePassword2] = useState(false);

  const [modalConfirmData, setModalConfirmData] = useState(null);
  const [showModalInfo, setShowModalInfo] = useState(false);

  const FormSchema = Yup.object().shape({
    currentPassword: Yup.string()
      .min(4, 'error_format_invalid')
      .max(4, 'error_format_invalid')
      .required('error_current_password_required'),
    newPassword: Yup.string()
      .min(4, 'error_format_invalid')
      .max(4, 'error_format_invalid')
      .required('error_new_password_required'),
    confirmPassword: Yup.string()
      .min(4, 'error_format_invalid')
      .max(4, 'error_format_invalid')
      .oneOf([Yup.ref('newPassword'), null], 'error_new_confirm_must_equal')
      .required('error_confirm_password_required'),
  });

  const {
    handleSubmit,
    handleBlur,
    handleChange,
    touched,
    errors,
    values,
    isValid,
  } = useFormik({
    initialValues,
    validationSchema: FormSchema,
    onSubmit: formValues => {
      const {currentPassword, newPassword} = formValues;
      updatePassword(currentPassword, newPassword);
    },
  });

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const getButtonActionState = () => {
    if (isValid) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const updatePassword = async (currentPassword, newPassword) => {
    setShowLoader(true);
    try {
      const params = {
        currentPassword,
        newPassword,
      };
      const response = await dispatch(setupUpdatePassword(params)).unwrap();
      setShowLoader(false);

      if (response !== null) {
        setModalConfirmData({
          show: true,
          approved: true,
          message: `${t('changePassword.label_13')}`,
        });
      } else {
        setModalConfirmData({
          show: true,
          approved: false,
          message: `${t('changePassword.label_14')}`,
        });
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

  const goHome = () => {
    setModalConfirmData(null);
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

      {showLoader && <Loader show={showLoader} />}

      <ModalPasswordInfo
        show={showModalInfo}
        onCancel={() => setShowModalInfo(false)}
      />

      <ModalConfirm
        onCancel={() => goHome()}
        data={modalConfirmData}
        buttonText={t('editEmail.label_10')}
      />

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
        <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
          <View style={styles.content}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{t('changePassword.label_1')}</Text>
              <View style={styles.infoButton}>
                <ButtonInfo
                  onPress={() => setShowModalInfo(true)}
                  showLabel={false}
                />
              </View>
            </View>

            <View style={styles.formContent}>
              <Text style={styles.label}>{t('changePassword.label_9')}</Text>
              <FormInput
                mode={`password`}
                name={`password`}
                placeholder={``}
                visiblePassword={visiblePassword0}
                keyboardType={`numeric`}
                maxLength={4}
                value={values.currentPassword}
                onChange={handleChange('currentPassword')}
                onBlur={handleBlur('currentPassword')}
                changeVisibility={() => setVisiblePassword0(!visiblePassword0)}
                testID={'current'}
              />

              {errors.currentPassword && touched.currentPassword ? (
                <Text style={styles.textError}>
                  {t(`changePassword.${errors.currentPassword}`)}
                </Text>
              ) : null}

              <Text style={styles.label}>{t('changePassword.label_10')}</Text>
              <FormInput
                mode={`password`}
                name={`password0`}
                placeholder={``}
                visiblePassword={visiblePassword1}
                keyboardType={`numeric`}
                maxLength={4}
                value={values.newPassword}
                onChange={handleChange('newPassword')}
                onBlur={handleBlur('newPassword')}
                changeVisibility={() => setVisiblePassword1(!visiblePassword1)}
                testID={'new'}
              />

              {errors.newPassword && touched.newPassword ? (
                <Text style={styles.textError}>
                  {t(`changePassword.${errors.newPassword}`)}
                </Text>
              ) : null}

              <Text style={styles.label}>{t('changePassword.label_11')}</Text>
              <FormInput
                mode={`password`}
                name={`password1`}
                placeholder={``}
                visiblePassword={visiblePassword2}
                keyboardType={`numeric`}
                maxLength={4}
                value={values.confirmPassword}
                onChange={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                changeVisibility={() => setVisiblePassword2(!visiblePassword2)}
                testID={'confirm'}
              />

              {errors.confirmPassword && touched.confirmPassword ? (
                <Text style={styles.textError}>
                  {t(`changePassword.${errors.confirmPassword}`)}
                </Text>
              ) : null}
            </View>

            <View style={styles.errorContainer}>
              <ErrorAlert text={errorData} />
            </View>
          </View>
        </ScrollView>

        <View style={styles.button}>
          <Button
            onPress={handleSubmit}
            text={t('changePassword.label_12')}
            variant={`primary`}
            state={getButtonActionState()}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default ChangePassword;
