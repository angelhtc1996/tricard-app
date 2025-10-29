import React from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Text, Image} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import ShareImage from 'assets/images/share-white.png';
import MailImage from 'assets/images/mail_white.webp';

const FooterShare = props => {
  const {t} = useTranslation();
  const {shareMail, shareWhatsapp} = props;
  return (
    <>
      {(shareWhatsapp || shareMail) && (
        <View style={styles.container}>
          {shareWhatsapp && (
            <Text
              testID="wspBtn"
              onPress={() => props.onWhatsapp()}
              style={styles.text}>
              {t('ticketDetail.share')}{' '}
              <Image source={ShareImage} style={styles.icon} />
            </Text>
          )}
          {shareMail && (
            <Text
              testID="emailBtn"
              style={styles.text}
              onPress={() => props.onMail()}>
              {t('ticketDetail.label_16')}{' '}
              <Image source={MailImage} style={styles.icon} />
            </Text>
          )}
        </View>
      )}
    </>
  );
};

FooterShare.propTypes = {
  onWhatsapp: PropTypes.func.isRequired,
  onMail: PropTypes.func.isRequired,
  shareWhatsapp: PropTypes.bool,
  shareMail: PropTypes.bool,
};

export default FooterShare;
