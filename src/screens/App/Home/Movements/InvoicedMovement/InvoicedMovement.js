import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';

import {View, VirtualizedList, RefreshControl} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Loader from 'components/Shared/Loader/Loader';
import Search from 'components/Shared/Search/Search';
import Dropdown from 'components/Shared/Dropdown/Dropdown';
import MovementItem from 'components/Shared/MovementItem/MovementItem';
import NoData from 'components/Shared/NoData/NoData';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';

import {
  setupPeriods,
  setupInvoicedMovements,
} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

import VALUES from 'utils/values';

import CalendarIcon from 'assets/images/calendar.webp';
import {isPrepaid} from 'utils/utils/productType';

const InvoicedMovementScreen = () => {
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();

  const periods = useReduxSelector(state => state.customer.periods);
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  let periodOptions = periods.map((period, index) => {
    return {
      label: `${period.monthName} ${period.year}`,
      value: index,
    };
  });

  const invoicedMovements = useReduxSelector(
    state => state.customer.invoicedMovements,
  );

  const [showLoader, setShowLoader] = useState(false);
  const [currentPeriod, setCurrentPeriod] = useState(null);
  const [mDataList, setMDataList] = useState([]);
  const [FMDataList, setFMDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [noDataText, setNoDataText] = useState(VALUES.NO_MOVEMENTS);
  const [periodIndex, setPeriodIndex] = useState(0);

  useEffect(() => {
    setDataPeriods();
  }, []);

  useEffect(() => {
    setMDataList(orderArrayByDate([...invoicedMovements], 'date'));
    setFMDataList(orderArrayByDate([...invoicedMovements], 'date'));
  }, [invoicedMovements]);

  const setDataPeriods = async () => {
    try {
      if (!validateArray(periods)) {
        setShowLoader(true);
        await dispatch(setupPeriods()).unwrap();
        setShowLoader(false);
      } else {
        const lastPeriod = periods[0].calendarPeriod;
        setCurrentPeriod(lastPeriod);
        setDataInvoicedMovements(lastPeriod);
      }
    } catch (e) {
      // console.error(e);
      setShowLoader(false);
    }
  };

  const setDataInvoicedMovements = async period => {
    try {
      if (!showLoader) {
        setShowLoader(true);
      }
      setCurrentPeriod(period);
      await dispatch(setupInvoicedMovements(period)).unwrap();
      setShowLoader(false);
      setRefreshing(false);
    } catch (e) {
      setShowLoader(false);
      setRefreshing(false);
      setMDataList([]);
      setFMDataList([]);
    }
  };

  const onRefresh = useCallback(() => {
    if (currentPeriod) {
      setRefreshing(true);
      setDataInvoicedMovements(currentPeriod);
    }
  }, []);

  const renderEmptyContainer = () => {
    if (!showLoader) {
      return <NoData text={noDataText} />;
    }
  };

  const getItem = (data, index) => {
    const item = data[index];
    return {
      ...item,
      key: index + 1,
    };
  };

  const getItemCount = data => {
    if (Array.isArray(data)) {
      return data.length;
    }
    return 0;
  };

  return (
    <View style={styles.container}>
      {showLoader && <Loader show={showLoader} />}

      <View style={styles.searchBar}>
        <Search
          size={`sm`}
          items={mDataList}
          searchParams={['description', 'date', 'totalAmount', 'quotaNumber']}
          onResult={(result, searchMode) => {
            setFMDataList(result);
            if (searchMode) {
              setNoDataText(VALUES.NO_SEARCH_RESULTS);
            } else {
              setNoDataText(VALUES.NO_MOVEMENTS);
            }
          }}
        />
      </View>

      <View style={styles.periodContainer}>
        <Dropdown
          testID="periodSelector"
          title={t('invoice.period-title')}
          summary={t('invoice.period-summary')}
          defaultIndexValue={periodIndex}
          values={periodOptions}
          icon={CalendarIcon}
          onSelected={index => {
            setPeriodIndex(index);
            setDataInvoicedMovements(periods[index].calendarPeriod);
          }}
        />
      </View>

      <VirtualizedList
        testID="listMovements"
        showsVerticalScrollIndicator={true}
        data={FMDataList}
        initialNumToRender={4}
        ListEmptyComponent={renderEmptyContainer()}
        renderItem={({item}) => (
          <MovementItem
            mode={1}
            name={item.description}
            date={item.date}
            amount={item.totalAmount}
            quota={
              isPrepaid(productSelected.productCode) ? false : item.quotaNumber
            }
            type={item.type ? item.type : ''}
          />
        )}
        keyExtractor={item => item.key.toString()}
        getItemCount={getItemCount}
        getItem={getItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

export default InvoicedMovementScreen;
