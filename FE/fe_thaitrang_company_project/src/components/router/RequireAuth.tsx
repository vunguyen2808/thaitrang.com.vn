import { useAppSelector } from '@app/hooks/reduxHooks'
import { WithChildrenProps } from '@app/types/generalTypes'
import React from 'react'
import { Navigate } from 'react-router-dom'

const RequireAuth: React.FC<WithChildrenProps> = ({ children }) => {
    // const dispatch = useAppDispatch()

    const token = useAppSelector((state) => state.auth.token)
    // const account = useAppSelector((state) => state.user?.account?.response)

    // useEffect(() => {
    //     if (token && account?.expiresAt) {
    //         const currentTime: number = Date.now();
    //         const expiresAtDate = new Date(account?.expiresAt);
    //         const expiresAtTimestamp = expiresAtDate.getTime()

    //         const timeDifference: number = expiresAtTimestamp - currentTime;
            
    //         const valuesRequest: RefreshTokenRequest = {
    //             email: account?.email,
    //             password: account?.id,
    //             remember: true
    //         }
    //         // Nếu khoảng cách thời gian gần đến 10 phút (600000 mili giây)
    //         if (timeDifference < 600000) {
    //             dispatch(doRefreshToken(valuesRequest));
    //         }
    //     }
    // }, [dispatch, token, account]);

    return token ? <>{children}</> : <Navigate to="/auth/login" replace />
}

export default RequireAuth
