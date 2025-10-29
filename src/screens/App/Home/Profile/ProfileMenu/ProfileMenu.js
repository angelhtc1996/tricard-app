import React from 'react';
import styles from './styles';

import {View, StatusBar, VirtualizedList} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';

import SubMenuItem from 'components/Shared/SubMenuItem/SubMenuItem';

const options = [
  {id: 0, name: 'option0', icon: 4, page: 'PersonalInformation'},
  {id: 1, name: 'option1', icon: 5, page: 'CommercialData'},
  {id: 2, name: 'option2', icon: 6, page: 'ChangePassword'},
  {id: 3, name: 'option3', icon: 7, page: 'EditEmail'},
  {id: 4, name: 'option4', icon: 8, page: 'EditPhone'},
];
const ProfileMenuScreen = () => {
  const {t} = useTranslation();

  const navigation = useNavigation();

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
          initialNumToRender={5}
          renderItem={({item}) => (
            <SubMenuItem
              icon={item.icon}
              name={t(`profileMenu.${item.name}`)}
              onPress={() => navigation.navigate(item.page)}
            />
          )}
          keyExtractor={item => item.id.toString()}
          getItemCount={getItemCount}
          getItem={getItem}
        />
      </View>
    </View>
  );
};

export default ProfileMenuScreen;
