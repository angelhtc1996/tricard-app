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
  currentPhoneNumber: '',
  newPhoneNumber: '',
};

const EditPhoneScreen = () => {
  const {t} = useTranslation();

  const navigation = useNavigation();

  const dispatch = useReduxDispatch();

  const customer = useReduxSelector(state => state.customer.data);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const FormSchema = Yup.object().shape({
    currentPhoneNumber: Yup.string(),
    newPhoneNumber: Yup.string()
      .matches(/\d{9}$/, 'error_0')
      .matches(/^9[4-9]/, 'error_0')
      .test('check', 'different-mobile', value => {
        if (value !== undefined && customer.mobilePhoneNumber !== null) {
          return !customer.mobilePhoneNumber
            .toLowerCase()
            .includes(value.toLowerCase());
        }
        return true;
      })
      .typeError('error_0')
      .min(9, 'error_0')
      .max(9, 'error_1')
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
    validationSchema: FormSchema,
    onSubmit: formValues => {
      const {newPhoneNumber} = formValues;
      updatePhoneNumber(newPhoneNumber);
    },
  });

  useEffect(() => {
    setCustomerData();
  }, [customer]);

  const setCustomerData = () => {
    if (customer != null) {
      const customerPhoneNumber = customer.mobilePhoneNumber
        ? customer.mobilePhoneNumber
        : '';
      setFieldValue('currentPhoneNumber', customerPhoneNumber);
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

  const updatePhoneNumber = async newPhoneNumber => {
    try {
      setShowLoader(true);
      const params = {
        channel: 'EMAIL',
        phone: newPhoneNumber,
      };
      await dispatch(setupOTP(params)).unwrap();
      setShowLoader(false);
      goToPage('EditPhoneConfirm');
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
            <Text style={styles.title}>{t('editPhone.label_1')}</Text>

            <Text style={styles.label}>{t('editPhone.label_2')}</Text>
            <FormInput
              name={`name`}
              holderMode={true}
              placeholder={values.currentPhoneNumber}
              value={values.currentPhoneNumber}
              editable={false}
              keyboardType={`default`}
              maxLength={9}
              onChange={handleChange('currentPhoneNumber')}
            />

            {errors.currentPhoneNumber && touched.currentPhoneNumber ? (
              <Text style={styles.textError}>
                {t(`editPhone.${errors.currentPhoneNumber}`)}
              </Text>
            ) : null}

            <Text style={styles.label}>{t('editPhone.label_3')}</Text>
            <FormInput
              name={`newPhoneNumber`}
              holderMode={true}
              placeholder={``}
              editable={true}
              value={values.newPhoneNumber}
              keyboardType={`numeric`}
              onBlur={handleBlur('newPhoneNumber')}
              maxLength={9}
              onChange={handleChange('newPhoneNumber')}
              testID={'phone'}
            />

            {errors.newPhoneNumber && touched.newPhoneNumber ? (
              <Text style={styles.textError}>
                {t(`editPhone.${errors.newPhoneNumber}`)}
              </Text>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>

      <View style={styles.button}>
        <Button
          onPress={handleSubmit}
          text={t('editPhone.label_5')}
          variant={`primary`}
          state={getButtonActionState()}
        />
      </View>
    </View>
  );
};

export default EditPhoneScreen;
