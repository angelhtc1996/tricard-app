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
  Text,
  StatusBar,
  VirtualizedList,
  RefreshControl,
  NativeModules,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Loader from 'components/Shared/Loader/Loader';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import BranchItem from 'components/App/Screens/Branches/BranchItem/BranchItem';
import Search from 'components/Shared/Search/Search';
import NoResultBox from 'components/Shared/NoResultBox/NoResultBox';
import ReloadIcon from 'components/Shared/Header/ReloadIcon/ReloadIcon';
import ScrollIcon from 'components/Shared/Header/ScrollIcon/ScrollIcon';
import Dropdown from 'components/Shared/Dropdown/Dropdown';

import {
  setupBranches,
  setupRegions,
} from 'store/modules/branches/branches.actions';

import {validateArray} from 'utils/utils/validateArray';

const {ISReactModule} = NativeModules;

const BranchesScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();
  const {t} = useTranslation();

  const listRef = useRef(null);
  const regionRef = useRef(null);
  const communeRef = useRef(null);
  const searchRef = useRef(null);

  const branches = useReduxSelector(state => state.branches.branches);
  const regions = useReduxSelector(state => state.branches.regions);

  const [alertData, setAlertData] = useState(null);
  const [showLoader, setShowLoader] = useState(false);

  const [dataList, setDataList] = useState([]);
  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);

  const [currentRegion, setCurrentRegion] = useState(null);
  const [selectorRegions, setSelectorRegions] = useState([]);
  const [selectorCommunes, setSelectorCommunes] = useState([]);
  const [selectorAuxCommunes, setSelectorAuxCommunes] = useState([]);
  const [selectorAuxRegions, setSelectorAuxRegions] = useState([]);

  useEffect(() => {
    ISReactModule.trackAction('App - Sucursales');
    loadData();
  }, []);

  useEffect(() => {
    if (validateArray(branches)) {
      const branchesItems = branches.map((item, index) => {
        const schedule = item.horario ? item.horario.split('_') : '';
        const latLng = item.coordenadas ? item.coordenadas : null;
        return {
          name: item.sucursal_name ? item.sucursal_name : '',
          address: item.direccion ? item.direccion : '',
          days: schedule && schedule[0] ? schedule[0] : '',
          schedule: schedule && schedule[1] ? schedule[1] : '',
          region: item.region_name ? item.region_name : '',
          regionId: item.region_id ? item.region_id : '',
          communeId: item.comuna_id ? item.comuna_id : '',
          commune: item.comuna_name ? item.comuna_name : '',
          key: index,
          latLng,
        };
      });

      setFilteredDataList(groupResults(branchesItems));
      setDataList(branchesItems);
    }
  }, [branches]);

  useEffect(() => {
    if (Array.isArray(regions)) {
      let regionsItems = [{label: t('all'), value: 0}];
      let communesItems = [{label: t('all'), value: 0}];

      let regiones = [...new Set(regions.map(item => item.regiones))];
      regiones.forEach((item, index) => {
        regionsItems.push({label: item, value: index + 1});
      });

      setSelectorRegions(regionsItems);
      setSelectorAuxRegions(regionsItems);

      regions.forEach((item, index) => {
        if (item != null && item.name != null && item.regiones != null) {
          communesItems.push({label: item.name, value: index + 1});
        }
      });

      setSelectorCommunes(communesItems);
      setSelectorAuxCommunes(communesItems);
    }
  }, [regions]);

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
    getBranchesData();
    await dispatch(setupRegions());
  };

  const getBranchesData = async () => {
    try {
      setShowLoader(true);
      await dispatch(setupBranches(100)).unwrap();
      resetDropFilters();
      setShowLoader(false);
      setRefreshing(false);
    } catch (e) {
      console.error('error to get branches ' + e);
      setShowLoader(false);
      setRefreshing(false);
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

  const resetDropFilters = () => {
    if (regionRef && regionRef.current && regionRef.current.clearValue) {
      regionRef.current.clearValue();
    }

    if (communeRef && communeRef.current && communeRef.current.clearValue) {
      communeRef.current.clearValue();
    }
  };

  const renderEmptyContainer = () => {
    if (!showLoader) {
      return <NoResultBox text={t('no_result')} />;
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

  const groupResults = branchesFiltered => {
    let aux = [];
    let branchesGrouped = [];
    branchesFiltered.forEach(branch => {
      const communeId = branch.communeId;
      const commune = branch.commune;

      if (!aux.includes(communeId)) {
        branchesGrouped.push({communeId, commune, branches: [branch]});
      } else {
        let index = branchesGrouped.findIndex(
          branchGrouped => branchGrouped.communeId === communeId,
        );
        branchesGrouped[index].branches.push(branch);
      }
      aux.push(communeId);
    });
    return branchesGrouped;
  };

  const handleDropChange = (mode, index) => {
    if (searchRef && searchRef.current && searchRef.current.clearValue) {
      searchRef.current.clearValue();
    }

    if (mode === 0) {
      if (index > 0) {
        const regionSelected = selectorRegions.find(
          region => region.value === parseInt(index),
        );
        setCurrentRegion(regionSelected);
        const regionfilter = dataList.filter(item =>
          item.region.includes(regionSelected.label),
        );
        setFilteredDataList(groupResults(regionfilter));

        if (Array.isArray(regionfilter) && regionfilter.length > 0) {
          let communesItems = [{label: t('all'), value: 0}];

          let communeUnique = [
            ...new Set(regionfilter.map(item => item.commune)),
          ];
          communeUnique.forEach((item, i) => {
            communesItems.push({label: item, value: i + 1});
          });
          setSelectorAuxCommunes(communesItems);
        }
      } else {
        setCurrentRegion(null);
        setFilteredDataList(groupResults(dataList));
        setSelectorAuxRegions(selectorRegions);
        setSelectorAuxCommunes(selectorCommunes);
      }
    } else if (mode === 1) {
      if (index > 0) {
        const communeSelected = selectorAuxCommunes.find(
          commune => commune.value === parseInt(index),
        );
        if (currentRegion) {
          const filter = dataList.filter(
            item =>
              item.commune.includes(communeSelected.label) &&
              item.region.includes(currentRegion.label),
          );
          setFilteredDataList(groupResults(filter));
        } else {
          const filter = dataList.filter(item =>
            item.commune.includes(communeSelected.label),
          );
          setFilteredDataList(groupResults(filter));
        }
      } else if (currentRegion != null) {
        const filter = dataList.filter(item =>
          item.region.includes(currentRegion.label),
        );
        setFilteredDataList(groupResults(filter));
      } else {
        setFilteredDataList(groupResults(dataList));
      }
    }
  };

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const viewMap = item => {
    if (item.latLng == null) {
      showAlertMessage(t('error_title'), t('maps_not_supported'));
      return;
    }
    navigation.navigate('BranchesMap', {branch: item});
  };

  return (
    <View style={styles.container}>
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

      <VirtualizedList
        ref={listRef}
        testID={'listBranches'}
        ListHeaderComponent={
          <>
            <View style={styles.selectorContainer}>
              <Text style={styles.title}>{t('branches.heading')}</Text>
              <Text style={styles.label}>{t('branches.label_0')}</Text>
              <Search
                ref={searchRef}
                size="sm"
                items={dataList}
                searchParams={[
                  'name',
                  'address',
                  'schedule',
                  'region',
                  'commune',
                ]}
                placeholder={'Sucursal, Región, Comuna, Dirección'}
                onResult={(result, _searchMode) => {
                  setFilteredDataList(groupResults(result));
                  resetDropFilters();
                }}
              />
            </View>

            <View style={styles.selectorContainer}>
              <Text style={styles.label}>{t('branches.label_2')}</Text>
              <Dropdown
                testID={'regions'}
                title={t('branches.label_2')}
                summary={t('branches.select-region')}
                defaultIndexValue={0}
                values={selectorAuxRegions}
                onSelected={index => {
                  handleDropChange(0, index);
                }}
              />
            </View>

            <View style={styles.selectorContainer}>
              <Text style={styles.label}>{t('branches.label_1')}</Text>
              <Dropdown
                testID={'commune'}
                title={t('branches.label_1')}
                summary={t('branches.select-commune')}
                defaultIndexValue={0}
                values={selectorAuxCommunes}
                onSelected={index => {
                  handleDropChange(1, index);
                }}
              />
            </View>
          </>
        }
        showsVerticalScrollIndicator={true}
        data={filteredDataList}
        initialNumToRender={4}
        ListEmptyComponent={renderEmptyContainer()}
        renderItem={({item}) => {
          return (
            <BranchItem
              key={item.key}
              item={item}
              viewMap={branch => viewMap(branch)}
            />
          );
        }}
        keyExtractor={item => item.key.toString()}
        getItemCount={getItemCount}
        getItem={getItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onScroll={event => listOnScroll(event)}
      />
    </View>
  );
};

export default BranchesScreen;
