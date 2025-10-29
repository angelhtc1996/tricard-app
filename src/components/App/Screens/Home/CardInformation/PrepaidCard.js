import React, {useState, useEffect} from 'react';
import {View, ScrollView} from 'react-native';
import {useReduxDispatch, useReduxSelector} from 'store';
import {
  setupCustomer,
  setupNonInvoicedMovements,
} from 'store/modules/customer/customer.actions';

import BlockButton from 'components/Shared/Buttons/BlockButton/BlockButton';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import {getElementsFormArray} from 'utils/utils/getElementsFormArray';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';
import styles from './styles';
import Card from 'components/App/Screens/Home/Card/Card';
import Movements from 'components/App/Screens/Home/Movements/Movements';
import CardPlaceholder from 'components/Shared/CardPlaceholder/CardPlaceholder';
import CONFIG from 'utils/config';
import {useNavigation} from '@react-navigation/native';
import {setProduct} from 'store/modules/customer';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

const PrepaidCard = props => {
  const {entityCode, productCode} = props;
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();
  const navigation = useNavigation();
  const [movements, setMovements] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [alertData, setAlertData] = useState(null);

  const nonInvoicedMovements = useReduxSelector(
    state => state.customer.nonInvoicedMovements,
  );

  useEffect(() => {
    setCardMovements(nonInvoicedMovements);
  }, [nonInvoicedMovements]);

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
    return navigation.addListener('tabPress', async () => {
      setIsLoading(true);
      dispatch(setProduct({entityCode, productCode}));
      try {
        await dispatch(setupNonInvoicedMovements()).unwrap();
        await dispatch(setupCustomer()).unwrap();
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        handleError(error.message);
      }
    });
  }, [navigation]);

  const setCardMovements = data => {
    if (data !== null) {
      if (Array.isArray(data) && data.length > 0) {
        const dataArray = getElementsFormArray(
          orderArrayByDate([...data], 'date'),
          0,
          CONFIG.MOVEMENTSONHOME,
        );
        setMovements(dataArray);
      } else {
        setMovements([]);
      }
    }
  };

  return (
    <View style={styles.card}>
      <ScrollView
        bounces={false}
        style={styles.scroll}
        showsVerticalScrollIndicator={true}>
        <InfoAlert
          data={alertData}
          confirmText={t('ok')}
          onConfirm={() => {
            setAlertData({title: '', summary: '', show: false});
          }}
        />

        {isLoading ? (
          <CardPlaceholder />
        ) : (
          <>
            <Card
              title={t('cardInformation.prepaid.numberTitle')}
              entityCode={entityCode}
              productCode={productCode}
              availableAmountTitle={t('cardInformation.prepaid.balance')}
              showAmountDetail={false}
              onLoader={props.onLoader}
              loaderCancel={props.loaderCancel}
            />

            <BlockButton
              onPress={() => props.openPage('PrepaidCardDetail')}
              variant={'primary'}
              text={t('cardInformation.prepaid.viewCard')}
            />

            <Movements
              movementTitle={t('cardInformation.prepaid.lastMovements')}
              movements={movements}
              moreTitle={t('cardInformation.prepaid.moreMovements')}
              openPage={() => {
                props.openPage('NonInvoicedMovement');
              }}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default PrepaidCard;
