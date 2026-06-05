import { deleteProfile, persistProfile } from '@app/services/localStorage.service';
import { createAction, createSlice } from '@reduxjs/toolkit';

const initialState: any = {
    name: '',
    email: '',
    imageBase64: '',
    imageUrl: ''
}

export const setProfile = createAction('profile/setProfile', (newProfile) => {
    persistProfile(newProfile)
    return {
        payload: newProfile,
    };
});


export const removeProfile = createAction('profile/deleteProfile', () => {
    deleteProfile()
    return {
        payload: null,
    };
});

export const profileSlice = createSlice({
    name: 'profile',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(setProfile, (state, action) => {
            Object.assign(state, action.payload)
        })
    },
})

export default profileSlice.reducer
