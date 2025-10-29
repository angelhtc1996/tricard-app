import React, {useState, useEffect, useLayoutEffect} from 'react';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import styles from './styles';

import {View, Text, ScrollView} from 'react-native';

import {useNavigation, useRoute} from '@react-navigation/native';

import PDFView from 'react-native-view-pdf';

const ConditionDetailsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState(1);

  useEffect(() => {
    if (
      route != null &&
      route.params != null &&
      route.params.resource != null &&
      route.params.title != null &&
      route.params.mode != null
    ) {
      setContent(route.params.resource);
      setTitle(route.params.title);
      setMode(route.params.mode);
    }
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => <HeaderTitle title={title} />,
    });
  }, [navigation, title]);

  return (
    <View style={styles.container}>
      {mode === 1 && (
        <ScrollView style={styles.scrollContent} bounces={false}>
          <View style={styles.content}>
            <Text style={styles.text}>{content}</Text>
          </View>
        </ScrollView>
      )}

      {mode === 2 && (
        <PDFView
          fadeInDuration={250.0}
          style={{flex: 1}}
          resource={content}
          resourceType={`url`}
          onLoad={() => {
            console.log(`PDF rendered from url`);
          }}
          onError={error => {
            console.log('Cannot render PDF', error);
          }}
        />
      )}
    </View>
  );
};

export default ConditionDetailsScreen;
