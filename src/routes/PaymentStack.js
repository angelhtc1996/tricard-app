import React from 'react';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createStackNavigator, HeaderBackButton} from '@react-navigation/stack';

import BackIcon from 'components/Shared/Header/BackIcon/BackIcon';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import CloseIcon from 'components/Shared/Header/CloseIcon/CloseIcon';

import CardPayScreen from 'screens/App/Payment/CardPay/CardPay';
import CardConfirmPayScreen from 'screens/App/Payment/CardConfirmPay/CardConfirmPay';
import PaymentWebviewScreen from 'screens/App/Payment/PaymentWebview/PaymentWebview';

const Stack = createStackNavigator();

const PaymentStack = () => {
  const {t} = useTranslation();

  return (
    <Stack.Navigator
      initialRouteName={`CardPay`}
      screenOptions={{
        headerTitleAlign: 'center',
        headerTransparent: false,
      }}>
      <Stack.Screen
        name="CardPay"
        component={CardPayScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.payment')} />
          ),
          headerLeft: () => <CloseIcon page="Home" />,
          headerTransparent: true,
        }}
      />

      <Stack.Screen
        name="CardConfirmPay"
        component={CardConfirmPayScreen}
        options={({_route, navigation}) => ({
          headerLeft: props => (
            <HeaderBackButton
              {...props}
              onPress={() => {
                navigation.navigate('CardPay', {refresh: false});
              }}
            />
          ),
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.payConfirm')} />
          ),
          headerTransparent: true,
        })}
      />

      <Stack.Screen
        name="PaymentWebview"
        component={PaymentWebviewScreen}
        options={{
          headerBackImage: () => null,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.enrollCard')} />
          ),
          headerTransparent: true,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default PaymentStack;
