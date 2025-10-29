import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';

import {View, Text, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import Loader from 'components/Shared/Loader/Loader';
import ModalConfirm from 'components/Shared/ModalConfirm/ModalConfirm';
import FormInput from 'components/Shared/FormInput/FormInput';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import Button from 'components/Shared/Buttons/Button/Button';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';

import {setupCustomer} from 'store/modules/customer/customer.actions';

import {
  setupProfessions,
  setupOccupations,
  setupActivities,
  setupFundorigins,
  setupCommercialStatuses,
  setupUpdateCommercialData,
} from 'store/modules/profile/profile.actions';

import {validateArray} from 'utils/utils/validateArray';

import CONFIG from 'utils/config';

const CommercialDataScreen = () => {
  const {t} = useTranslation();
  const dispatch = useReduxDispatch();

  const customer = useReduxSelector(state => state.customer.data);
  const professions = useReduxSelector(state => state.profile.professions);
  const occupations = useReduxSelector(state => state.profile.occupations);
  const activities = useReduxSelector(state => state.profile.activities);
  const fundorigins = useReduxSelector(state => state.profile.fundorigins);
  const commercial = useReduxSelector(
    state => state.profile.commercialStatuses,
  );

  const [modalConfirmData, setModalConfirmData] = useState({});
  const [showLoader, setShowLoader] = useState(false);

  const [userProfessionCode, setUserProfessionCode] = useState(null);
  const [userOccupationCode, setUserOccupationCode] = useState(null);
  const [userActivityCode, setUserActivityCode] = useState(null);
  const [userFundOriginCode, setUserFundOriginCode] = useState(null);
  const [userCommercialTypeCode, setCommercialTypeCode] = useState(null);
  const [userEnterpriseName, setUserEnterpriseName] = useState(null);
  const [alertData, setAlertData] = useState(null);

  useEffect(() => {
    const setData = async () => {
      setShowLoader(true);
      try {
        await dispatch(setupProfessions()).unwrap();
        await dispatch(setupOccupations()).unwrap();
        await dispatch(setupActivities()).unwrap();
        await dispatch(setupFundorigins()).unwrap();
        await dispatch(setupCommercialStatuses()).unwrap();
        setShowLoader(false);
      } catch (error) {
        handleError(error.message);
        setShowLoader(false);
      }
    };
    setData();
  }, []);

  useEffect(() => {
    setCustomerData();
  }, [customer]);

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

  const setCustomerData = () => {
    if (customer !== null) {
      setUserEnterpriseName(customer.enterpriseName);
      setCommercialTypeCode(customer.commercialTypeCode);
      setUserFundOriginCode(customer.fundOriginCode);
      if (customer.professionalInformation !== null) {
        const pInfo = customer.professionalInformation;
        setUserProfessionCode(pInfo.professionCode);
        setUserOccupationCode(pInfo.occupationCode);
        setUserActivityCode(pInfo.activityCode);
      }
    }
  };

  const handleDropDown = (mode, index) => {
    if (mode === 0) {
      if (validateArray(professions)) {
        if (professions[index] != null && professions[index].value != null) {
          const code = parseInt(professions[index].value);
          setUserProfessionCode(code);
        }
      }
    } else if (mode === 1) {
      if (validateArray(occupations)) {
        if (occupations[index] != null && occupations[index].value != null) {
          const code = parseInt(occupations[index].value);
          setUserOccupationCode(code);
        }
      }
    } else if (mode === 2) {
      if (validateArray(activities)) {
        if (activities[index] != null && activities[index].value != null) {
          const code = parseInt(activities[index].value);
          setUserActivityCode(code);
        }
      }
    } else if (mode === 3) {
      if (validateArray(fundorigins)) {
        if (fundorigins[index] != null && fundorigins[index].value != null) {
          const code = parseInt(fundorigins[index].value);
          setUserFundOriginCode(code);
        }
      }
    } else if (mode === 4) {
      if (validateArray(commercial)) {
        if (commercial[index] != null && commercial[index].value != null) {
          const code = parseInt(commercial[index].value);
          setCommercialTypeCode(code);
        }
      }
    }
  };

  const validateForm = async () => {
    try {
      setShowLoader(true);
      const data = {
        professionCode: userProfessionCode,
        occupationCode: userOccupationCode,
        activityCode: userActivityCode,
        commercialTypeCode: userCommercialTypeCode,
        enterpriseName: userEnterpriseName,
        fundOriginCode: userFundOriginCode,
      };
      await dispatch(setupUpdateCommercialData(data)).unwrap();
      await dispatch(setupCustomer()).unwrap();
      setShowLoader(false);
      setModalConfirmData({
        show: true,
        approved: true,
        message: t('commercialData.update-success'),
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

      <KeyboardAwareScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="always"
        bounces={false}>
        <ScrollView bounces={false}>
          <View style={styles.content}>
            <Text style={styles.label}>{t('commercialData.label_1')}</Text>
            <Dropdown
              testID={'profession'}
              title={t('commercialData.label_13')}
              summary={t('commercialData.label_8')}
              defaultIndexValue={userProfessionCode}
              values={professions}
              onSelected={index => {
                handleDropDown(0, index);
              }}
            />

            <Text style={styles.label}>{t('commercialData.label_2')}</Text>
            <Dropdown
              testID={'occupation'}
              title={t('commercialData.label_14')}
              summary={t('commercialData.label_9')}
              values={occupations}
              defaultIndexValue={userOccupationCode}
              onSelected={index => {
                handleDropDown(1, index);
              }}
            />

            <Text style={styles.label}>{t('commercialData.label_3')}</Text>
            <Dropdown
              testID={'activity'}
              title={t('commercialData.label_15')}
              summary={t('commercialData.label_10')}
              defaultIndexValue={userActivityCode}
              values={activities}
              onSelected={index => {
                handleDropDown(2, index);
              }}
            />

            <Text style={styles.label}>{t('commercialData.label_4')}</Text>
            <Dropdown
              testID={'fundOrigin'}
              title={t('commercialData.label_16')}
              summary={t('commercialData.label_11')}
              defaultIndexValue={userFundOriginCode}
              values={fundorigins}
              onSelected={index => {
                handleDropDown(3, index);
              }}
            />

            <Text style={styles.label}>{t('commercialData.label_5')}</Text>
            <Dropdown
              testID={'commercialType'}
              title={t('commercialData.label_17')}
              summary={t('commercialData.label_12')}
              defaultIndexValue={userCommercialTypeCode}
              values={commercial}
              onSelected={index => {
                handleDropDown(4, index);
              }}
            />

            <Text style={styles.label}>{t('commercialData.label_6')}</Text>
            <FormInput
              testID={'company'}
              name={'company'}
              holderMode={true}
              placeholder={`${
                userEnterpriseName != null ? userEnterpriseName : ''
              }`}
              value={userEnterpriseName != null ? userEnterpriseName : ''}
              keyboardType={'default'}
              maxLength={40}
              onChange={value => setUserEnterpriseName(value)}
            />
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>
      <View style={styles.saveBtn}>
        <Button
          onPress={() => validateForm()}
          text={t('commercialData.label_7')}
          variant={'primary'}
          state={CONFIG.BTNSTATE[0]}
        />
      </View>
    </View>
  );
};

export default CommercialDataScreen;
