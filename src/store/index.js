import {configureStore, getDefaultMiddleware} from '@reduxjs/toolkit';
import {useDispatch, useSelector} from 'react-redux';
import CONFIG from 'utils/config';

import AsyncStorage from '@react-native-community/async-storage';

import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import {encryptTransform} from 'redux-persist-transform-encrypt';

import rootReducer from './reducer';
const encryptor = encryptTransform({
  secretKey: CONFIG.SECRETKEY,
  onError: function (error) {
    console.log('ERROR ENCRYPTOR', error);
  },
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  transforms: [encryptor],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware({
    serializableCheck: {
      ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    },
    immutableCheck: false,
  }),
});

export const useReduxDispatch = () => useDispatch();
export const useReduxSelector = useSelector;
export default store;
