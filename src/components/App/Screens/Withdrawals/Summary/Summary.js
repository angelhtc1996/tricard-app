import React, {useState, useEffect} from 'react';
import {useReduxSelector} from 'store';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {View, Text} from 'react-native';
import {dateFormat} from 'utils/utils/dateFormat';
import {currencyFormat} from 'utils/utils/currencyFormat';
import styles from './styles';

const Summary = () => {
  const {t} = useTranslation();

  const simulation = useReduxSelector(state => state.withdrawal.simulation);
  const withdrawalData = useReduxSelector(state => state.withdrawal.data);

  const [amount, setAmount] = useState('');
  const [period, setPeriod] = useState('');
  const [quotaAmount, setQuotaAmount] = useState(0);
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (withdrawalData != null) {
      setWithdrawalInfo();
    }
  }, [withdrawalData]);

  const setWithdrawalInfo = () => {
    setAmount(simulation.amount ? currencyFormat(simulation.amount) : '');
    setQuotaAmount(
      withdrawalData.plan.quotaAmount
        ? currencyFormat(withdrawalData.plan.quotaAmount)
        : '',
    );
    setDueDate(
      withdrawalData.plan.dueDate
        ? dateFormat(withdrawalData.plan.dueDate)
        : '',
    );
    formatQuotas(simulation.quota);
  };

  const formatQuotas = quotas => {
    let quotasSummary = '';
    if (quotas > 1) {
      quotasSummary = `${quotas} ${t('withdrawals.step4.months')}`;
    } else {
      quotasSummary = `${quotas} ${t('withdrawals.step4.month')}`;
    }
    setPeriod(quotasSummary);
  };

  return (
    <View style={styles.row}>
      <Text style={styles.textRow}>
        <Text style={styles.summary}>{t('withdrawals.step4.summary_1')}</Text>
        <Text style={styles.heading}> {amount}</Text>
      </Text>
      <Text style={styles.textRow}>
        <Text style={styles.summary}>
          {t('withdrawals.step4.summary_2')} {period}
        </Text>
        {/* <Text style={styles.heading}> {period}</Text> */}
      </Text>
      <Text style={styles.textRow}>
        <Text style={styles.summary}>{t('withdrawals.step4.summary_3')}</Text>
        <Text style={styles.heading}> {quotaAmount}</Text>
      </Text>
      <Text style={styles.textRow}>
        <Text style={styles.summary}>{t('withdrawals.step4.summary_4')}</Text>
        <Text style={styles.heading}> {dueDate}</Text>
      </Text>
    </View>
  );
};

export default Summary;
