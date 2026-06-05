import { PageTitle } from '@app/components/common/PageTitle'
import { PersonalInfo } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/PersonalInfo'
import { PasswordForm } from '@app/components/profile/profileCard/profileFormNav/nav/SecuritySettings/passwordForm/PasswordForm/PasswordForm'
import { Space } from 'antd'
import React from 'react'
import { useTranslation } from 'react-i18next'

const PersonalInfoPage: React.FC = () => {
    const { t } = useTranslation()

    return (
        <>
            <PageTitle>{t('profile.nav.personalInfo.title')}</PageTitle>
            <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
                <PersonalInfo />
                <PasswordForm />
            </Space>
        </>
    )
}

export default PersonalInfoPage
