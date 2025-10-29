import React, {useEffect, useState} from 'react';
import styles from './styles';

import {StatusBar} from 'react-native';
import WebView from 'react-native-webview';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';

import HeaderDivider from 'components/Shared/Header/HeaderDivider/HeaderDivider';
import Loader from 'components/Shared/Loader/Loader';

const PaymentRenegotiationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [showLoader, setShowLoader] = useState(false);

  const [contentHtml, setContentHtml] = useState('');
  const [token, setToken] = useState(null);
  const [method, setMethod] = useState(null);

  useEffect(() => {
    if (route && route.params && route.params.html) {
      setContentHtml(route.params.html);
    }
    if (route && route.params && route.params.token) {
      setToken(route.params.token);
    }

    if (route && route.params && route.params.method) {
      setMethod(route.params.method.toUpperCase());
    }
  }, []);

  const navigationStateChange = state => {
    if (
      state != null &&
      (state.url.includes('/context') || state.url.includes('/voucher.cgi'))
    ) {
      navigation.navigate('RenegotiationStep3', {
        gateway: {name: method, paymentTransactionId: token},
      });
    }
  };

  const INJECTEDJAVASCRIPT = `const meta = document.createElement('meta'); meta.setAttribute('content', 'width=device-width, initial-scale=0.5, maximum-scale=0.5, user-scalable=0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta); `;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor={'transparent'}
      />
      <HeaderDivider />
      {showLoader && <Loader show={showLoader} />}

      <WebView
        testID="webview"
        source={{html: contentHtml}}
        containerStyle={styles.webview}
        onNavigationStateChange={navigationStateChange}
        javaScriptEnabled
        injectedJavaScript={INJECTEDJAVASCRIPT}
        originWhitelist={['*']}
        scalesPageToFit={true}
        scrollEnabled={true}
        onError={e => console.error(e)}
        onLoad={() => setShowLoader(false)}
        onLoadStart={() => setShowLoader(true)}
      />
    </SafeAreaView>
  );
};

export default PaymentRenegotiationScreen;
