import { createAsyncThunk } from '@reduxjs/toolkit'

import { GET_BENEFITS } from './benefits.types'

import { getBenefits } from 'services/WP/getBenefits'

export const setupBenefits = createAsyncThunk(
    GET_BENEFITS,
    async () => {
      return getBenefits()            
    }
  )