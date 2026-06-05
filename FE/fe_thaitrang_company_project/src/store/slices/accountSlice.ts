import { LoginResponse } from '@app/domain/AuthModel'
import { persistAccount, persistProfile, readAccount } from '@app/services/localStorage.service'
import { PrepareAction, createAction, createSlice } from '@reduxjs/toolkit'

export interface UserState {
    account: LoginResponse | null
}

const initialState: UserState = {
    account: readAccount(),
}

export const setAccount = createAction<PrepareAction<LoginResponse>>('account/setAccount', (newAccount) => {
    persistAccount(newAccount)
    return {
        payload: newAccount,
    }
})

export const setProfile = createAction('profile/setProfile', (newProfile) => {
    persistProfile(newProfile)
    return {
        payload: newProfile,
    };
});

export const accountSlice = createSlice({
    name: 'account',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(setAccount, (state, action) => {
            state.account = action.payload
        })
    },
})

export const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(setProfile, (state, action) => {
            state.account = action.payload
        })
    },
})

export default accountSlice.reducer
