import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {View} from 'react-native';
import 'i18n/i18n';
import {useTranslation} from 'react-i18next';
import * as Keychain from 'react-native-keychain';
import ConfirmAlert from 'components/Shared/Alerts/ConfirmAlert/ConfirmAlert';
import CONFIG from 'utils/config';

const Biometric = props => {
  const {t} = useTranslation();

  const [confirmAlertData, setConfirmAlertData] = useState(null);
  const [fingerprintAvailable, setFingerprintAvailable] = useState(false);

  const BiometryTypes = ['TouchID', 'FaceID', 'Fingerprint'];

  useEffect(() => {
    if (CONFIG.BIOMETRICENABLED) {
      checkBiometricsExits();
    }
  }, []);

  useEffect(() => {
    if (fingerprintAvailable) {
      authenticate();
    }
  }, [fingerprintAvailable]);

  const checkBiometricsExits = async () => {
    try {
      const biometryType = await Keychain.getSupportedBiometryType();
      let supported = BiometryTypes.includes(biometryType);

      if (supported) {
        Keychain.setGenericPassword(
          CONFIG.BIOMETRICUSERNAME,
          CONFIG.BIOMETRICPASSWORD,
          {
            service: CONFIG.BIOMETRICSERVICE,
            accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
            accessible: Keychain.ACCESSIBLE.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,
          },
        );
      }
      setFingerprintAvailable(supported);
    } catch (e) {
      setFingerprintAvailable(false);
    }
  };

  const authenticate = async () => {
    Keychain.getGenericPassword({
      service: CONFIG.BIOMETRICSERVICE,
      authenticationPrompt: {
        title: props.description || t('biometric.label_0'),
      },
    })
      .then(result => {
        if (!result) {
          //failed
          setConfirmAlertData({
            title: t('biometric.label_2'),
            summary: t('biometric.label_1'),
            show: true,
          });
        }
        if (typeof result !== 'boolean') {
          // passed
          props.onBiometricValidation();
        }
      })
      .catch(async error => {
        if ((await Keychain.getSupportedBiometryType()) === null) {
          return;
        }
        if (
          error.message ===
          'The user name or passphrase you entered is not correct.'
        ) {
          // invalid biometric credentials after 3 attemps
          console.log('Invalid biometric credentials after 3 attemps');
        }
        if (error.message === 'User canceled the operation') {
          // cancelled by user
          console.log('cancelled by user');
        }
      });
  };

  return (
    <View>
      <ConfirmAlert
        data={confirmAlertData}
        confirmText={t('biometric.btn0')}
        cancelText={t('biometric.btn1')}
        onConfirm={() => {
          setConfirmAlertData({title: '', summary: '', show: false});
          authenticate();
        }}
        onCancel={() =>
          setConfirmAlertData({title: '', summary: '', show: false})
        }
      />
    </View>
  );
};

Biometric.propTypes = {
  description: PropTypes.string,
  onBiometricValidation: PropTypes.func.isRequired,
};

export default Biometric;
