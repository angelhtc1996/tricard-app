import React, {useEffect, useState} from 'react';
import {View, Text, Pressable, Image} from 'react-native';
import AmountSlider from 'components/Shared/AmountSlider/AmountSlider';
import InfoIcon from 'assets/images/info-insurance.webp';
import {currencyFormat} from 'utils/utils/currencyFormat';
import styles from './styles';
import {useReduxSelector} from 'store';
import {isCredit, isPrepaid} from 'utils/utils/productType';
import 'i18n/i18n';
import {useTranslation} from 'react-i18next';
import moment from 'moment';

const Balance = props => {
  const {openModalAmount} = props;

  const {t} = useTranslation();

  const customer = useReduxSelector(state => state.customer.data);

  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  const [progress, setProgress] = useState(-1);
  const [quotaUsed, setQuotaUsed] = useState(0);
  const [availableAmount, setAvailableAmount] = useState(0);
  const [availableAmountTitle, setAvailableAmountTitle] = useState(null);
  const [quotaUsedTitle, setQuotaUsedTitle] = useState(null);

  useEffect(() => {
    if (customer !== null) {
      setBalanceInfo(customer);
    }
  }, [customer]);

  const setBalanceInfo = data => {
    if (isCredit(productSelected.productCode)) {
      setAvailableAmountTitle(t('cardInformation.label_4'));
      setQuotaUsedTitle(t('cardInformation.label_3'));
      if (
        data.financialInformation !== null &&
        data.financialInformation.availableAmount
      ) {
        setAvailableAmount(data.financialInformation.availableAmount);
      }

      if (data.accountStatement !== null && data.accountStatement.totalDebt) {
        setQuotaUsed(data.accountStatement.totalDebt);
      }

      if (
        data.financialInformation.totalAmount !== null &&
        data.accountStatement.totalDebt !== null
      ) {
        const advance =
          (data.accountStatement.totalDebt * 100) / data.financialInformatio;
        setProgress(advance);
      }
    } else if (isPrepaid(productSelected.productCode)) {
      setAvailableAmountTitle(t('cardInformation.prepaid.balance'));
      if (data.debt !== null) {
        setAvailableAmount(data.debt.amount);
      }
    }
  };

  return (
    <View>
      <View style={styles.section2}>
        {isCredit(productSelected.productCode) && (
          <>
            <View style={styles.usedContainer}>
              <Text style={[styles.subheader, {textAlign: 'left'}]}>
                {quotaUsedTitle}
              </Text>
              <Text style={styles.amount}>{currencyFormat(quotaUsed)}</Text>
            </View>
            <View style={styles.availableContainer}>
              <View style={{flex: 1}}>
                <Text style={[styles.subheader, {textAlign: 'right'}]}>
                  {availableAmountTitle}
                </Text>
                <Text style={[styles.amount, {textAlign: 'right'}]}>
                  {currencyFormat(availableAmount)}
                </Text>
              </View>
              <View style={styles.infoButtonContainer}>
                <Pressable
                  onPress={() => openModalAmount()}
                  style={styles.infoButton}>
                  <Image source={InfoIcon} style={styles.infoIcon} />
                </Pressable>
              </View>
            </View>
          </>
        )}

        {isPrepaid(productSelected.productCode) && (
          <View style={styles.balanceContainer}>
            <View style={{flex: 2}}>
              <Text style={styles.balanceTitle}>{availableAmountTitle}</Text>
              <Text style={styles.balanceDate}>
                {t('cardInformation.prepaid.balanceDate')}{' '}
                {moment().format('DD/MM/YYYY HH:mm')}{' '}
                {t('cardInformation.hours')}
              </Text>
            </View>
            <View style={{flex: 1}}>
              <Text style={styles.balanceAmount}>
                {currencyFormat(availableAmount)}
              </Text>
            </View>
          </View>
        )}
      </View>

      {isCredit(productSelected.productCode) && (
        <View style={styles.section3}>
          <AmountSlider data={progress} />
        </View>
      )}
    </View>
  );
};

export default Balance;
