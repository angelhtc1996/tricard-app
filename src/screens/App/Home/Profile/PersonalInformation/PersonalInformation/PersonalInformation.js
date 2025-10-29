import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';

import {View, Text, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation, useFocusEffect} from '@react-navigation/native';

import Loader from 'components/Shared/Loader/Loader';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import Button from 'components/Shared/Buttons/Button/Button';
import AddressSelector from 'components/App/Screens/Profile/AddressSelector/AddressSelector';
import ModalConfirm from 'components/Shared/ModalConfirm/ModalConfirm';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {setupCustomer} from 'store/modules/customer/customer.actions';
import {
  setupMaritalStatuses,
  setupCountries,
  setupUpdatePersonalData,
} from 'store/modules/profile/profile.actions';

import {getRutFormat} from 'utils/utils/getRutFormat';
import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';

const PersonalInformationScreen = () => {
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();
  const navigation = useNavigation();

  const customer = useReduxSelector(state => state.customer.data);
  const maritalStatuses = useReduxSelector(
    state => state.profile.maritalStatuses,
  );
  const countries = useReduxSelector(state => state.profile.countries);

  const [showLoader, setShowLoader] = useState(false);

  const [userName, setUserName] = useState('');
  const [userRut, setUserRut] = useState('');

  const [countryCode, setCountryCode] = useState(null);
  const [userMaritalStatusCode, setMaritalStatusCode] = useState(null);

  const [userAddress, setUserAddress] = useState('');
  const [userRegionCode, setUserRegionCode] = useState(null);
  const [userCommuneCode, setUserCommuneCode] = useState(null);
  const [userStreet, setUserStreet] = useState(null);
  const [userNumber, setUserNumber] = useState(null);
  const [userApartment, setUserApartment] = useState(null);
  const [userTown, setUserTown] = useState(null);
  const [userReference, setUserReference] = useState(null);

  const [modalConfirmData, setModalConfirmData] = useState({});
  const [alertData, setAlertData] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadCustomerInformation();
    }, []),
  );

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
    const setData = async () => {
      try {
        await dispatch(setupMaritalStatuses()).unwrap();
        await dispatch(setupCountries()).unwrap();
      } catch (error) {
        handleError(error.message);
      }
    };
    setData();
  }, []);

  useEffect(() => {
    setCustomerData();
  }, [customer]);

  const loadCustomerInformation = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupCustomer()).unwrap();
      setShowLoader(false);
    } catch (error) {
      setShowLoader(false);
      handleError(error.message);
    }
  };

  const setCustomerData = () => {
    if (customer != null) {
      const name = customer.name ? customer.name : '';
      const firstLastname = customer.firstLastname
        ? customer.firstLastname
        : '';
      const secondLastname = customer.secondLastname
        ? customer.secondLastname
        : '';
      const customerName = `${name} ${firstLastname} ${secondLastname}`;
      const customerRut = customer.identificationNumber
        ? customer.identificationNumber
        : '';

      const customerCountryCode = customer.countryCode
        ? customer.countryCode
        : null;
      const customerMaritalStatusCode = customer.maritalStatusCode
        ? customer.maritalStatusCode
        : null;

      const customerAddress = customer.address
        ? `${customer.address.street} ${customer.address.number}, ${customer.address.communeName}, ${customer.address.regionName}`
        : '';

      setUserName(customerName);
      setUserRut(getRutFormat(customerRut));

      setCountryCode(customerCountryCode);
      setMaritalStatusCode(customerMaritalStatusCode);

      if (customer.address != null) {
        const customerRegionCode = customer.address.regionCode
          ? customer.address.regionCode
          : null;
        const customerCommuneCode = customer.address.communeCode
          ? customer.address.communeCode
          : null;
        const customerStreet = customer.address.street
          ? customer.address.street
          : null;
        const customerNumber = customer.address.number
          ? customer.address.number
          : null;
        const customerApartment = customer.address.apartment
          ? customer.address.apartment
          : null;
        const customerTown = customer.address.town
          ? customer.address.town
          : null;
        const customerReference = customer.address.reference
          ? customer.address.reference
          : null;

        setUserAddress(customerAddress);
        setUserRegionCode(customerRegionCode);
        setUserCommuneCode(customerCommuneCode);
        setUserStreet(customerStreet);
        setUserNumber(customerNumber);
        setUserApartment(customerApartment);
        setUserTown(customerTown);
        setUserReference(customerReference);
      }
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
    }
  };

  const handleDropDown = (mode, index) => {
    if (mode === 0) {
      if (validateArray(countries)) {
        if (countries[index] != null && countries[index].value != null) {
          const code = parseInt(countries[index].value);
          setCountryCode(code);
        }
      }
    } else if (mode === 1) {
      if (validateArray(maritalStatuses)) {
        if (
          maritalStatuses[index] != null &&
          maritalStatuses[index].value != null
        ) {
          const mCode = parseInt(maritalStatuses[index].value);
          setMaritalStatusCode(mCode);
        }
      }
    }
  };

  const validateForm = async () => {
    try {
      setShowLoader(true);
      const data = {
        maritalStatusCode: userMaritalStatusCode,
        countryCode: countryCode,
        regionCode: userRegionCode,
        communeCode: userCommuneCode,
        street: userStreet,
        number: userNumber,
        apartment: userApartment,
        town: userTown,
        reference: userReference,
      };

      await dispatch(setupUpdatePersonalData(data)).unwrap();
      await dispatch(setupCustomer()).unwrap();
      setShowLoader(false);

      setModalConfirmData({
        show: true,
        approved: true,
        message: t('personalInformation.update-success'),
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

      <View style={styles.content}>
        <ScrollView bounces={false}>
          <View style={styles.infoContainer}>
            <Text style={styles.label}>{t('personalInformation.label_1')}</Text>
            <Text style={styles.summary}>{userName}</Text>

            <Text style={styles.label}>{t('personalInformation.label_2')}</Text>
            <Text style={styles.summary}>{userRut}</Text>
          </View>

          <Text style={styles.label}>{t('personalInformation.label_3')}</Text>
          <Dropdown
            testID={'country'}
            title={t('personalInformation.label_9')}
            summary={t('personalInformation.label_7')}
            defaultIndexValue={countryCode}
            values={countries}
            onSelected={index => {
              handleDropDown(0, index);
            }}
          />

          <Text style={styles.label}>{t('personalInformation.label_4')}</Text>
          <Dropdown
            testID={'maritalStatus'}
            title={t('personalInformation.label_10')}
            summary={t('personalInformation.label_8')}
            defaultIndexValue={userMaritalStatusCode}
            values={maritalStatuses}
            onSelected={index => {
              handleDropDown(1, index);
            }}
          />

          <Text style={styles.label}>{t('personalInformation.label_5')}</Text>
          <AddressSelector
            defaultValue={userAddress}
            onPress={() => goToPage('EditAddress')}
          />
        </ScrollView>

        <View style={styles.saveBtn}>
          <Button
            onPress={() => validateForm()}
            text={t('personalInformation.label_6')}
            variant={'primary'}
            state={CONFIG.BTNSTATE[0]}
          />
        </View>
      </View>
    </View>
  );
};

export default PersonalInformationScreen;
