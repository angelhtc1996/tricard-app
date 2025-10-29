import React, {useState} from 'react';
import styles from './styles';

import {useSelector} from 'react-redux';

import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  StatusBar,
  Linking,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Logo from 'assets/images/logo_tricot.webp';
import ArrowRight from 'assets/images/arrow-right.webp';
import FaceLogo from 'assets/images/facebook.webp';
import InstaLogo from 'assets/images/instagram.webp';
import TwitterLogo from 'assets/images/twitter.webp';
import Button from 'components/Shared/Buttons/Button/Button';
import ModalImage from 'components/Shared/ModalImage/ModalImage';

import {isURL} from 'utils/utils/validateUrl';
import {isImageUrl} from 'utils/utils/isImageUrl';

const BenefitsDetailsScreen = () => {
  const {t} = useTranslation();

  const navigation = useNavigation();

  const benefit = useSelector(state => state.benefits.benefit);

  const [showModalImage, setShowModalImage] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleCondition = mode => {
    let title = t('benefits.label_6');
    let resource = benefit.content_condicion;

    if (mode === 2) {
      title = t('benefits.label_7');
      resource = benefit.Url_pdf;
    }

    navigation.navigate('ConditionDetails', {
      mode,
      title,
      resource,
    });
  };

  const handleSocial = async url => {
    if (url) {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    }
  };

  const displayModalImage = dataBenefit => {
    setShowModalImage(true);
    setImageUrl(dataBenefit.url_boton);
  };

  const handlePromo = dataBenefit => {
    if (isImageUrl(dataBenefit.url_boton)) {
      displayModalImage(dataBenefit);
    } else if (isURL(dataBenefit.url_boton)) {
      Linking.openURL(dataBenefit.url_boton);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      <ModalImage
        show={showModalImage}
        imageUrl={imageUrl}
        onClose={() => setShowModalImage(false)}
      />

      {benefit != null && (
        <ScrollView style={styles.scrollContent} bounces={false}>
          <View style={styles.content}>
            <Image
              source={benefit.thumbnail ? {uri: benefit.thumbnail} : Logo}
              style={styles.image}
            />

            <Text style={styles.title} testID="title">
              {benefit.post_title ? benefit.post_title : ''}
            </Text>

            <Text style={styles.description} testID="description">
              {benefit.bloque_decriptivo_1 ? benefit.bloque_decriptivo_1 : ''}
            </Text>

            <Text style={[styles.description, styles.mt]} testID="date">
              {benefit.fecha ? benefit.fecha : ''}
            </Text>

            {benefit.content_condicion != null &&
              benefit.condicioncomercial != null && (
                <Pressable
                  testID="conditions"
                  style={[styles.selectorContainer, styles.mt]}
                  onPress={() => handleCondition(1)}>
                  <Text style={styles.selectorText}>
                    {t('benefits.term_0')}
                  </Text>
                  <Image source={ArrowRight} style={styles.selectorIcon} />
                </Pressable>
              )}

            {benefit.Url_pdf !== null && benefit.Url_pdf !== '' && (
              <Pressable
                testID="terms"
                style={styles.selectorContainer}
                onPress={() => handleCondition(2)}>
                <Text style={styles.selectorText}>{t('benefits.term_1')}</Text>
                <Image source={ArrowRight} style={styles.selectorIcon} />
              </Pressable>
            )}

            <Text style={[styles.title, styles.mt]}>
              {t('benefits.info_title')}
            </Text>

            <Text style={styles.subheading}>{t('benefits.label_1')}</Text>
            <Text style={styles.description} testID="address">
              {benefit.direccion}
            </Text>

            {benefit.telefono !== '' && benefit.telefono !== null && (
              <>
                <Text style={styles.subheading}>{t('benefits.label_2')}</Text>
                <Text style={styles.description} testID="phone">
                  {benefit.telefono}
                </Text>
              </>
            )}

            {benefit.email !== '' && benefit.email !== null && (
              <>
                <Text style={styles.subheading}>{t('benefits.label_3')}</Text>
                <Pressable onPress={() => handleSocial(benefit.email)}>
                  <Text style={styles.description} testID="email">
                    {benefit.email}
                  </Text>
                </Pressable>
              </>
            )}

            {benefit.web !== '' && benefit.web !== null && (
              <>
                <Text style={styles.subheading}>{t('benefits.label_4')}</Text>
                <Pressable onPress={() => handleSocial(benefit.web)}>
                  <Text style={styles.description} testID="web">
                    {benefit.web}
                  </Text>
                </Pressable>
              </>
            )}

            <View style={styles.socialContainer}>
              {benefit.face != null && benefit.face.includes('http') && (
                <Pressable
                  testID="face"
                  onPress={() => handleSocial(benefit.face)}>
                  <Image source={FaceLogo} style={styles.socialImg} />
                </Pressable>
              )}

              {benefit.instagram != null && benefit.instagram.includes('http') && (
                <Pressable onPress={() => handleSocial(benefit.instagram)}>
                  <Image
                    source={InstaLogo}
                    style={[styles.socialImg, styles.socialImgM]}
                  />
                </Pressable>
              )}

              {benefit.twitter != null && benefit.twitter.includes('http') && (
                <Pressable onPress={() => handleSocial(benefit.twitter)}>
                  <Image
                    source={TwitterLogo}
                    style={[styles.socialImg, styles.socialImgM]}
                  />
                </Pressable>
              )}
            </View>
            {benefit.url_boton !== '' && benefit.url_boton !== null && (
              <View style={styles.btnContainer}>
                <Button
                  onPress={() => handlePromo(benefit)}
                  text={
                    isImageUrl(benefit.url_boton)
                      ? t('benefits.use')
                      : t('benefits.buy-here')
                  }
                  variant={`primary`}
                />
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default BenefitsDetailsScreen;
