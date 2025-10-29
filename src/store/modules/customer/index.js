import {createSlice} from '@reduxjs/toolkit';
import {isCredit, isPrepaid} from 'utils/utils/productType';

import {
  setupPeriods,
  setupDocuments,
  setupDocumentDetail,
  setupPayments,
  setupBalance,
  setupPhones,
  setupAddress,
  setupCustomer,
  setupProducts,
  setupInvoicedMovements,
  setupNonInvoicedMovements,
  setupUserDocuments,
  setupDocumentFolio,
} from './customer.actions';

export const initialState = {
  periods: [],
  documents: [],
  userDocuments: [],
  folioDocument: null,
  documentDetail: null,
  payments: [],
  balance: null,
  phones: null,
  addresses: null,
  data: null,
  invoicedMovements: [],
  nonInvoicedMovements: [],
  purchases: [],
  comments: [],
  products: [],
  productSelected: {
    entityCode: null,
    productCode: null,
  },
};

const customerSlice = createSlice({
  name: 'customer',
  initialState,
  reducers: {
    resetCustomerState: () => initialState,
    setProduct: (state, action) => {
      state.productSelected = action.payload;
    },
    customerMigration: state => {
      if (!state.products) {
        state = {...state, products: []};
      }
      if (!state.productSelected) {
        state = {
          ...state,
          productSelected: {
            entityCode: null,
            productCode: null,
          },
        };
      }
      return state;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(setupPeriods.fulfilled, (state, action) => {
        state.periods = action.payload;
      })
      .addCase(setupDocuments.fulfilled, (state, action) => {
        state.documents = action.payload;
      })
      .addCase(setupDocumentDetail.fulfilled, (state, action) => {
        state.documentDetail = action.payload;
      })
      .addCase(setupPayments.fulfilled, (state, action) => {
        state.payments = action.payload;
      })
      .addCase(setupBalance.fulfilled, (state, action) => {
        state.balance = action.payload;
      })
      .addCase(setupPhones.fulfilled, (state, action) => {
        state.phones = action.payload;
      })
      .addCase(setupAddress.fulfilled, (state, action) => {
        state.addresses = action.payload;
      })
      .addCase(setupCustomer.fulfilled, (state, action) => {
        state.data = action.payload;
      })
      .addCase(setupProducts.fulfilled, (state, action) => {
        if (action.payload.length) {
          let products = action.payload.map(product => {
            let {entityCode, productTypeCode} = product;
            let productName = '';
            if (isCredit(productTypeCode)) {
              productName = 'Tricot Visa';
            } else if (isPrepaid(productTypeCode)) {
              productName = 'Tricot Prepago';
            }
            return {
              entityCode,
              productCode: productTypeCode,
              productName,
            };
          });
          // Ordenamos segun productCode, de manera de dejar credito en primer lugar
          products.sort((p1, p2) => {
            return p1.productCode - p2.productCode;
          });

          state.products = products;
        }
      })
      .addCase(setupInvoicedMovements.fulfilled, (state, action) => {
        state.invoicedMovements = action.payload;
      })
      .addCase(setupNonInvoicedMovements.fulfilled, (state, action) => {
        state.nonInvoicedMovements = action.payload;
      })
      .addCase(setupUserDocuments.fulfilled, (state, action) => {
        state.userDocuments = action.payload;
      })
      .addCase(setupDocumentFolio.fulfilled, (state, action) => {
        state.folioDocument = action.payload;
      });
  },
});

export const {resetCustomerState, setProduct, customerMigration} =
  customerSlice.actions;
export default customerSlice.reducer;
