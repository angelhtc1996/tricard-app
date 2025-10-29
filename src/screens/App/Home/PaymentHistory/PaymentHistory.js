import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {View, StatusBar, RefreshControl, VirtualizedList} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import MovementItem from 'components/Shared/MovementItem/MovementItem';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Search from 'components/Shared/Search/Search';
import NoData from 'components/Shared/NoData/NoData';
import ReloadIcon from 'components/Shared/Header/ReloadIcon/ReloadIcon';
import ScrollIcon from 'components/Shared/Header/ScrollIcon/ScrollIcon';

import {setupPayments} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

import VALUES from 'utils/values';

const PaymentHistoryScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const listRef = useRef(null);

  const payments = useReduxSelector(state => state.customer.payments);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);
  const [noDataText, setNoDataText] = useState(VALUES.NO_HISTORY_PAYMENTS);
  const page = 1;

  useEffect(() => {
    loadHistory();

    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: true});

    return () => {
      parent.setOptions({tabBarVisible: false});
    };
  }, []);

  useEffect(() => {
    if (validateArray(payments)) {
      setDataList(payments);
      setFilteredDataList(payments);
    }
  }, [payments]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRight}>
          <ReloadIcon onPress={onRefresh} />
          {showOnScroll && <ScrollIcon onPress={onScrollTop} />}
        </View>
      ),
    });
  }, [navigation, showOnScroll]);

  const loadHistory = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupPayments(page)).unwrap();
      setShowLoader(false);
      setRefreshing(false);
    } catch (e) {
      setShowLoader(false);
      setRefreshing(false);
      showAlertMessage(
        'Error',
        'Ha ocurrido un error al cargar el historial de pago',
      );
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadHistory();
  }, []);

  const onScrollTop = () => {
    if (listRef && listRef.current) {
      listRef.current.scrollToOffset({
        animated: true,
        index: 0,
      });
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const renderEmptyContainer = () => {
    if (!showLoader) {
      return <NoData text={noDataText} />;
    }
    return null;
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

  const listOnScroll = event => {
    if (event) {
      const offset = event.nativeEvent.contentOffset.y;
      if (offset > 200) {
        setShowOnscroll(true);
      } else {
        setShowOnscroll(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      {showLoader && <Loader show={showLoader} />}

      <InfoAlert
        data={alertData}
        confirmText={'Aceptar'}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      <HeaderDivider />

      <View style={styles.itemsContainer}>
        {Array.isArray(payments) && payments.length > 0 && (
          <View style={styles.searchBar}>
            <Search
              placeholder={`Buscar por monto, fecha o descripción`}
              items={dataList}
              searchParams={['branchName', 'date', 'amount']}
              onResult={(result, searchMode) => {
                setFilteredDataList(result);
                if (searchMode) {
                  setNoDataText(VALUES.NO_SEARCH_RESULTS);
                } else {
                  setNoDataText(VALUES.NO_HISTORY_PAYMENTS);
                }
              }}
            />
          </View>
        )}

        <VirtualizedList
          testID="listPayment"
          ref={listRef}
          showsVerticalScrollIndicator={true}
          data={filteredDataList}
          initialNumToRender={4}
          ListEmptyComponent={renderEmptyContainer()}
          renderItem={({item}) => (
            <MovementItem
              mode={1}
              name={item.branchName}
              date={item.date}
              amount={item.amount}
            />
          )}
          keyExtractor={item => item.key.toString()}
          getItemCount={getItemCount}
          getItem={getItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onScroll={event => listOnScroll(event)}
        />
      </View>
    </SafeAreaView>
  );
};

export default PaymentHistoryScreen;
