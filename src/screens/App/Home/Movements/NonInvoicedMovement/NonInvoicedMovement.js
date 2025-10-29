import React, {useEffect, useState, useCallback} from 'react';
import styles from './styles';

import {useReduxDispatch} from 'store';

import {View, VirtualizedList, RefreshControl} from 'react-native';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Search from 'components/Shared/Search/Search';
import MovementItem from 'components/Shared/MovementItem/MovementItem';
import NoData from 'components/Shared/NoData/NoData';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';

import {setupNonInvoicedMovements} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

import VALUES from 'utils/values';

const NonInvoicedMovementScreen = () => {
  const dispatch = useReduxDispatch();

  const [showLoader, setShowLoader] = useState(false);
  const [alertData, setAlertData] = useState(null);

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [noDataText, setNoDataText] = useState(VALUES.NO_MOVEMENTS);
  const [nonSearchTxt, setNonSearchTxt] = useState('');

  useEffect(() => {
    loadMovementData();
  }, []);

  const setupNonInvoiced = nonInvoicedMovements => {
    if (validateArray(nonInvoicedMovements)) {
      setDataList(orderArrayByDate([...nonInvoicedMovements], 'date'));
      setFilteredDataList(orderArrayByDate([...nonInvoicedMovements], 'date'));
    }
  };

  const loadMovementData = async () => {
    try {
      setShowLoader(true);
      const response = await dispatch(setupNonInvoicedMovements()).unwrap();
      setupNonInvoiced(response);
      setShowLoader(false);
      setRefreshing(false);
    } catch (e) {
      setShowLoader(false);
      setRefreshing(false);
      showAlertMessage('Error', 'Error al cargar los movimientos');
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadMovementData();
  }, []);

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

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

      <InfoAlert
        data={alertData}
        confirmText={'Aceptar'}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <View style={styles.searchBar}>
        <Search
          size={`sm`}
          items={dataList}
          searchParams={['description', 'date', 'amount']}
          defaultSearch={nonSearchTxt}
          onChangeText={text => setNonSearchTxt(text)}
          onResult={(result, searchMode) => {
            setFilteredDataList(result);
            if (searchMode) {
              setNoDataText(VALUES.NO_SEARCH_RESULTS);
            } else {
              setNoDataText(VALUES.NO_MOVEMENTS);
            }
          }}
        />
      </View>

      <VirtualizedList
        testID="listMovements"
        showsVerticalScrollIndicator={true}
        data={filteredDataList}
        initialNumToRender={4}
        ListEmptyComponent={renderEmptyContainer()}
        renderItem={({item}) => (
          <MovementItem
            mode={1}
            name={item.description}
            date={item.date}
            amount={item.amount}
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

export default NonInvoicedMovementScreen;
