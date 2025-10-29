import React, {useEffect} from 'react';
import styles from './styles';

import {View, StatusBar, VirtualizedList, NativeModules} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';
import {useReduxSelector} from 'store';

import SubMenuItem from 'components/Shared/SubMenuItem/SubMenuItem';
import {isCredit} from 'utils/utils/productType';

const {ISReactModule} = NativeModules;

const DocumentMenuScreen = () => {
  const {t} = useTranslation();

  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  const options = [
    {id: 0, name: 'option0', icon: 0, page: 'DocumentTickets', enabled: true},
    {id: 1, name: 'option1', icon: 1, page: 'DocumentContracts', enabled: true},
    {
      id: 2,
      name: isCredit(productSelected.productCode) ? 'option2' : 'option4',
      icon: 2,
      page: 'Statement',
      enabled: productSelected.productCode !== null,
    },
    {id: 3, name: 'option3', icon: 3, page: 'DocumentInsurance', enabled: true},
  ];

  const navigation = useNavigation();

  useEffect(() => {
    ISReactModule.trackAction('App - Mis documentos');
    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: true});

    return () => {
      parent.setOptions({tabBarVisible: false});
    };
  }, []);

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

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <View style={styles.content}>
        <VirtualizedList
          showsVerticalScrollIndicator={false}
          data={options}
          initialNumToRender={4}
          renderItem={({item}) =>
            item.enabled && (
              <SubMenuItem
                icon={item.icon}
                name={t(`documentMenu.${item.name}`)}
                onPress={() => navigation.navigate(item.page)}
              />
            )
          }
          keyExtractor={item => item.id.toString()}
          getItemCount={getItemCount}
          getItem={getItem}
        />
      </View>
    </View>
  );
};

export default DocumentMenuScreen;
