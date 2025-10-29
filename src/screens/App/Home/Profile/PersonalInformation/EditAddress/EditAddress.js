import React, {useEffect, useState} from 'react';
import styles from './styles';

import {View, Text, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {Formik} from 'formik';
import * as Yup from 'yup';

import {useReduxSelector, useReduxDispatch} from 'store';

import Loader from 'components/Shared/Loader/Loader';
import ModalConfirm from 'components/Shared/ModalConfirm/ModalConfirm';
import FormInput from 'components/Shared/FormInput/FormInput';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import Button from 'components/Shared/Buttons/Button/Button';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {
  setupCommunes,
  setupRegions,
  setupUpdatePersonalData,
} from 'store/modules/profile/profile.actions';
import {setupCustomer} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';

const EditAddressScreen = () => {
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();

  const FormSchema = Yup.object().shape({
    street: Yup.string()
      .required('required')
      .matches(/^[a-zA-ZÀ-ÿ\u00f1\u00d1\s\d{9}]+$/, 'type-error'),
    number: Yup.number().required('required').typeError('type-error'),
  });

  const customer = useReduxSelector(state => state.customer.data);
  const regions = useReduxSelector(state => state.profile.regions);
  const communes = useReduxSelector(state => state.profile.communes);

  const [modalConfirmData, setModalConfirmData] = useState({});
  const [showLoader, setShowLoader] = useState(false);

  const [countryCode, setCountryCode] = useState(null);
  const [userMaritalStatusCode, setMaritalStatusCode] = useState(null);

  const [initialValues, setInitialValues] = useState({});
  const [street, setStreet] = useState(null);
  const [number, setNumber] = useState(null);
  const [apartment, setApartment] = useState(null);
  const [reference, setReference] = useState(null);

  const [communeCode, setCommuneCode] = useState(null);
  const [regionCode, setRegionCode] = useState(null);
  const [alertData, setAlertData] = useState(null);

  const handleError = error => {
    const parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      setAlertData({
        title: t(parseError[0]),
        summary: t(parseError[1]),
        show: true,
      });
    }
  };

  useEffect(() => {
    const setRegion = async () => {
      try {
        await dispatch(setupRegions()).unwrap();
      } catch (error) {
        handleError(error.message);
      }
    };
    setRegion();
  }, []);

  useEffect(() => {
    setCustomerData();
  }, [customer]);

  useEffect(() => {
    const setCommune = async () => {
      try {
        if (regionCode) {
          await dispatch(setupCommunes(regionCode)).unwrap();
        }
      } catch (error) {
        handleError(error.message);
      }
    };
    setCommune();
  }, [regionCode]);

  const setCustomerData = () => {
    if (customer !== null && customer.address !== null) {
      setCountryCode(customer.countryCode);
      setMaritalStatusCode(customer.maritalStatusCode);

      setStreet(customer.address.street);
      setNumber(customer.address.number);
      setApartment(customer.address.apartment);
      setReference(customer.address.reference);

      setCommuneCode(customer.address.communeCode);
      setRegionCode(customer.address.regionCode);

      setInitialValues({
        street: customer.address.street,
        number: customer.address.number,
      });
    }
  };

  const handleDropDown = (mode, index) => {
    if (
      mode === 0 &&
      validateArray(regions) &&
      regions[index] != null &&
      regions[index].value != null
    ) {
      const code = parseInt(regions[index].value);
      setRegionCode(code);
      if (code !== regionCode) {
        setCommuneCode(0);
      }
    } else if (
      mode === 1 &&
      validateArray(communes) &&
      communes[index] != null &&
      communes[index].value != null
    ) {
      const code = parseInt(communes[index].value);
      setCommuneCode(code);
    }
  };

  const validateForm = async () => {
    try {
      setShowLoader(true);
      const data = {
        maritalStatusCode: userMaritalStatusCode,
        countryCode: countryCode,
        regionCode: regionCode,
        communeCode: communeCode,
        street: street,
        number: number,
        apartment: apartment,
        reference: reference,
      };

      await dispatch(setupUpdatePersonalData(data)).unwrap();
      await dispatch(setupCustomer()).unwrap();
      setShowLoader(false);
      setModalConfirmData({
        show: true,
        approved: true,
        message: t('editAddress.update-success'),
      });
    } catch (e) {
      setShowLoader(false);
      const parseError = e.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        setModalConfirmData({
          show: true,
          approved: false,
          message: t(parseError[1]),
        });
      } else {
        setModalConfirmData({
          show: true,
          approved: false,
          message: e.message,
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      {showLoader && <Loader show={showLoader} />}

      <ModalConfirm
        onCancel={() => setModalConfirmData(null)}
        data={modalConfirmData}
        buttonText={t('back')}
      />

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={FormSchema}
        validateOnMount={false}
        onSubmit={validateForm}>
        {({
          setFieldValue,
          handleBlur,
          handleSubmit,
          _values,
          errors,
          touched,
          isValid,
        }) => (
          <View style={{flex: 1}}>
            <ScrollView bounces={false}>
              <View style={styles.content}>
                <Text style={styles.label}>{t('editAddress.label_1')}</Text>
                <FormInput
                  testID={'street'}
                  name={'street'}
                  holderMode={true}
                  value={street}
                  placeholder={''}
                  keyboardType={'default'}
                  onBlur={handleBlur('street')}
                  maxLength={30}
                  onChange={value => {
                    setFieldValue('street', value);
                    setStreet(value);
                  }}
                />

                {errors.street && touched.street ? (
                  <Text style={styles.textError}>
                    {t(`editAddress.street.${errors.street}`)}
                  </Text>
                ) : null}

                <Text style={styles.label}>{t('editAddress.label_2')}</Text>
                <FormInput
                  testID={'number'}
                  name={'number'}
                  holderMode={true}
                  value={number}
                  placeholder={''}
                  keyboardType={'numeric'}
                  onBlur={handleBlur('number')}
                  maxLength={30}
                  onChange={value => {
                    setFieldValue('number', value);
                    setNumber(value);
                  }}
                />

                {errors.number && touched.number ? (
                  <Text style={styles.textError}>
                    {t(`editAddress.number.${errors.number}`)}
                  </Text>
                ) : null}

                <Text style={styles.label}>{t('editAddress.label_3')}</Text>
                <FormInput
                  testID={'apartment'}
                  name={'apartment'}
                  holderMode={true}
                  value={apartment}
                  placeholder={''}
                  keyboardType={'default'}
                  maxLength={30}
                  onChange={value => setApartment(value)}
                />

                <Text style={styles.label}>{t('editAddress.label_4')}</Text>
                <FormInput
                  testID={'reference'}
                  name={'reference'}
                  holderMode={true}
                  value={reference}
                  placeholder={''}
                  keyboardType={'default'}
                  maxLength={30}
                  onChange={value => setReference(value)}
                />

                <Text style={styles.label}>{t('editAddress.label_5')}</Text>
                <Dropdown
                  testID={'region'}
                  title={t('editAddress.label_8')}
                  summary={t('editAddress.label_9')}
                  values={regions}
                  defaultIndexValue={regionCode}
                  onSelected={index => {
                    handleDropDown(0, index);
                  }}
                />

                <Text style={styles.label}>{t('editAddress.label_6')}</Text>
                <Dropdown
                  testID={'commune'}
                  title={t('editAddress.label_10')}
                  summary={t('editAddress.label_11')}
                  defaultIndexValue={communeCode}
                  values={communes}
                  onSelected={index => {
                    handleDropDown(1, index);
                  }}
                />
              </View>
            </ScrollView>
            <View style={styles.saveBtn}>
              <Button
                onPress={handleSubmit}
                text={t('editAddress.label_7')}
                variant={'primary'}
                state={isValid ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
              />
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
};

export default EditAddressScreen;
