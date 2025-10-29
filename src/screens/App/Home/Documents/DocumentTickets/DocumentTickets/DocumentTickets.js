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
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Search from 'components/Shared/Search/Search';
import TicketItem from 'components/Shared/TicketItem/TicketItem';
import PdfViewer from 'components/Shared/PdfViewer/PdfViewer';
import NoData from 'components/Shared/NoData/NoData';
import ReloadIcon from 'components/Shared/Header/ReloadIcon/ReloadIcon';
import ScrollIcon from 'components/Shared/Header/ScrollIcon/ScrollIcon';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';

import {setupUserDocuments} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

import VALUES from 'utils/values';

const DocumentTicketsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const listRef = useRef(null);

  const userDocuments = useReduxSelector(state => state.customer.userDocuments);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [noDataText, setNoDataText] = useState(VALUES.NO_TICKETS);

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);
  const [document, setDocument] = useState(null);
  const [folio, setFolio] = useState(null);
  const [documentModal, setDocumentModal] = useState(false);

  useEffect(() => {
    if (Array.isArray(userDocuments) && userDocuments.length === 0) {
      loadData();
    }
  }, []);

  useEffect(() => {
    if (validateArray(userDocuments) && userDocuments.length > 0) {
      // console.log(JSON.stringify(userDocuments))
      setDataList(orderArrayByDate([...userDocuments], 'processDate'));
      setFilteredDataList(orderArrayByDate([...userDocuments], 'processDate'));
    }
  }, [userDocuments]);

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
      await dispatch(setupUserDocuments()).unwrap();
      setRefreshing(false);
      setShowLoader(false);
    } catch (e) {
      setShowLoader(false);
      setRefreshing(false);
      showAlertMessage(
        'Error',
        'Ha ocurrido un error al cargar los documentos de boletas.',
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
          key={document}
          data={document}
          shareMail={true}
          shareWhatsapp={true}
          onClose={() => setDocumentModal(false)}
          onEmail={() => {
            setDocumentModal(false);
            navigation.navigate('TicketMailing', {folio});
          }}
        />
      )}

      <HeaderDivider />

      <View style={styles.itemsContainer}>
        <View style={styles.searchBar}>
          <Search
            items={dataList}
            placeholder={`Buscar por folio, fecha o monto`}
            searchParams={['folio', 'totalAmount', 'processDate']}
            onResult={(result, searchMode) => {
              setFilteredDataList(result);
              if (searchMode) {
                setNoDataText(VALUES.NO_SEARCH_RESULTS);
              } else {
                setNoDataText(VALUES.NO_TICKETS);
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
            <TicketItem
              mode={1}
              item={item}
              onLoading={loader => setShowLoader(loader)}
              onDocument={doc => {
                setDocument(doc);
                setDocumentModal(true);
              }}
              setFolio={number => {
                setFolio(number);
              }}
              onError={() => {
                setShowLoader(false);
                setDocumentModal(false);
                showAlertMessage('Error', VALUES.GET_TICKETS_ERROR);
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

export default DocumentTicketsScreen;
