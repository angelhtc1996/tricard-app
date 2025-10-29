import React, {useState} from 'react';
import {View, Text, Modal, Image, ActivityIndicator} from 'react-native';
import Button from 'components/Shared/Buttons/Button/Button';
import VerificationCode from 'components/Shared/VerificationCode/VerificationCode';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import PhoneIcon from 'assets/images/phone-icon.webp';
import styles from './styles';
import {useReduxSelector, useReduxDispatch} from 'store';
import {validateWithdrawalOTP} from 'services/TRICOT/TRICOR084';
import {RED} from 'utils/colors';
import normalize from 'react-native-normalize';

const ModalOTP = props => {
  const {t} = useTranslation();
  const {modalVisible, maskedPhone, onSubmit, backHome} = props;
  const dispatch = useReduxDispatch();

  const customer = useReduxSelector(state => state.customer.data);
  const token = useReduxSelector(state => state.authentication.token);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );
  const beginning = useReduxSelector(state => state.withdrawal.beginning);

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleError = e => {
    let parseError = e.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      setError(t(parseError[1]));
    } else {
      setError(error);
    }
  };

  const checkCode = async () => {
    setError('');
    if (code.length !== 6) {
      setError('Código incompleto');
    } else if (code.length === 6) {
      setLoading(true);
      try {
        const params = {
          code,
          processId: beginning.processId,
          token,
          access_token,
          identificationNumber: customer.identificationNumber,
        };
        const response = await validateWithdrawalOTP(params, dispatch);
        if (response.code === 0) {
          onSubmit();
        } else {
          handleError(response.description);
        }
        setLoading(false);
      } catch (e) {
        setLoading(false);
        handleError(e.message);
      }
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={modalVisible}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.title}>Código OTP enviado a su teléfono</Text>
          <Text style={styles.modalText}>
            Para verificar tu identidad te hemos enviado un código al teléfono:
          </Text>

          <View style={styles.phoneContainer}>
            <Image source={PhoneIcon} style={styles.icon} />
            <Text style={styles.phoneText}>{maskedPhone}</Text>
          </View>

          <Text style={styles.label}>Ingresar código</Text>
          <View style={styles.verificationContainer}>
            <VerificationCode
              testID={'verification-code'}
              onChange={value => {
                setCode(value);
                setError('');
              }}
            />
          </View>
          {error !== '' && <Text style={styles.errorLabel}>{error}</Text>}
          {loading && (
            <View style={{margin: normalize(10)}}>
              <ActivityIndicator size="small" color={RED} />
            </View>
          )}
          <Button
            testID={'confirmOtpBtn'}
            text="Confirmar"
            state={false}
            onPress={checkCode}
            variant={'primary'}
          />
          <Button
            text="Volver al inicio"
            state={false}
            onPress={() => backHome()}
            variant={'secondary'}
          />
        </View>
      </View>
    </Modal>
  );
};

export default ModalOTP;
