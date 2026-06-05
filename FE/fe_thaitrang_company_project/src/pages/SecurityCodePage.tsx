import { SecurityCodeForm } from '@app/components/auth/SecurityCodeForm/SecurityCodeForm'
import { PageTitle } from '@app/components/common/PageTitle'
import React from 'react'
import { useTranslation } from 'react-i18next'

const SecurityCodePage: React.FC = () => {
    const { t } = useTranslation()

    return (
        <>
            <PageTitle>{t('common.securityCode')}</PageTitle>
            <SecurityCodeForm />
        </>
    )
}

export default SecurityCodePage
