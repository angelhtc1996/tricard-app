import { combineReducers } from '@reduxjs/toolkit'

import networkReducer from './modules/network'
import authenticationReducer from './modules/auth'
import customerReducer from './modules/customer'
import appDataReducer from './modules/app'
import branchesReducer from './modules/branches'
import benefitsReducer from './modules/benefits'
import profileReducer from './modules/profile'
import withdrawalReducer from './modules/withdrawal'
import renegotiationReducer from './modules/renegotiations'

const rootReducer = combineReducers({ 
  network: networkReducer,
  authentication: authenticationReducer,
  customer: customerReducer,  
  app: appDataReducer,
  branches: branchesReducer,
  benefits: benefitsReducer,
  profile: profileReducer,
  withdrawal: withdrawalReducer,
  renegotiation: renegotiationReducer
})


export default rootReducer
