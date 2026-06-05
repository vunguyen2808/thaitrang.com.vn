import {createAction, createSlice} from '@reduxjs/toolkit';
import {persistVersion, readVersion} from "@app/services/localStorage.service";

const initialState: any = readVersion()

export const setVersion = createAction('partner/setPartner', (newPartner) => {
    persistVersion(newPartner)
    return {
        payload: newPartner,
    };
});

export const versionSlice = createSlice({
    name: 'partner',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(setVersion, (state, action) => {
            Object.assign(state, action.payload)
        })
    },
})

export default versionSlice.reducer
