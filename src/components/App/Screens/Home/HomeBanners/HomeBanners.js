import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Pressable,
  Text,
  Image,
  Platform,
  NativeModules,
  DeviceEventEmitter,
  NativeEventEmitter,
  Linking,
} from 'react-native';

import SwiperFlatList from 'react-native-swiper-flatlist';
import {useNavigation} from '@react-navigation/native';

import {setupBenefits} from 'store/modules/benefits/benefits.actions';
import {setBenefit} from 'store/modules/benefits';

import {truncate} from 'utils/utils/truncate';
import {validateArray} from 'utils/utils/validateArray';
import {getElementsFormArray} from 'utils/utils/getElementsFormArray';
import {GRAY_3, RED} from 'utils/colors';

import Logo from 'assets/images/tricot-visa-512.webp';
import CONFIG from 'utils/config';
import {orderArrayByDate} from 'utils/utils/orderArrayByDate';

const {ISReactModule} = NativeModules;
const eventEmitter = new NativeEventEmitter(ISReactModule);

const HomeBanners = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const benefits = useReduxSelector(state => state.benefits.benefits);

  const [items, setItems] = useState([]);
  const [banners, setBanners] = useState([]);
  const [swiperIndex, setSwiperIndex] = useState(0);

  const onEmitCampaign = data => {
    let assets = [];

    try {
      data = JSON.parse(data.promo);
    } catch (error) {
      data = data.promo;
    }

    data.forEach(promo => {
      promo.assets.forEach(asset => {
        let dataAsset = {
          imageUrl: asset.imageUrl,
          title: promo.attributes.titleTest.value,
          description: promo.attributes.descriptionTest.value,
          url: promo.url,
        };
        assets.push(dataAsset);
      });
    });
    setBanners(assets);
  };

  useEffect(() => {
    dispatch(setupBenefits());

    let subscription;
    if (Platform.OS === 'ios') {
      subscription = eventEmitter.addListener('onEmitCampaign', onEmitCampaign);
    } else {
      ISReactModule.addListener('test');
      DeviceEventEmitter.addListener('onEmitCampaign', onEmitCampaign);
    }
    return () => {
      if (Platform === 'ios') {
        subscription.remove();
      } else {
        DeviceEventEmitter.removeAllListeners();
      }
    };
  }, []);

  useEffect(() => {
    if (validateArray(benefits)) {
      const benefit = getElementsFormArray(
        orderArrayByDate([...benefits], 'fecha_modificada'),
        0,
        CONFIG.BANNERHOME,
      );
      if (validateArray(benefit)) {
        setItems(benefit);
      }
    }
  }, [benefits]);

  const goToPage = page => {
    navigation.navigate(page);
  };

  const handleBanner = item => {
    dispatch(setBenefit(item));
    goToPage('BenefitsDetails');
  };

  const renderSlides = () => {
    if (banners.length) {
      return banners.map((banner, index) => (
        <Pressable
          key={index}
          style={styles.slide}
          onPress={() => Linking.openURL(banner.url)}>
          <View style={styles.card}>
            <View style={styles.bannerInfo}>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={styles.bannerTitle}>
                {banner.title}
              </Text>
              <Text
                numberOfLines={4}
                adjustsFontSizeToFit
                style={styles.bannerSummary}>
                {banner.description}
              </Text>
            </View>
            <Image
              key={index}
              source={banner.imageUrl ? {uri: banner.imageUrl} : Logo}
              style={styles.bannerImage}
            />
          </View>
        </Pressable>
      ));
    } else {
      return items.map((item, index) => (
        <Pressable
          key={index}
          style={styles.slide}
          onPress={() => handleBanner(item)}>
          <View style={styles.card}>
            <View style={styles.bannerInfo}>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={styles.bannerTitle}>
                {item.post_title ? item.post_title : ''}
              </Text>
              <Text
                numberOfLines={4}
                adjustsFontSizeToFit
                style={styles.bannerSummary}>
                {item.bajada ? truncate(item.bajada, 70) : ''}
              </Text>
            </View>
            <Image
              source={item.thumbnail ? {uri: item.thumbnail} : Logo}
              style={styles.bannerImage}
            />
          </View>
        </Pressable>
      ));
    }
  };

  const onChangeIndex = ({index, prevIndex}) => {
    if (index !== prevIndex) {
      setSwiperIndex(index);
    }
  };

  return (
    <View style={styles.container}>
      <SwiperFlatList
        testID="listBanner"
        autoplay={false}
        autoplayDelay={CONFIG.BANNERDELAY}
        autoplayLoop={true}
        index={swiperIndex}
        showPagination
        paginationDefaultColor={GRAY_3}
        paginationActiveColor={RED}
        paginationStyle={styles.pagination}
        paginationStyleItem={styles.itemPagination}
        onChangeIndex={onChangeIndex}>
        {renderSlides()}
      </SwiperFlatList>
    </View>
  );
};

export default HomeBanners;
