import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import {LogBox} from 'react-native';

LogBox.ignoreLogs(['Setting a timer', 'Require cycle:']);

import {PersistGate} from 'redux-persist/integration/react';
import {Provider} from 'react-redux';
import {persistStore} from 'redux-persist';
import CONFIG from 'utils/config';
import store from './src/store';

import Navigator from './src/routes';
import * as Sentry from '@sentry/react-native';

let persistor = persistStore(store);

const App: () => React$Node = () => {
  useEffect(() => {
    Sentry.init({
      dsn: CONFIG.SENTRY,
      tracesSampleRate: 1.0,
    });
  }, []);

  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Navigator />
        </PersistGate>
      </Provider>
    </>
  );
};

export default App;
