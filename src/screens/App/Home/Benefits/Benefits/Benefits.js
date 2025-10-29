import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useLayoutEffect,
} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  StatusBar,
  VirtualizedList,
  RefreshControl,
  NativeModules,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Loader from 'components/Shared/Loader/Loader';

import Dropdown from 'components/Shared/Dropdown/Dropdown';
import ReloadIcon from 'components/Shared/Header/ReloadIcon/ReloadIcon';
import ScrollIcon from 'components/Shared/Header/ScrollIcon/ScrollIcon';
import NoResultBox from 'components/Shared/NoResultBox/NoResultBox';
import BenefitItem from 'components/App/Screens/Benefits/BenefitItem/BenefitItem';

import {setupBenefits} from 'store/modules/benefits/benefits.actions';
import {setBenefit} from 'store/modules/benefits';

import {validateArray} from 'utils/utils/validateArray';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';

const {ISReactModule} = NativeModules;

const BenefitsScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const listRef = useRef(null);

  const benefits = useReduxSelector(state => state.benefits.benefits);
  let benefitsCategories = useReduxSelector(
    state => state.benefits.benefitsCategories,
  );

  let categories = [];
  benefitsCategories.forEach((category, index) => {
    categories.push({label: category, value: index});
  });

  const [filteredDataList, setFilteredDataList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showOnScroll, setShowOnscroll] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [defaultIndexValue, setDefaultIndexValue] = useState(0);

  useEffect(() => {
    ISReactModule.trackAction('App - Mis beneficios');
    setShowLoader(true);
    dispatch(setupBenefits());
    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: true});

    return () => {
      parent.setOptions({tabBarVisible: false});
    };
  }, []);

  useEffect(() => {
    if (validateArray(benefits)) {
      setFilteredDataList(orderArrayByDate([...benefits], 'fecha_modificada'));
    }
    setRefreshing(false);
    setShowLoader(false);
  }, [benefits]);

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

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setShowLoader(true);
    dispatch(setupBenefits());
  }, []);

  const onScrollTop = () => {
    if (listRef && listRef.current) {
      listRef.current.scrollToOffset({
        animated: true,
        index: 0,
      });
    }
  };

  const goToPage = (page, params) => {
    if (params) {
      navigation.navigate(page, params);
    } else {
      navigation.navigate(page);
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

  const handleCard = item => {
    dispatch(setBenefit(item));
    goToPage('BenefitsDetails');
  };

  const handleDropChange = index => {
    setDefaultIndexValue(index);
    if (index === 0) {
      setFilteredDataList(orderArrayByDate([...benefits], 'fecha_modificada'));
    } else {
      const category = categories.find(cat => cat.value === parseInt(index));
      const items = benefits.filter(
        benefit => benefit.benefit_name === category.label,
      );
      setFilteredDataList(orderArrayByDate([...items], 'fecha_modificada'));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      {showLoader && <Loader show={showLoader} />}
      <VirtualizedList
        testID={'listBenefits'}
        ref={listRef}
        ListHeaderComponent={
          <View style={styles.selectorContainer}>
            <Dropdown
              testID={'categories'}
              title={t('benefits.categories')}
              summary={t('benefits.select-category')}
              defaultIndexValue={defaultIndexValue}
              values={categories}
              onSelected={index => {
                handleDropChange(index);
              }}
            />
          </View>
        }
        showsVerticalScrollIndicator={true}
        data={filteredDataList}
        initialNumToRender={4}
        ListEmptyComponent={renderEmptyContainer()}
        renderItem={({item}) => (
          <BenefitItem
            title={item.post_title ? item.post_title : ''}
            summary={item.bajada ? item.bajada : ''}
            thumbnail={item.thumbnail ? item.thumbnail : null}
            onPress={() => handleCard(item)}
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
  );
};

export default BenefitsScreen;
