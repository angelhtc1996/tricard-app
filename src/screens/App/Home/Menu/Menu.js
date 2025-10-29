import React, {useEffect, useState} from 'react';
import styles from './styles';

import {useReduxSelector, useReduxDispatch} from 'store';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  StatusBar,
  NativeModules,
} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {useNavigation} from '@react-navigation/native';

import ConfirmAlert from 'components/Shared/Alerts/ConfirmAlert/ConfirmAlert';
import MenuItem from 'components/App/Screens/Menu/MenuItem/MenuItem';

import {clearToken, clearCredentials} from 'store/modules/auth';
import {setAppIsLoading} from 'store/modules/app';
import {resetCustomerState} from 'store/modules/customer';
import {signOut} from 'services/TRICOT/TRICOR067';

import {openUrlAction} from 'utils/utils/openUrlAction';

import Logo from 'assets/images/tricot-visa-512.webp';
import UserIcon from 'assets/images/sidebar_user.webp';
import CloseIcon from 'assets/images/sidebar_close.webp';
import EditIcon from 'assets/images/edit.webp';
import PassIcon from 'assets/images/pass.webp';
import ClubIcon from 'assets/images/sidebar_star.webp';
import DocumentsIcon from 'assets/images/sidebar_document.webp';
import InsuranceIcon from 'assets/images/sidebar_shield.webp';
import AccountIcon from 'assets/images/sidebar_search.webp';
import PaymentIcon from 'assets/images/sidebar_receipt.webp';
import CallIcon from 'assets/images/sidebar_phone.webp';
import LogoutIcon from 'assets/images/logout.webp';
import MCReactModule from 'react-native-marketingcloudsdk';
const {ISReactModule} = NativeModules;
import CONFIG from 'utils/config';
import {isCredit} from 'utils/utils/productType';
import Loader from 'components/Shared/Loader/Loader';

const MenuScreen = () => {
  const navigation = useNavigation();
  const dispatch = useReduxDispatch();

  const {t} = useTranslation();

  const customer = useReduxSelector(state => state.customer.data);

  const {rut} = useReduxSelector(state => state.authentication.credentials);
  const token = useReduxSelector(state => state.authentication.token);
  const access_token = useReduxSelector(
    state => state.authentication.accessToken,
  );
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );
  const {productCode} = productSelected;

  const [isLoading, setIsLoading] = useState(false);

  const menuOptions = [
    {
      name: 'menu.pass',
      action: 'page',
      page: 'Benefits',
      icon: PassIcon,
      enabled: false,
    },
    {
      name: 'menu.benefits',
      action: 'page',
      page: 'Benefits',
      icon: ClubIcon,
      enabled: true,
    },
    {
      name: 'menu.documents',
      action: 'page',
      page: 'DocumentMenu',
      icon: DocumentsIcon,
      enabled: true,
    },
    {
      name: 'menu.insurance',
      action: 'page',
      page: 'Home',
      icon: InsuranceIcon,
      enabled: false,
    },
    {
      name: isCredit(productCode) ? 'menu.statement' : 'menu.statement-prepaid',
      action: 'page',
      page: 'Statement',
      icon: AccountIcon,
      enabled: productCode !== null,
    },
    {
      name: isCredit(productCode) ? 'menu.payments' : 'menu.payments-prepaid',
      action: 'page',
      page: 'PaymentHistory',
      icon: PaymentIcon,
      enabled: productCode !== null,
    },
    {
      name: 'menu.branches',
      action: 'page',
      page: 'Branch',
      icon: ClubIcon,
      enabled: true,
    },
    {
      name: 'menu.contact',
      action: 'phone',
      phone: CONFIG.PHONESERVICE0,
      icon: CallIcon,
      enabled: true,
    },
  ];

  const [userName, setUserName] = useState(null);
  const [alertData, setAlertData] = useState(null);

  useEffect(() => {
    const parent = navigation.getParent();
    parent.setOptions({tabBarVisible: false});
  }, []);

  useEffect(() => {
    setCustomerData();
  }, [customer]);

  const setCustomerData = () => {
    if (customer) {
      const name = customer.name ? customer.name : '';
      const firstLastname = customer.firstLastname
        ? customer.firstLastname
        : '';
      const secondLastname = customer.secondLastname
        ? customer.secondLastname
        : '';
      const customerName = `${name} ${firstLastname} ${secondLastname}`;
      setUserName(customerName);
    }
  };

  const goToPage = page => {
    navigation.navigate(page);
  };

  const logout = async () => {
    const params = {
      rut,
      token,
      access_token,
    };
    setIsLoading(true);
    try {
      await signOut(params, dispatch);
      setIsLoading(false);
      clearAllStates();
    } catch (_error) {
      setIsLoading(false);
      clearAllStates();
    }
  };

  const clearAllStates = async () => {
    MCReactModule.setContactKey('0');
    MCReactModule.clearAttribute('rut');
    ISReactModule.setUser('');
    ISReactModule.clearAttribute('rut');
    dispatch(setAppIsLoading());
    dispatch(resetCustomerState());
    dispatch(clearCredentials());
    dispatch(clearToken());
  };

  const showConfirmLogout = () => {
    setAlertData({
      title: `${t('logout_title')}`,
      summary: `${t('logout_dialog_summary')}`,
      show: true,
    });
  };

  const callToSupport = phone => {
    openUrlAction('phone', phone);
  };

  const handleMenu = item => {
    if (item.action === 'page') {
      goToPage(item.page);
    } else if (item.action === 'phone') {
      callToSupport(item.phone);
    }
  };

  const buildOptions = () => {
    return menuOptions.map((item, index) => {
      if (item.enabled) {
        return (
          <MenuItem
            key={index}
            index={index}
            item={item}
            onPress={i => handleMenu(i)}
          />
        );
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />

      {isLoading && <Loader show={isLoading} />}

      <ConfirmAlert
        data={alertData}
        confirmText={`${t('exit')}`}
        cancelText={`${t('cancel')}`}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
          logout();
        }}
        onCancel={() => setAlertData({title: '', summary: '', show: false})}
      />

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.iconsContainer}>
            <Image source={Logo} style={styles.logo} />
            <Pressable
              testID="closeIcon"
              style={styles.closeContainer}
              onPress={() => goToPage('Home')}>
              <Image source={CloseIcon} style={styles.closeIcon} />
            </Pressable>
          </View>

          <View style={styles.userContainer}>
            <Image source={UserIcon} style={styles.userIcon} />
            <Text style={styles.username}>{userName ? userName : '--'}</Text>
            {userName && (
              <Pressable
                testID="profile"
                style={styles.editBtn}
                onPress={() => goToPage('ProfileMenu')}>
                <Image source={EditIcon} style={styles.editIcon} />
              </Pressable>
            )}
          </View>
        </View>
      </View>

      <ScrollView
        bounces={false}
        style={styles.scrollContent}
        showsVerticalScrollIndicator={true}>
        <View style={styles.content}>
          {buildOptions()}

          <Pressable
            style={styles.logoutContainer}
            onPress={() => showConfirmLogout()}>
            <Text style={styles.textLogout}>Cerrar sesión</Text>
            <Image source={LogoutIcon} style={styles.logoutIcon} />
          </Pressable>

          <Text style={styles.cmfText}>
            Infórmese sobre las entidades autorizadas para emitir Tarjetas de
            Pago en el país, quienes se encuentran inscritas en los Registros de
            Emisores de Tarjetas que lleva la CMF, en{' '}
            <Text
              style={styles.cmfLink}
              onPress={() => openUrlAction('', 'https://www.cmfchile.cl')}>
              www.cmfchile.cl
            </Text>
            .
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default MenuScreen;
