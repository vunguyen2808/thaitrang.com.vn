import {useAppDispatch} from '@app/hooks/reduxHooks'
import {deleteProfile} from '@app/services/localStorage.service'
import {removeProfile} from '@app/store/slices/profileSlice'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {useNavigate} from 'react-router-dom'
import * as S from './ProfileOverlay.styles'

export const ProfileOverlay: React.FC = ({...props}) => {
    const {t} = useTranslation()
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const handlerLogout = () => {
        dispatch(removeProfile());
        deleteProfile();
        navigate('/logout')
    }

    return (
        <div
            style={{
                paddingLeft: '10px',
                paddingRight: '10px',
                minWidth: 120,
                display: 'flex',
                alignContent: 'center',
                flexDirection: 'column',
            }}
            {...props}
        >
            <S.Text>
                <p onClick={handlerLogout} className='text-main cursor-pointer'>
                    {t('header.logout')}
                </p>
            </S.Text>
        </div>
    )
}
