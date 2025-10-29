jest.useFakeTimers();
import React from 'react';
import store from 'store';
import {Provider} from 'react-redux';
import {render} from '@testing-library/react-native';
import {NavigationContext} from '@react-navigation/native';

afterEach(() => {
  // Importante esta línea: elimina todos los mocks de cada test de manera de realizar cada test de manera limpia
  // Si no se agrega puede mantener datos mock de test previos y terminar probando algo errado.
  jest.clearAllMocks();
});

const navContextValue = {
  isFocused: () => true,
  addListener: jest.fn(() => jest.fn()),
};

const customRender = child => {
  const component = (
    <Provider store={store}>
      <NavigationContext.Provider value={navContextValue}>
        {child}
      </NavigationContext.Provider>
    </Provider>
  );
  return render(component);
};

export * from '@testing-library/react-native';

export {customRender as render, store};
