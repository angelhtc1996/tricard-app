import React from 'react';

import {createStackNavigator, HeaderBackButton} from '@react-navigation/stack';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import MenuIcon from 'components/Shared/Header/MenuIcon/MenuIcon';
import HeaderLogo from 'components/Shared/Header/HeaderLogo/HeaderLogo';
import BackIcon from 'components/Shared/Header/BackIcon/BackIcon';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';
import CloseIcon from 'components/Shared/Header/CloseIcon/CloseIcon';

import HomeScreen from 'screens/App/Home/Home/Home';
import MenuScreen from 'screens/App/Home/Menu/Menu';
import BenefitsScreen from 'screens/App/Home/Benefits/Benefits/Benefits';
import BenefitsDetailsScreen from 'screens/App/Home/Benefits/BenefitsDetails/BenefitsDetails';
import ConditionDetailsScreen from 'screens/App/Home/Benefits/ConditionDetails/ConditionDetails';
import StatementScreen from 'screens/App/Home/Documents/Statement/Statement';
import PaymentHistoryScreen from 'screens/App/Home/PaymentHistory/PaymentHistory';
import BranchesScreen from 'screens/App/Home/Branches/Branches';
import BranchesMapScreen from 'screens/App/Home/Branches/BranchesMap';

//Profile stack
import ProfileMenuScreen from 'screens/App/Home/Profile/ProfileMenu/ProfileMenu';
import PersonalInformationScreen from 'screens/App/Home/Profile/PersonalInformation/PersonalInformation/PersonalInformation';
import EditAddressScreen from 'screens/App/Home/Profile/PersonalInformation/EditAddress/EditAddress';
import CommercialDataScreen from 'screens/App/Home/Profile/CommercialData/CommercialData';
import ChangePassword from 'screens/App/Home/Profile/ChangePassword/ChangePassword';
import EditEmailScreen from 'screens/App/Home/Profile/EditEmail/EditEmail/EditEmail';
import EditEmailConfirmScreen from 'screens/App/Home/Profile/EditEmail/EditEmailConfirm/EditEmailConfirm';
import EditPhoneScreen from 'screens/App/Home/Profile/EditPhone/EditPhone/EditPhone';
import EditPhoneConfirmScreen from 'screens/App/Home/Profile/EditPhone/EditPhoneConfirm/EditPhoneConfirm';

//Documents stack
import DocumentMenuScreen from 'screens/App/Home/Documents/DocumentMenu/DocumentMenu';
import DocumentTicketsScreen from 'screens/App/Home/Documents/DocumentTickets/DocumentTickets/DocumentTickets';
import DocumentContractsScreen from 'screens/App/Home/Documents/DocumentContracts/DocumentContracts';
import DocumentInsuranceScreen from 'screens/App/Home/Documents/DocumentInsurance/DocumentInsurance';
import TicketMailingScreen from 'screens/App/Home/Documents/DocumentTickets/TicketMailing/TicketMailing';

//PaymentStack
import CardPayScreen from 'screens/App/Payment/CardPay/CardPay';
import CardConfirmPayScreen from 'screens/App/Payment/CardConfirmPay/CardConfirmPay';
import PaymentWebviewScreen from 'screens/App/Payment/PaymentWebview/PaymentWebview';

//PrepaidCard
import PrepaidCardDetail from 'screens/App/Home/CardDetail/PrepaidCardDetail';

import MovementsTab from './MovementsTab';
import NonInvoicedMovementScreen from 'screens/App/Home/Movements/NonInvoicedMovement/NonInvoicedMovement';
import InvoicedMovementScreen from 'screens/App/Home/Movements/InvoicedMovement/InvoicedMovement';

import {isCredit} from 'utils/utils/productType';
import {useReduxSelector} from 'store';

const Stack = createStackNavigator();

const HomeStack = () => {
  const {t} = useTranslation();
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTransparent: false,
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerRight: () => <MenuIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderLogo />,
        }}
      />

      <Stack.Screen
        name="Menu"
        component={MenuScreen}
        options={{
          headerShown: false,
          headerBackTitle: () => null,
          headerBackImage: () => null,
          headerTransparent: true,
          headerTitle: null,
        }}
      />

      <Stack.Screen
        name="ProfileMenu"
        component={ProfileMenuScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.profile_menu')} />
          ),
        }}
      />

      <Stack.Screen
        name="PersonalInformation"
        component={PersonalInformationScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.personal_information')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="EditAddress"
        component={EditAddressScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.edit_address')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="CommercialData"
        component={CommercialDataScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.commercial_data')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTransparent: true,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.change_password')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="EditEmail"
        component={EditEmailScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => <HeaderTitle title={t('homeStack.edit_email')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="EditEmailConfirm"
        component={EditEmailConfirmScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.edit_email_confirm')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="EditPhone"
        component={EditPhoneScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => <HeaderTitle title={t('homeStack.edit_phone')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="EditPhoneConfirm"
        component={EditPhoneConfirmScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.edit_phone_confirm')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="Branch"
        component={BranchesScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.branch')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="BranchesMap"
        component={BranchesMapScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.branch')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="DocumentMenu"
        component={DocumentMenuScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.document_menu')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="DocumentTickets"
        component={DocumentTicketsScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.document_tickets')} />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="TicketMailing"
        component={TicketMailingScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.ticket_mailing')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="DocumentContracts"
        component={DocumentContractsScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.document_contracts')} />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="DocumentInsurance"
        component={DocumentInsuranceScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.document_insurance')} />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="Benefits"
        component={BenefitsScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => <HeaderTitle title={t('homeStack.benefits')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="BenefitsDetails"
        component={BenefitsDetailsScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.benefits_details')} />
          ),
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="ConditionDetails"
        component={ConditionDetailsScreen}
        options={{
          headerBackTitle: () => null,
          headerBackImage: () => <BackIcon />,
          headerTitle: '',
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="Statement"
        component={StatementScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle
              title={t(
                isCredit(productSelected.productCode)
                  ? 'homeStack.statement'
                  : 'homeStack.statement-prepaid',
              )}
            />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="PaymentHistory"
        component={PaymentHistoryScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle
              title={t(
                isCredit(productSelected.productCode)
                  ? 'homeStack.payment_history'
                  : 'homeStack.payment-prepaid',
              )}
            />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="Movements"
        component={MovementsTab}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.movements')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="NonInvoicedMovement"
        component={NonInvoicedMovementScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.movements')} />,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="InvoicedMovement"
        component={InvoicedMovementScreen}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.movements')} />,
          animationEnabled: false,
        }}
      />

      {/* Payment Stack */}

      <Stack.Screen
        name="CardPay"
        component={CardPayScreen}
        options={{
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={t('homeStack.card_pay')} />,
          headerLeft: () => <CloseIcon />,
          headerTransparent: true,
          animationEnabled: false,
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
            <HeaderTitle title={t('homeStack.card_confirm_pay')} />
          ),
          headerTransparent: true,
          animationEnabled: false,
        })}
      />

      <Stack.Screen
        name="PaymentWebview"
        component={PaymentWebviewScreen}
        options={{
          headerBackImage: () => null,
          headerBackTitle: () => null,
          headerTitle: () => (
            <HeaderTitle title={t('homeStack.payment_webview')} />
          ),
          headerTransparent: true,
          animationEnabled: false,
        }}
      />

      <Stack.Screen
        name="PrepaidCardDetail"
        component={PrepaidCardDetail}
        options={{
          headerBackImage: () => <BackIcon />,
          headerBackTitle: () => null,
          headerTitle: () => <HeaderTitle title={'Tricot Prepago'} />,
          animationEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeStack;
