import React, {useEffect, useState, useRef} from 'react';

import styles from './styles';

import {View, Image, StatusBar} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

import SwiperFlatList from 'react-native-swiper-flatlist';

import Button from 'components/Shared/Buttons/Button/Button';

import ImageBanner1 from 'assets/images/1-inicio-45.webp';
import ImageBanner2 from 'assets/images/2-pagar-45.webp';
import ImageBanner3 from 'assets/images/3-avance-45.webp';
import ImageBanner4 from 'assets/images/4-reordenar-45.webp';
import ImageBanner5 from 'assets/images/5-bloqueo-45.webp';

import {GRAY_3, RED} from 'utils/colors';
import CONFIG from 'utils/config';
import {clearAppFirstLaunch} from 'store/modules/app';
import {useReduxDispatch} from 'store';

const banners = [
  {image: ImageBanner1},
  {image: ImageBanner2},
  {image: ImageBanner3},
  {image: ImageBanner4},
  {image: ImageBanner5},
];

const OnBoarding = props => {
  const navigation = useNavigation();
  const swiperRef = useRef(null);
  const {t} = useTranslation();
  const dispatch = useReduxDispatch();

  const [textSkipBtn, setTextSkipBtn] = useState(t('onboarding.skip'));
  const [swiperIndex, setSwiperIndex] = useState(0);

  useEffect(() => {
    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: false});
  }, []);

  useEffect(() => {
    if (props && props.show) {
      setSwiperIndex(0);
    }

    return () => {
      setSwiperIndex(0);
    };
  }, [props]);

  const renderItem = item => {
    return (
      <View style={styles.slide}>
        <View style={styles.slideContainer}>
          <Image source={item.image} style={styles.slideImage} />
        </View>
      </View>
    );
  };

  const onChangeIndex = ({index, prevIndex}) => {
    if (index !== prevIndex) {
      setSwiperIndex(index);
      if (index < banners.length - 1) {
        setTextSkipBtn(t('onboarding.skip'));
      } else {
        setTextSkipBtn(t('onboarding.end'));
      }
    }
  };

  const nextSlide = () => {
    if (swiperIndex < banners.length - 1) {
      if (swiperRef && swiperRef.current) {
        const index = swiperIndex + 1;
        setSwiperIndex(index);
        swiperRef.current.scrollToIndex({index, animated: true});
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={{flex: 4}}>
        <SwiperFlatList
          ref={swiperRef}
          autoplay={false}
          autoplayLoop={false}
          index={swiperIndex}
          showPagination
          paginationDefaultColor={GRAY_3}
          paginationActiveColor={RED}
          paginationStyle={styles.pagination}
          paginationStyleItem={styles.itemPagination}
          data={banners}
          onChangeIndex={onChangeIndex}
          renderItem={({item}) => renderItem(item)}
        />
      </View>
      <View style={styles.controlsContainer}>
        <View style={styles.actionBtn}>
          <Button
            onPress={async () => dispatch(clearAppFirstLaunch())}
            text={textSkipBtn}
            variant={'secondary'}
            state={CONFIG.BTNSTATE[0]}
          />
        </View>

        {swiperIndex < banners.length - 1 && (
          <View style={styles.actionBtn}>
            <Button
              onPress={() => nextSlide()}
              text={t('onboarding.next')}
              variant={'primary'}
              state={CONFIG.BTNSTATE[0]}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default OnBoarding;
