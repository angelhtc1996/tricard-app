import React, {useState, useEffect} from 'react';
import {View, Text, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import styles from './styles';
import TricardIcon from 'assets/images/tricard.png';
import PrepaidIcon from 'assets/images/prepaid.png';
import VisaIcon from 'assets/images/visa.png';
import TricotIcon from 'assets/images/tricot.png';

import {useReduxSelector} from 'store';
import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import ButtonOutline from 'components/Shared/Buttons/ButtonOutline/ButtonOutline';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Loader from 'components/Shared/Loader/Loader';
import {getCrediCardNumberFormat} from 'utils/utils/creditCardNumberFormat';
import {isCredit, isPrepaid} from 'utils/utils/productType';
import DotText from 'components/Shared/DotText/DotText';
import CardNumberFormat from 'components/Shared/CardNumberFormat/CardNumberFormat';
import {getCreditCardData} from 'services/TRICOT/TRICOR078';
import {decryptCardData} from 'utils/utils/decryptCardData';

const TIME = 60;

const Plastic = props => {
  const customer = useReduxSelector(state => state.customer.data);

  const {rut} = useReduxSelector(state => state.authentication.credentials);
  const token = useReduxSelector(state => state.authentication.token);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );

  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );
  const {t} = useTranslation();

  const {displayBtnData, showExpiredDate, showCVV} = props;

  const [alertData, setAlertData] = useState(null);
  const [showData, setShowData] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME);
  const [isLoading, setIsLoading] = useState(false);
  let timer;

  const initialCardData = {
    cvv: null,
    expiredDate: null,
    cardNumber: customer.maskedCreditCardNumber,
  };

  useEffect(() => {
    if (customer !== null) {
      setCardData(initialCardData);
    }
    return () => {
      clearInterval(timer);
    };
  }, [customer]);

  const [cardData, setCardData] = useState(initialCardData);

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleShowData = async () => {
    try {
      if (!showData) {
        setIsLoading(true);
        const params = {
          rut,
          access_token,
          token,
          entityCode: productSelected.entityCode,
          productCode: productSelected.productCode,
        };

        const response = await getCreditCardData(params);
        if (response && response.creditCard) {
          decryptCardData(response.creditCard.encryptedData)
            .then(data => {
              setIsLoading(false);
              const dataCard = JSON.parse(data.slice(1, -1));
              let year = dataCard.fechaVto.slice(-2);
              let month = dataCard.fechaVto.slice(0, -2);
              setCardData({
                cvv: dataCard.cvv,
                expiredDate: `${month}/${year}`,
                cardNumber: dataCard.pan,
              });
              let counter = TIME;
              setShowData(true);
              setTimeLeft(counter);
              timer = setInterval(() => {
                if (counter <= 1) {
                  setCardData(initialCardData);
                  clearInterval(timer);
                  setShowData(false);
                } else {
                  counter -= 1;
                  setTimeLeft(counter);
                }
              }, 1000);
            })
            .catch(_error => {
              setIsLoading(false);
              showAlertMessage(t('error_title'), t('error-decrypt'));
            });
        }
      }
    } catch (error) {
      setIsLoading(false);
      const parseError = error.message.split(':');
      if (parseError && parseError[0] && parseError[1]) {
        showAlertMessage(t(parseError[0]), t(parseError[1]));
      } else {
        showAlertMessage('Error', error.message);
      }
    }
  };

  const getGradientColors = () => {
    return isCredit(productSelected.productCode)
      ? ['#C3C3C3', '#B2B2BE']
      : ['#960009', '#BD000D'];
  };

  const getIcon = () => {
    return isPrepaid(productSelected.productCode) ? PrepaidIcon : TricotIcon;
  };

  const getStyleColor = () => {
    return isCredit(productSelected.productCode) ? styles.black : styles.white;
  };

  const getColor = () => {
    return isPrepaid(productSelected.productCode) ? 'white' : 'black';
  };

  return (
    <View>
      {isLoading && <Loader show={isLoading} />}

      <InfoAlert
        data={alertData}
        confirmText={t('ok')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <View style={styles.card}>
        <LinearGradient
          colors={getGradientColors()}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradient}>
          <View style={styles.iconContainer}>
            <View style={styles.iconTop}>
              <Image source={getIcon()} style={styles.icon} />
            </View>
            <View style={[styles.iconTop, {alignItems: 'flex-end'}]}>
              <Image source={TricardIcon} style={styles.icon} />
            </View>
          </View>
          <View style={styles.dataCard}>
            <View style={styles.numberContainer}>
              <Text style={[styles.label, getStyleColor()]}>
                {t('plastic.card-number')}
              </Text>
              {showData && (
                <Text style={[styles.value, getStyleColor()]}>
                  {getCrediCardNumberFormat(cardData.cardNumber, 'white')}
                </Text>
              )}
              {!showData && (
                <CardNumberFormat
                  value={cardData.cardNumber}
                  color={getColor()}
                />
              )}
            </View>
            <View style={styles.dateCVVContainer}>
              {showExpiredDate && (
                <View style={{marginEnd: 15}}>
                  <Text style={[styles.label, getStyleColor()]}>
                    {t('plastic.expired-date')}
                  </Text>
                  {cardData.expiredDate !== null && (
                    <Text style={styles.value}>{cardData.expiredDate}</Text>
                  )}
                  {cardData.expiredDate === null && (
                    <DotText times={4} color={getColor()} />
                  )}
                </View>
              )}
              {showCVV && (
                <View>
                  <Text style={[styles.label, getStyleColor()]}>
                    {t('plastic.cvv')}
                  </Text>
                  {cardData.cvv !== null && (
                    <Text style={[styles.value, getStyleColor()]}>
                      {cardData.cvv}
                    </Text>
                  )}
                  {cardData.cvv === null && (
                    <DotText times={3} color={getColor()} />
                  )}
                </View>
              )}
            </View>
            <View
              style={[
                styles.holderContainer,
                !showCVV && !showExpiredDate ? styles.mt : '',
              ]}>
              <View style={styles.nameContainer}>
                <Text style={[styles.label, getStyleColor()]} numberOfLines={1}>
                  {customer && customer.name ? `${customer.name} ` : ''}
                  {customer && customer.firstLastname
                    ? `${customer.firstLastname} `
                    : ''}
                  {customer && customer.secondLastname
                    ? `${customer.secondLastname} `
                    : ''}
                </Text>
              </View>
              <View style={styles.iconHolderContainer}>
                <Image source={VisaIcon} style={styles.icon} />
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>
      {displayBtnData && (
        <View style={styles.btnOutline}>
          <ButtonOutline
            onPress={handleShowData}
            text={showData ? `Se ocultarán en ${timeLeft}` : 'Mostrar datos'}
            variant={`primary`}
            size={`sm`}
          />
        </View>
      )}
    </View>
  );
};

export default Plastic;
