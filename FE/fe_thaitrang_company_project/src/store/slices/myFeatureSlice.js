// myFeatureSlice.js

import { createSlice } from '@reduxjs/toolkit'

const mySlice = createSlice({
    name: 'myFeature',
    initialState: {},
    reducers: {
        setDeferredPrompt: (state, action) => {
            state.deferredPrompt = action.payload
        },
    },
})

export const { setDeferredPrompt } = mySlice.actions

export default mySlice.reducer
