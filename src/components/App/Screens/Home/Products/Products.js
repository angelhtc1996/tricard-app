import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import normalize from 'react-native-normalize';
import {RED} from 'utils/colors';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {
  setupCustomer,
  setupProducts,
  setupNonInvoicedMovements,
} from 'store/modules/customer/customer.actions';

import CreditCard from 'components/App/Screens/Home/CardInformation/CreditCard';
import PrepaidCard from 'components/App/Screens/Home/CardInformation/PrepaidCard';
import InfoAlert from 'components/Shared/Alerts/InfoAlert/InfoAlert';
import Reload from 'components/Shared/Reload/Reload';
import {useReduxDispatch, useReduxSelector} from 'store';
import Loader from 'components/Shared/Loader/Loader';
import {setProduct} from 'store/modules/customer';
import {isCredit, isPrepaid} from 'utils/utils/productType';

const Products = props => {
  const {t} = useTranslation();
  const dispatch = useReduxDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [alertData, setAlertData] = useState(null);

  const products = useReduxSelector(state => state.customer.products);
  const productSelected = useReduxSelector(
    state => state.customer.productSelected,
  );
  const [productAux, setProductAux] = useState({
    productCode: null,
    entityCode: null,
  });

  const showAlertMessage = (title, summary) => {
    setAlertData({title, summary, show: true});
  };

  const handleError = error => {
    let parseError = error.split(':');
    if (parseError && parseError[0] && parseError[1]) {
      showAlertMessage(t(parseError[0]), t(parseError[1]));
    } else {
      showAlertMessage('Error', error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      await dispatch(setupProducts()).unwrap();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      handleError(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    async function setCustomer() {
      if (products.length > 0) {
        let p;
        if (productSelected.productCode === null) {
          p = products[0];
        } else {
          p = productSelected;
        }
        setProductAux(p);
        const params = {
          entityCode: p.entityCode,
          productCode: p.productCode,
        };
        setIsLoading(true);
        dispatch(setProduct(params));
        try {
          await dispatch(setupCustomer()).unwrap();
          await dispatch(setupNonInvoicedMovements()).unwrap();
        } catch (error) {
          setIsLoading(false);
          handleError(error.message);
        }
        setIsLoading(false);
      }
    }
    setCustomer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  const tabBar = () => null;

  return (
    <>
      {isLoading && <Loader show={isLoading} />}

      <InfoAlert
        data={alertData}
        confirmText={t('cardInformation.btn0')}
        onConfirm={() => {
          setAlertData({title: '', summary: '', show: false});
        }}
      />

      {!isLoading && products.length === 0 && (
        <Reload
          text={
            'No pudimos cargar tu información. Por favor inténtalo nuevamente.'
          }
          onPress={() => loadProducts()}
        />
      )}

      {!isLoading && products.length > 0 && productAux.productCode !== null && (
        <Tab.Navigator
          initialRouteName={`Card-${productAux.productCode}`}
          swipeEnabled={false}
          backBehavior={'none'}
          {...(products.length === 1 ? {tabBar: tabBar} : undefined)}
          tabBarOptions={{
            labelStyle: {
              fontFamily: 'Gotham-Medium',
              fontSize: normalize(15),
              textAlign: 'center',
              textTransform: 'none',
            },
            indicatorStyle: {
              backgroundColor: RED,
            },
          }}>
          {products.map((card, index) => {
            return (
              <Tab.Screen
                key={index}
                name={`Card-${card.productCode}`}
                children={() => {
                  let CardComponent;

                  if (isPrepaid(card.productCode)) {
                    CardComponent = PrepaidCard;
                  } else if (isCredit(card.productCode)) {
                    CardComponent = CreditCard;
                  }
                  return (
                    <CardComponent
                      entityCode={card.entityCode}
                      productCode={card.productCode}
                      onLoader={props.onLoader}
                      loaderCancel={props.loaderCancel}
                      openPage={(page, params) => props.openPage(page, params)}
                    />
                  );
                }}
                options={{
                  tabBarLabel: card.productName,
                }}
              />
            );
          })}
        </Tab.Navigator>
      )}
    </>
  );
};

Products.propTypes = {
  onLoader: PropTypes.func.isRequired,
  loaderCancel: PropTypes.func.isRequired,
  openPage: PropTypes.func.isRequired,
};

export default Products;
