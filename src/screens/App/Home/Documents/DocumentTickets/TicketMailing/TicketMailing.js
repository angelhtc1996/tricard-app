import React, {useEffect, useRef, useState} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';
import {View, Image, Text, ScrollView} from 'react-native';

import {useFormik} from 'formik';
import * as Yup from 'yup';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useNavigation, useRoute} from '@react-navigation/native';

import Button from 'components/Shared/Buttons/Button/Button';
import FormInput from 'components/Shared/FormInput/FormInput';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import MailImage from 'assets/images/mail.webp';

import {sendEmailDocument} from 'store/modules/customer/customer.actions';

import CONFIG from 'utils/config';

const initialValues = {
  email: '',
};

const TicketMailingScreen = () => {
  const {t} = useTranslation();

  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useReduxDispatch();

  const inputRef = useRef(null);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [folio, setFolio] = useState(null);

  const FormSchema = Yup.object().shape({
    email: Yup.string().email('error_0').required('error_1'),
  });

  const {handleSubmit, handleChange, touched, errors, values, isValid} =
    useFormik({
      initialValues,
      validationSchema: FormSchema,
      onSubmit: formValues => {
        const {email} = formValues;
        sendEmail(email);
      },
    });

  useEffect(() => {
    if (route != null && route.params != null && route.params.folio != null) {
      setFolio(route.params.folio);
    }
  }, []);

  const getButtonActionState = () => {
    if (isValid) {
      return CONFIG.BTNSTATE[0];
    }
    return CONFIG.BTNSTATE[1];
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const sendEmail = async email => {
    if (email == null || folio == null) {
      showAlertMessage(
        t('ticketMailing.error_title'),
        t('ticketMailing.error_2'),
      );
      return;
    }

    try {
      setShowLoader(true);
      const params = {
        folio,
        email,
      };
      const response = await dispatch(sendEmailDocument(params)).unwrap();
      setShowLoader(false);
      if (response != null) {
        navigation.goBack();
      } else {
        showAlertMessage(
          t('ticketMailing.error_title'),
          t('ticketMailing.error_2'),
        );
      }
    } catch (_error) {
      // console.log(e.message);
      setShowLoader(false);
      showAlertMessage(
        t('ticketMailing.error_title'),
        t('ticketMailing.error_2'),
      );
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

      <KeyboardAwareScrollView bounces={false}>
        <ScrollView
          style={{flex: 1}}
          bounces={false}
          showsVerticalScrollIndicator={true}>
          <Image source={MailImage} style={styles.img} />
          <Text style={styles.title}>{t('ticketMailing.label_0')}</Text>
          <Text style={styles.summary}>{t('ticketMailing.label_1')}</Text>

          <View style={styles.inputContainer}>
            <FormInput
              ref={inputRef}
              name={`email`}
              placeholder={t('ticketMailing.placeholder')}
              value={values.email}
              keyboardType={`email-address`}
              maxLength={40}
              onChange={handleChange('email')}
            />

            {errors.email && touched.email ? (
              <Text style={styles.textError}>
                {t(`ticketMailing.${errors.email}`)}
              </Text>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>

      <View style={styles.button}>
        <Button
          onPress={handleSubmit}
          text={t('ticketMailing.btn')}
          variant={`primary`}
          state={getButtonActionState()}
        />
      </View>
    </View>
  );
};

export default TicketMailingScreen;
