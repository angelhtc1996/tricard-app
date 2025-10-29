import React from 'react';

import {Platform} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import normalize from 'react-native-normalize';
import DeviceInfo from 'react-native-device-info';

//Components
import TabIcon from 'components/Shared/TabIcon/TabIcon';
import TabLabel from 'components/Shared/TabLabel/TabLabel';

//Stacks
import HomeStack from './HomeStack';
import OnboardingStack from './OnboardingStack';
import PaymentStack from './PaymentStack';
import WithdrawalsStack from './WithdrawalsStack';
import RenegotiationStack from './RenegotiationStack';
import LockStack from './LockStack';
import MovementStack from './MovementStack';

//Tab icons
import HomeIcon from 'assets/images/menu_home.webp';
import ReceiptIcon from 'assets/images/menu_receipt.webp';
import AdvanceIcon from 'assets/images/menu_advance.webp';
import WalletIcon from 'assets/images/menu_wallet.webp';
import LockIcon from 'assets/images/menu_lock.webp';
import MovementsIcon from 'assets/images/menu-movements.png';

import {RED, BLACK} from 'utils/colors';
import {isCredit, isPrepaid} from 'utils/utils/productType';
import {useReduxSelector} from 'store';

const Tab = createBottomTabNavigator();

const AppStack = () => {
  const {t} = useTranslation();
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );
  const firstLaunch = useReduxSelector(state => state.app.firstLaunch);

  return (
    <Tab.Navigator
      initialRouteName={firstLaunch ? 'Onboarding' : 'Home'}
      tabBarOptions={{
        activeTintColor: RED,
        inactiveTintColor: BLACK,
        style: {
          height:
            Platform.OS === 'ios' && DeviceInfo.hasNotch()
              ? normalize(110)
              : normalize(90),
          paddingBottom:
            Platform.OS === 'ios' && DeviceInfo.hasNotch()
              ? normalize(25)
              : normalize(8),
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarLabel: props => <TabLabel label={t('tabs.home')} {...props} />,
          tabBarIcon: () => <TabIcon icon={HomeIcon} />,
        }}
      />

      {firstLaunch && (
        <Tab.Screen
          name="Onboarding"
          component={OnboardingStack}
          options={{
            tabBarLabel: props => <TabLabel label={'Onboarding'} {...props} />,
            tabBarIcon: () => null,
          }}
        />
      )}

      {isCredit(productSelected.productCode) && (
        <Tab.Screen
          name="Payment"
          component={PaymentStack}
          options={{
            tabBarLabel: props => (
              <TabLabel label={t('tabs.payment')} {...props} />
            ),
            tabBarIcon: () => <TabIcon icon={ReceiptIcon} />,
          }}
        />
      )}

      {isCredit(productSelected.productCode) && (
        <Tab.Screen
          name="Withdrawals"
          component={WithdrawalsStack}
          options={{
            tabBarLabel: props => (
              <TabLabel label={t('tabs.withdrawals')} {...props} />
            ),
            tabBarIcon: () => <TabIcon icon={AdvanceIcon} />,
          }}
        />
      )}

      {isCredit(productSelected.productCode) && (
        <Tab.Screen
          name="Renegotiation"
          component={RenegotiationStack}
          options={{
            tabBarLabel: props => (
              <TabLabel label={t('tabs.Renegotiation')} {...props} />
            ),
            tabBarIcon: () => <TabIcon icon={WalletIcon} />,
          }}
        />
      )}

      {isPrepaid(productSelected.productCode) && (
        <Tab.Screen
          name="Movements"
          component={MovementStack}
          options={{
            tabBarLabel: props => <TabLabel label={'Movimientos'} {...props} />,
            tabBarIcon: () => <TabIcon icon={MovementsIcon} />,
          }}
        />
      )}

      {(isPrepaid(productSelected.productCode) ||
        isCredit(productSelected.productCode)) && (
        <Tab.Screen
          name="Lock"
          component={LockStack}
          options={{
            tabBarLabel: props => (
              <TabLabel label={t('tabs.lock')} {...props} />
            ),
            tabBarIcon: () => <TabIcon icon={LockIcon} />,
          }}
        />
      )}
    </Tab.Navigator>
  );
};

export default AppStack;
