import { PageTitle } from '@app/components/common/PageTitle'
import { SecuritySettings } from '@app/components/profile/profileCard/profileFormNav/nav/SecuritySettings/SecuritySettings'
import React from 'react'
import { useTranslation } from 'react-i18next'

const SecuritySettingsPage: React.FC = () => {
    const { t } = useTranslation()

    return (
        <>
            <PageTitle>{t('profile.nav.securitySettings.title')}</PageTitle>
            <SecuritySettings />
        </>
    )
}

export default SecuritySettingsPage
