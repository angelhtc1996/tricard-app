import React, {useRef, useState, useImperativeHandle, forwardRef} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';

import WebView from 'react-native-webview';

import CONFIG from 'utils/config';

const Recaptcha = forwardRef((props, ref) => {
  const captchaRef = useRef(null);

  const [captchaToken, setCaptchaToken] = useState(null);

  useImperativeHandle(ref, () => ({
    refreshToken() {
      refreshToken();
    },
    reload() {
      reload();
    },
  }));

  const refreshToken = () => {
    if (captchaRef && captchaRef.current) {
      captchaRef.current.injectJavaScript(getExecutionFunction());
    }
  };

  const reload = () => {
    if (captchaRef && captchaRef.current) {
      captchaRef.current.reload();
    }
  };

  const patchPostMessageJsCode = `(${String(function () {
    const originalPostMessage = window.postMessage;
    const patchedPostMessage = (message, targetOrigin, transfer) => {
      originalPostMessage(message, targetOrigin, transfer);
    };
    patchedPostMessage.toString = () =>
      String(Object.hasOwnProperty).replace('hasOwnProperty', 'postMessage');
    window.postMessage = patchedPostMessage;
  })})();`;

  const getExecutionFunction = () => {
    return `window.grecaptcha.execute('${CONFIG.CAPTCHAKEY}', { action: 'submit' }).then(    
      function(args) {                            
        window.ReactNativeWebView.postMessage(args);
      }
    );true;`;
  };

  const getInvisibleRecaptchaContent = () => {
    return `<!DOCTYPE html><html><head>
      <script src="https://www.google.com/recaptcha/api.js?render=${CONFIG.CAPTCHAKEY}"></script>      
      </head></html>`;
  };

  return (
    <WebView
      testID={props.testID}
      ref={captchaRef}
      javaScriptEnabled={true}
      originWhitelist={['*']}
      automaticallyAdjustContentInsets
      mixedContentMode={'always'}
      injectedJavaScript={patchPostMessageJsCode}
      source={{
        html: getInvisibleRecaptchaContent(),
        baseUrl: CONFIG.CAPTCHADOMAIN,
      }}
      onMessage={e => {
        const token = e.nativeEvent.data;
        if (captchaToken == null && token.includes('no token')) {
          props.onError('get recaptcha token timeout');
        } else {
          setCaptchaToken(token);
          props.onReceiveToken(token);
        }
      }}
      onError={e => {
        console.error('webview onError ' + e);
        props.onError(e);
      }}
      onHttpError={e => {
        console.error('http error ' + e);
        props.onError(e);
      }}
      containerStyle={styles.container}
      startInLoadingState={true}
    />
  );
});

Recaptcha.propTypes = {
  onError: PropTypes.func,
  onReceiveToken: PropTypes.func,
};

export default Recaptcha;
