import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import BackIcon from 'components/Shared/Header/BackIcon/BackIcon';
import MenuIcon from 'components/Shared/Header/MenuIcon/MenuIcon';

import CardDetailsScreen from 'screens/App/Card/CardDetails/CardDetails';
import CardPayScreen from 'screens/App/Payment/CardPay/CardPay';
import CardConfirmPayScreen from 'screens/App/Payment/CardConfirmPay/CardConfirmPay';
import PaymentHistoryScreen from 'screens/App/Home/PaymentHistory/PaymentHistory';
import StatementScreen from 'screens/App/Home/Documents/Statement/Statement';
import LockCardScreen from 'screens/App/LockCard/LockCard';

const Stack = createStackNavigator();

const CardStack = () => (
  <Stack.Navigator
    initialRouteName="CardDetails"
    screenOptions={{
      headerTitleAlign: 'center',
      headerTransparent: false,
    }}>
    <Stack.Screen
      name="CardDetails"
      component={CardDetailsScreen}
      options={{
        headerRight: () => <MenuIcon />,
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />

    <Stack.Screen
      name="CardPay"
      component={CardPayScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />

    <Stack.Screen
      name="CardConfirmPay"
      component={CardConfirmPayScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />

    <Stack.Screen
      name="PaymentHistory"
      component={PaymentHistoryScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />

    <Stack.Screen
      name="Statement"
      component={StatementScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />

    <Stack.Screen
      name="LockCard"
      component={LockCardScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: null,
      }}
    />
  </Stack.Navigator>
);

export default CardStack;
