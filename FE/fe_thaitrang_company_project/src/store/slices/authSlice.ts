import {login} from '@app/api/auth.api'
import {LoginRequest} from '@app/domain/AuthModel'
import {deleteAccount, deleteToken, persistToken, readToken} from '@app/services/localStorage.service'
import {setAccount} from '@app/store/slices/accountSlice'
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

export interface AuthSlice {
    token: string | null
}

const initialState: AuthSlice = {
    token: readToken(),
}

export const doLogin = createAsyncThunk('auth/doLogin', async (loginPayload: LoginRequest, {dispatch}) =>
    login(loginPayload).then((res) => {
        if (res?.status === 200 || res?.response?.token) {
            dispatch(setAccount(res))
            persistToken(res?.response.token)
        }
        return res
    }),
)

export const doLogout = createAsyncThunk('auth/doLogout', (payload, {dispatch}) => {
    deleteToken()
    deleteAccount()
    dispatch(setAccount(null))
})

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(doLogin.fulfilled, (state, action) => {
            state.token = action.payload?.response?.token
        })
        builder.addCase(doLogout.fulfilled, (state) => {
            state.token = null
        })
    },
})

export default authSlice.reducer
