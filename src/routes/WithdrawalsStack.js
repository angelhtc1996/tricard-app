import React from 'react';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createStackNavigator} from '@react-navigation/stack';

import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import CloseIcon from 'components/Shared/Header/CloseIcon/CloseIcon';

import BpmMainScreen from 'screens/App/Withdrawals/BpmMain/BpmMain';
import BpmStep1Screen from 'screens/App/Withdrawals/BpmStep1/BpmStep1';
import BpmStep2Screen from 'screens/App/Withdrawals/BpmStep2/BpmStep2';
import BpmStep3Screen from 'screens/App/Withdrawals/BpmStep3/BpmStep3';
import BpmStep4Screen from 'screens/App/Withdrawals/BpmStep4/BpmStep4';
import BpmResultScreen from 'screens/App/Withdrawals/BpmResult/BpmResult';
import NoWithdrawalScreen from 'screens/App/Withdrawals/NoWithdrawals/NoWithdrawals';

const Stack = createStackNavigator();

const WithdrawalsStack = () => {
  const {t} = useTranslation();

  return (
    <Stack.Navigator
      initialRouteName="BpmMain"
      screenOptions={{
        headerTitleAlign: 'center',
        headerTransparent: false,
      }}>
      <Stack.Screen
        name="BpmMain"
        component={BpmMainScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal_main')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="BpmStep1"
        component={BpmStep1Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="BpmStep2"
        component={BpmStep2Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="BpmStep3"
        component={BpmStep3Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="BpmStep4"
        component={BpmStep4Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="BpmResult"
        component={BpmResultScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => null,
          headerLeft: () => null,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="NoWithdrawals"
        component={NoWithdrawalScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.withdrawal')} />
          ),
          headerLeft: () => <CloseIcon reset={true} page="Home" />,
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};

export default WithdrawalsStack;
