import React, {useEffect, useState} from 'react';
import styles from './styles';

import {View, Text, ScrollView} from 'react-native';

import {useFormik} from 'formik';
import * as Yup from 'yup';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useReduxSelector, useReduxDispatch} from 'store';

import {useNavigation} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import FormInput from 'components/Shared/FormInput/FormInput';
import Button from 'components/Shared/Buttons/Button/Button';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {setupOTP} from 'store/modules/profile/profile.actions';

import CONFIG from 'utils/config';

const initialValues = {
  currentEmail: '',
  newEmail: '',
};

const EditEmailScreen = () => {
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();

  const navigation = useNavigation();

  const customer = useReduxSelector(state => state.customer.data);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const FormSchema = Yup.object().shape({
    currentEmail: Yup.string(),
    newEmail: Yup.string()
      .email('error_0')
      .test('check', 'different-email', value => {
        if (value !== undefined && customer.email !== null) {
          return !customer.email.toLowerCase().includes(value.toLowerCase());
        }
        return true;
      })
      .required('error_2'),
  });

  const {
    handleSubmit,
    handleBlur,
    handleChange,
    touched,
    errors,
    values,
    isValid,
    setFieldValue,
  } = useFormik({
    initialValues,
    validateOnMount: false,
    validationSchema: FormSchema,
    onSubmit: formValues => {
      const {newEmail} = formValues;
      updateEmailUser(newEmail);
    },
  });

  useEffect(() => {
    setCustomerData();
  }, [customer]);

  const setCustomerData = () => {
    if (customer !== null) {
      const customerEmail = customer.email ? customer.email : '';
      setFieldValue('currentEmail', customerEmail);
    }
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const getButtonActionState = () => {
    if (isValid) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const updateEmailUser = async newEmail => {
    try {
      setShowLoader(true);
      const params = {
        channel: 'SMS',
        email: newEmail,
      };
      console.log(params);
      await dispatch(setupOTP(params)).unwrap();
      setShowLoader(false);
      goToPage('EditEmailConfirm');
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
        <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
          <View style={styles.content}>
            <Text style={styles.title}>{t('editEmail.label_1')}</Text>

            <Text style={styles.label}>{t('editEmail.label_2')}</Text>
            <FormInput
              name={`name`}
              holderMode={true}
              placeholder={values.currentEmail}
              value={values.currentEmail}
              editable={false}
              keyboardType={`default`}
              onChange={handleChange('currentEmail')}
            />

            {errors.currentEmail && touched.currentEmail ? (
              <Text style={styles.textError}>
                {t(`editEmail.${errors.currentEmail}`)}
              </Text>
            ) : null}

            <Text style={styles.label}>{t('editEmail.label_3')}</Text>
            <FormInput
              name={`name`}
              holderMode={true}
              placeholder={``}
              value={values.newEmail}
              keyboardType={`email-address`}
              onChange={handleChange('newEmail')}
              onBlur={handleBlur('newEmail')}
              testID={'email'}
            />

            {errors.newEmail && touched.newEmail ? (
              <Text style={styles.textError}>
                {t(`editEmail.${errors.newEmail}`)}
              </Text>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>

      <View style={styles.button}>
        <Button
          onPress={handleSubmit}
          text={t('editEmail.label_4')}
          variant={`primary`}
          state={getButtonActionState()}
        />
      </View>
    </View>
  );
};

export default EditEmailScreen;
