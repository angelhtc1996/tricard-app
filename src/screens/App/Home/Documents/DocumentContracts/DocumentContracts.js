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
import {useNavigation} from '@react-navigation/native';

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

import {setupDocuments} from 'store/modules/customer/customer.actions';

import {validateArray} from 'utils/utils/validateArray';

const {ISReactModule} = NativeModules;

import VALUES from 'utils/values';

const typeFilters = ['CONT', 'HRC', 'HRCV', 'HRCVI', 'CONTVI', 'CONTV'];

const DocumentContractsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const listRef = useRef(null);

  const documents = useReduxSelector(state => state.customer.documents);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);
  const [noDataText, setNoDataText] = useState(VALUES.NO_STATEMENTS);

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);
  const [document, setDocument] = useState(null);
  const [documentModal, setDocumentModal] = useState(false);

  useEffect(() => {
    ISReactModule.trackAction('App - Contratos');
    if (Array.isArray(documents) && documents.length === 0) {
      loadData();
    }
  }, []);

  useEffect(() => {
    if (validateArray(documents)) {
      const filter = documents.filter(item => typeFilters.includes(item.type));
      setDataList(filter);
      setFilteredDataList(filter);
    }
  }, [documents]);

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
      await dispatch(setupDocuments()).unwrap();
      setRefreshing(false);
      setShowLoader(false);
    } catch (e) {
      // console.error(e);
      setShowLoader(false);
      setRefreshing(false);
      showAlertMessage(
        'Error',
        'Ha ocurrido un error al cargar los documentos de contratos.',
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
          onClose={() => setDocumentModal(false)}
          sendEmail={() => navigation.navigate('TicketMailing')}
          shareMail={false}
          shareWhatsapp={true}
        />
      )}

      <HeaderDivider />

      <View style={styles.itemsContainer}>
        <View style={styles.searchBar}>
          <Search
            items={dataList}
            placeholder={`Buscar por nombre o periodo`}
            searchParams={['description', 'date']}
            onResult={(result, searchMode) => {
              setFilteredDataList(result);
              if (searchMode) {
                setNoDataText(VALUES.NO_SEARCH_RESULTS);
              } else {
                setNoDataText(VALUES.NO_CONTRACTS);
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
              mode={1}
              item={item}
              onLoading={loader => setShowLoader(loader)}
              onDocument={doc => {
                setDocument(doc);
                setDocumentModal(true);
              }}
              onError={() => {
                setDocumentModal(false);
                showAlertMessage('Error', VALUES.GET_DOCUMENT_ERROR);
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

export default DocumentContractsScreen;
