import {LeftOutlined} from '@ant-design/icons'
import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseCard} from '@app/components/common/BaseCard/BaseCard'
import {ProfileInfo} from '@app/components/profile/profileCard/ProfileInfo/ProfileInfo'
import {useAppSelector} from '@app/hooks/reduxHooks'
import {useResponsive} from '@app/hooks/useResponsive'
import React, {useEffect} from 'react'
import {useTranslation} from 'react-i18next'
import {useLocation, useNavigate} from 'react-router-dom'
import styled from 'styled-components'
import {BaseCol} from '../common/BaseCol'
import {BaseRow} from '../common/BaseRow'
import {PageTitle} from '../common/PageTitle'
import {PersonalInfo} from './profileCard/profileFormNav/nav/PersonalInfo/PersonalInfo'
import {PasswordForm} from './profileCard/profileFormNav/nav/SecuritySettings/passwordForm/PasswordForm/PasswordForm'

const ProfileLayout: React.FC = () => {
    const account = useAppSelector((state) => state.user.account)


    const {t} = useTranslation()
    const {isTablet: isTabletOrHigher, mobileOnly} = useResponsive()
    const location = useLocation()
    const navigate = useNavigate()

    const {isTablet} = useResponsive()

    const isTitleShown = isTabletOrHigher || (mobileOnly && location.pathname === '/profile')
    const isMenuShown = isTabletOrHigher || (mobileOnly && location.pathname !== '/profile')

    useEffect(() => {
        isTablet && location.pathname === 'web/profile' && navigate('personal-info')
    }, [isTablet, location.pathname, navigate])

    return (
        <>
            <PageTitle>{t('profile.title')}</PageTitle>
            {!isTitleShown && (
                <Btn icon={<LeftOutlined/>} type="text" onClick={() => navigate('/profile')}>
                    {t('common.back')}
                </Btn>
            )}

            <BaseRow gutter={[30, 30]}>
                {isTitleShown && (
                    <BaseCol xs={24} md={24} xl={8}>
                        <ProfileCard>
                            <BaseRow gutter={[30, 30]}>
                                <BaseCol xs={24} md={12} xl={24}>
                                    <ProfileInfo profileData={account}/>
                                </BaseCol>
                                <PasswordForm/>
                            </BaseRow>
                        </ProfileCard>
                    </BaseCol>
                )}
                {isMenuShown && (
                    <BaseCol xs={24} md={24} xl={16}>
                        <PersonalInfo/>
                    </BaseCol>
                )}
            </BaseRow>
        </>
    )
}

const ProfileCard = styled(BaseCard)`
    height: unset;
`

const Btn = styled(BaseButton)`
    font-size: 1rem;
    margin-bottom: 1rem;
    font-weight: 600;
    padding: 0;
    height: unset;
    color: var(--secondary-color);
`

export default ProfileLayout
