import {UserOutlined} from '@ant-design/icons'
import {BaseAvatar} from '@app/components/common/BaseAvatar'
import {BaseCol} from '@app/components/common/BaseCol'
import {BasePopover} from '@app/components/common/BasePopover'
import {BaseRow} from '@app/components/common/BaseRow'
import {useAppDispatch, useAppSelector} from '@app/hooks/reduxHooks'
import {useResponsive} from '@app/hooks/useResponsive'
import React, {useEffect} from 'react'
import {ProfileOverlay} from '../ProfileOverlay/ProfileOverlay'
import * as S from './ProfileDropdown.styles'
import {useMounted} from "@app/hooks/useMounted";
import {useTranslation} from "react-i18next";

export const ProfileDropdown: React.FC = () => {
    const {t} = useTranslation()
    const {isTablet} = useResponsive()
    const {isMounted} = useMounted()
    const dispatch = useAppDispatch()

    const account = useAppSelector((state) => state?.user?.account)
    const avatar = useAppSelector((state) => state?.profile)

    useEffect(() => {
        if (account?.status === 200) {

        }
    }, [isMounted, account?.status, dispatch, avatar]);

    return account?.response && avatar ? (
        <BasePopover content={<ProfileOverlay/>} trigger="click">
            <S.ProfileDropdownHeader as={BaseRow} gutter={[10, 10]} align="middle">
                {avatar?.imageUrl || avatar?.imageBase64 ?
                    <BaseCol className='relative'>
                        <img className='rounded-full' src={avatar?.imageBase64} alt='imageHeader' width={40}
                             height={40}/>
                        <span style={{
                            width: 10,
                            height: 10,
                            background: '#47c94b',
                            position: 'absolute',
                            bottom: 1,
                            right: 6,
                            borderRadius: '100%'
                        }}/>
                    </BaseCol>
                    :
                    <BaseCol className='relative'>
                        <BaseAvatar icon={<UserOutlined/>} alt="User" shape="circle" size={40}/>
                        <span style={{
                            width: 10,
                            height: 10,
                            background: '#47c94b',
                            position: 'absolute',
                            bottom: 1,
                            right: 6,
                            borderRadius: '100%'
                        }}/>
                    </BaseCol>}

                {isTablet && (
                    <BaseCol>
                        <div style={{display: 'flex', alignItems: 'start', flexDirection: 'column'}}>
                            <span
                                className='text-black font-medium truncate'
                                style={{
                                    maxWidth: '200px',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis'
                                }}
                            >
                                {account?.response?.login}
                            </span>

                            <span className='text-main font-bold'
                                  style={{fontSize: 10}}>{account?.response?.role}
                            </span>
                        </div>
                    </BaseCol>
                )}
            </S.ProfileDropdownHeader>
        </BasePopover>
    ) : null
}
