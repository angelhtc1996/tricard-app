import React from 'react';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import normalize from 'react-native-normalize';

import NonInvoicedMovementScreen from 'screens/App/Home/Movements/NonInvoicedMovement/NonInvoicedMovement';
import InvoicedMovementScreen from 'screens/App/Home/Movements/InvoicedMovement/InvoicedMovement';

import {RED} from 'utils/colors';

const Tab = createMaterialTopTabNavigator();

const MovementsTab = () => {
  const {t} = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="NonInvoicedMovement"
      screenOptions={{
        tabBarLabelStyle: {
          fontFamily: 'Gotham-Medium',
          fontSize: normalize(13),
          paddingVertical: normalize(10),
          textAlign: 'center',
        },
        tabBarIndicatorStyle: {
          backgroundColor: RED,
        },
      }}>
      <Tab.Screen
        name="InvoicedMovement"
        component={InvoicedMovementScreen}
        options={{
          tabBarLabel: t('navigation_stack.invoiced'),
        }}
      />

      <Tab.Screen
        name="NonInvoicedMovement"
        component={NonInvoicedMovementScreen}
        options={{
          tabBarLabel: t('navigation_stack.nonInvoiced'),
        }}
      />
    </Tab.Navigator>
  );
};

export default MovementsTab;
