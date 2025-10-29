import React from 'react';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createStackNavigator} from '@react-navigation/stack';

import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import CloseIcon from 'components/Shared/Header/CloseIcon/CloseIcon';
import BackIcon from 'components/Shared/Header/BackIcon/BackIcon';

import RenegotiationStep1Screen from 'screens/App/Renegotiations/RenegotiationStep1/RenegotiationStep1';
import RenegotiationStep2Screen from 'screens/App/Renegotiations/RenegotiationStep2/RenegotiationStep2';
import RenegotiationStep3Screen from 'screens/App/Renegotiations/RenegotiationStep3/RenegotiationStep3';
import RenegotiationSimulation1Screen from 'screens/App/Renegotiations/RenegotiationSimulation1/RenegotiationSimulation1';
import RenegotiationSimulation2Screen from 'screens/App/Renegotiations/RenegotiationSimulation2/RenegotiationSimulation2';
import PaymentRenegotiationScreen from 'screens/App/Renegotiations/PaymentRenegotiation/PaymentRenegotiation';

const Stack = createStackNavigator();

const RenegotiationStack = () => {
  const {t} = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTransparent: false,
      }}>
      <Stack.Screen
        name="RenegotiationStep1"
        component={RenegotiationStep1Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerLeft: () => <CloseIcon page="Home" />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="RenegotiationStep2"
        component={RenegotiationStep2Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerBackImage: () => <BackIcon />,
          // headerLeft: () => <CloseIcon page="Home" reset />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="RenegotiationStep3"
        component={RenegotiationStep3Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerLeft: () => <CloseIcon page="Home" />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="RenegotiationSimulation1"
        component={RenegotiationSimulation1Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerBackImage: () => <BackIcon />,
          // headerLeft: () => <CloseIcon page="Home" reset />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="RenegotiationSimulation2"
        component={RenegotiationSimulation2Screen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerBackImage: () => <BackIcon />,
          // headerLeft: () => <CloseIcon page="Home" reset />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="PaymentRenegotiation"
        component={PaymentRenegotiationScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('navigation_stack.renegotiation')} />
          ),
          headerLeft: () => <CloseIcon page="RenegotiationStep1" />,
          headerTransparent: true,
          animationEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default RenegotiationStack;
