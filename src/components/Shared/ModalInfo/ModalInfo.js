import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import {Modal, View, Text, Image, Pressable, ScrollView} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import CloseIcon from 'assets/images/close.webp';
import DownIcon from 'assets/images/arrow-down.webp';

import {validateArray} from 'utils/utils/validateArray';

const sectionOptions = [
  {title: 'modalInfo.label_5', content: 'quien_puede_aseg'},
  {title: 'modalInfo.label_6', content: 'plazo'},
  {title: 'modalInfo.label_9', content: 'plazo_p'},
  {title: 'modalInfo.label_10', content: 'condiciones'},
  {title: 'modalInfo.label_11', content: 'exclusiones'},
  {title: 'modalInfo.label_12', content: 'cfm'},
  {title: 'modalInfo.label_13', content: 'denuncio'},
  {title: 'modalInfo.label_14', content: 'causales'},
  {title: 'modalInfo.label_15', content: 'compania'},
  {title: 'modalInfo.label_16', content: 'telefono'},
];

const ModalInfo = props => {
  const {t} = useTranslation();

  const [data, setdata] = useState(data);
  const [tabActive, setTabActive] = useState(0);
  const [sectionView, setSectionView] = useState(0);

  useEffect(() => {
    if (validateArray(props.data) && props.mode != null) {
      let post_title = 'vida';
      if (props.mode === 0) {
        post_title = 'desgravamen';
      } else if (props.mode === 1) {
        post_title = 'cesantía';
      } else if (props.mode === 2) {
        post_title = 'vida';
      }

      const aux = props.data.find(item =>
        item.post_title.toLowerCase().includes(post_title),
      );
      setdata(aux);
    }
  }, [props.data, props.mode]);

  const handleView = index => {
    if (sectionView === index) {
      setSectionView(0);
    } else {
      setSectionView(index);
    }
  };

  const Tab0 = () => (
    <View style={styles.tabContent}>
      <Text style={styles.subheading}>{t('modalInfo.label_3')}</Text>
      <Text style={styles.summary}>{data.descripcion}</Text>

      {/* <Text style={styles.subheading}>{t('modalInfo.label_4')}</Text> */}

      <View style={styles.sectionContainer}>
        {sectionOptions.map((item, index) => (
          <View key={index}>
            <Pressable
              style={styles.selectorContainer}
              onPress={() => handleView(index + 1)}>
              <Text style={styles.subheading}>{t(item.title)}</Text>
              {index + 1 != sectionView && (
                <Image source={DownIcon} style={styles.iconDrop} />
              )}
            </Pressable>
            {sectionView === index + 1 && (
              <Text style={styles.summary}>{data[item.content]}</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );

  const Tab1 = () => (
    <View style={styles.tabContent}>
      <Text style={styles.subheading}>{t('modalInfo.label_7')}</Text>
      <Text style={styles.summary}>{data.beneficios}</Text>
    </View>
  );

  const Tab2 = () => (
    <View style={styles.tabContent}>
      <Text style={styles.subheading}>{t('modalInfo.label_8')}</Text>
      <Text style={styles.summary}>{data.coberturas}</Text>
    </View>
  );

  return (
    <Modal
      style={styles.container}
      animationType="slide"
      visible={props ? props.show : false}
      supportedOrientations={['portrait', 'landscape']}>
      <ScrollView
        bounces={false}
        style={styles.scrollContent}
        showsVerticalScrollIndicator={true}>
        <Pressable testID="cancelBtn" onPress={() => props.onCancel()}>
          <Image source={CloseIcon} style={styles.closeIcon} />
        </Pressable>

        {data != null && (
          <View>
            <Text style={styles.title}>{data.post_title}</Text>
            <View style={styles.tabContainer}>
              <Pressable
                style={[
                  styles.tab,
                  tabActive === 0 ? styles.tabActive : styles.tabInactive,
                ]}
                onPress={() => setTabActive(0)}>
                <Text
                  style={[
                    styles.tabText,
                    tabActive === 0
                      ? styles.tabTextActive
                      : styles.tabTextInactive,
                  ]}>
                  {t('modalInfo.label_0')}
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.tab,
                  tabActive === 1 ? styles.tabActive : styles.tabInactive,
                ]}
                onPress={() => setTabActive(1)}>
                <Text
                  style={[
                    styles.tabText,
                    tabActive === 1
                      ? styles.tabTextActive
                      : styles.tabTextInactive,
                  ]}>
                  {t('modalInfo.label_1')}
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.tab,
                  tabActive === 2 ? styles.tabActive : styles.tabInactive,
                ]}
                onPress={() => setTabActive(2)}>
                <Text
                  style={[
                    styles.tabText,
                    tabActive === 2
                      ? styles.tabTextActive
                      : styles.tabTextInactive,
                  ]}>
                  {t('modalInfo.label_2')}
                </Text>
              </Pressable>
            </View>

            {tabActive === 0 && <Tab0 />}

            {tabActive === 1 && <Tab1 />}

            {tabActive === 2 && <Tab2 />}
          </View>
        )}
      </ScrollView>
    </Modal>
  );
};

ModalInfo.propTypes = {
  data: PropTypes.array,
  mode: PropTypes.number,
  show: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ModalInfo;
