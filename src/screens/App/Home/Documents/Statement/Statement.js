import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  StatusBar,
  RefreshControl,
  VirtualizedList,
  NativeModules,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';

import {SafeAreaView} from 'react-native-safe-area-context';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Search from 'components/Shared/Search/Search';
import PdfItem from 'components/Shared/PdfItem/PdfItem';
import PdfViewer from 'components/Shared/PdfViewer/PdfViewer';
import NoData from 'components/Shared/NoData/NoData';
import ReloadIcon from 'components/Shared/Header/ReloadIcon/ReloadIcon';
import ScrollIcon from 'components/Shared/Header/ScrollIcon/ScrollIcon';

import {setupPeriods} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';
import VALUES from 'utils/values';
import {isCredit} from 'utils/utils/productType';

const {ISReactModule} = NativeModules;

const StatementScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const listRef = useRef(null);

  const periods = useReduxSelector(state => state.customer.periods);
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [noDataText, setNoDataText] = useState(
    isCredit(productSelected.productCode)
      ? VALUES.NO_STATEMENTS
      : VALUES.NO_STATEMENTS_PREPAID,
  );

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);
  const [document, setDocument] = useState(null);
  const [documentModal, setDocumentModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  useEffect(() => {
    ISReactModule.trackAction(
      isCredit(productSelected.productCode)
        ? 'App - Estado de Cuenta'
        : 'App - Cartola',
    );
    if (Array.isArray(periods) && periods.length === 0) {
      loadData();
    }

    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: true});

    return () => {
      parent.setOptions({tabBarVisible: false});
    };
  }, []);

  useEffect(() => {
    if (validateArray(periods)) {
      setDataList(periods);
      setFilteredDataList(periods);
    }
  }, [periods]);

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

  const loadData = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupPeriods()).unwrap();
      setRefreshing(false);
      setShowLoader(false);
    } catch (e) {
      // console.error(e);
      setShowLoader(false);
      setRefreshing(false);
      showAlertMessage(
        'Error',
        'Ha ocurrido un error al cargar el estado de cuenta',
      );
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData();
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

      {documentModal && (
        <PdfViewer
          data={document}
          shareMail={false}
          shareWhatsapp={true}
          onClose={() => setDocumentModal(false)}
          sendEmail={() => navigation.navigate('TicketMailing')}
        />
      )}

      <HeaderDivider />

      <View style={styles.itemsContainer}>
        <View style={styles.searchBar}>
          <Search
            items={dataList}
            placeholder={`Buscar por periodo o fecha`}
            searchParams={['monthName', 'billingDate']}
            onResult={(result, searchMode) => {
              setFilteredDataList(result);
              if (searchMode) {
                setNoDataText(VALUES.NO_SEARCH_RESULTS);
              } else {
                setNoDataText(VALUES.NO_STATEMENTS);
              }
            }}
          />
        </View>

        <VirtualizedList
          testID="listDocuments"
          ref={listRef}
          showsVerticalScrollIndicator={true}
          data={filteredDataList}
          initialNumToRender={4}
          ListEmptyComponent={renderEmptyContainer()}
          renderItem={({item}) => (
            <PdfItem
              mode={0}
              item={item}
              onLoading={loader => setShowLoader(loader)}
              onDocument={doc => {
                setDocument(doc);
                setDocumentModal(true);
              }}
              onError={() => {
                setDocumentModal(false);
                showAlertMessage('Error', VALUES.GET_STATEMENT_ERROR);
              }}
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

export default StatementScreen;
