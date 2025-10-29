import React from 'react';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createStackNavigator} from '@react-navigation/stack';

import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import CloseIcon from 'components/Shared/Header/CloseIcon/CloseIcon';

import InvoicedMovementScreen from 'screens/App/Home/Movements/InvoicedMovement/InvoicedMovement';

const Stack = createStackNavigator();

const MovementStack = () => {
  const {t} = useTranslation();

  return (
    <Stack.Navigator
      initialRouteName="InvoicedMovement"
      screenOptions={{
        headerTitleAlign: 'center',
        headerTransparent: false,
      }}>
      <Stack.Screen
        name="InvoicedMovement"
        component={InvoicedMovementScreen}
        options={{
          headerBackTitle: () => null,
          headerLeft: () => <CloseIcon page="Home" />,
          headerTitle: () => <HeaderTitle title={t('homeStack.movements')} />,
        }}
      />
    </Stack.Navigator>
  );
};

export default MovementStack;
