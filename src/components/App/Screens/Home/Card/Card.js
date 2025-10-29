import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {useReduxSelector, useReduxDispatch} from 'store';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import {View, Text, Switch} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {setCreditCardStatus} from 'services/TRICOT/TRICOR048';

import {GRAY_0, GREEN, WHITE} from 'utils/colors';
import styles from './styles';

import Balance from './Balance';
import {setupCustomer} from 'store/modules/customer/customer.actions';
import CardNumberFormat from 'components/Shared/CardNumberFormat/CardNumberFormat';

const Card = props => {
  const {title, entityCode, productCode, openModalAmount} = props;

  const {t} = useTranslation();
  const dispatch = useReduxDispatch();

  const {rut} = useReduxSelector(state => state.authentication.credentials);
  const token = useReduxSelector(state => state.authentication.token);
  const customer = useReduxSelector(state => state.customer.data);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );

  const [alertData, setAlertData] = useState(null);
  const [isCardEnabled, setIsCardEnabled] = useState(true);
  const [maskedCard, setMaskedCard] = useState('');

  const showAlertMessage = (titleText, summary) => {
    setAlertData({title: titleText, summary, show: true});
  };

  useEffect(() => {
    if (customer !== null) {
      setCardInformation(customer);
    }
  }, [customer]);

  const setCardInformation = data => {
    if (data.creditCardStatusCode !== null) {
      if (data.creditCardStatusCode === 0) {
        setIsCardEnabled(true);
      } else if (data.creditCardStatusCode === 22) {
        setIsCardEnabled(false);
      }
    }
    if (data.maskedCreditCardNumber) {
      setMaskedCard(data.maskedCreditCardNumber);
    }
  };

  const onChangeCardStatus = async state => {
    try {
      props.onLoader();
      setIsCardEnabled(previousState => !previousState);

      const params = {
        rut,
        entityCode,
        productCode,
        token,
        access_token,
        state,
      };
      const response = await setCreditCardStatus(params, dispatch);
      if (response.code === 0) {
        await dispatch(setupCustomer()).unwrap();
      }
      props.loaderCancel();
    } catch (error) {
      props.loaderCancel();
      showAlertMessage('Error', t('cardInformation.label_12'));
      setIsCardEnabled(!state);
    }
  };

  return (
    <View style={{marginBottom: 15}}>
      <InfoAlert
        data={alertData}
        confirmText={t('cardInformation.btn0')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <View style={styles.section1}>
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle} numberOfLines={1} adjustsFontSizeToFit>
            {title}
          </Text>
          <CardNumberFormat value={maskedCard} color={'black'} />
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.subheader}>
            {t('cardInformation.statusLabel')}
          </Text>
          <Switch
            style={styles.statusSwitch}
            trackColor={{false: GRAY_0, true: GREEN}}
            ios_backgroundColor={GRAY_0}
            thumbColor={WHITE}
            onValueChange={onChangeCardStatus}
            value={isCardEnabled}
            testID={'switchState'}
          />
        </View>
      </View>

      <Balance openModalAmount={openModalAmount} />
    </View>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  entityCode: PropTypes.number.isRequired,
  productCode: PropTypes.number.isRequired,
  openModalAmount: PropTypes.func,
  onLoader: PropTypes.func,
  loaderCancel: PropTypes.func,
  toggleCardStatus: PropTypes.func,
};

export default Card;
