import userReducer from '@app/store/slices/accountSlice'
import authReducer from '@app/store/slices/authSlice'
import nightModeReducer from '@app/store/slices/nightModeSlice'
import profileReducer from '@app/store/slices/profileSlice'
import pwaReducer from '@app/store/slices/pwaSlice'
import themeReducer from '@app/store/slices/themeSlice'

export default {
    user: userReducer,
    auth: authReducer,
    nightMode: nightModeReducer,
    theme: themeReducer,
    pwa: pwaReducer,
    profile: profileReducer,
}
