import { PageTitle } from '@app/components/common/PageTitle'
import React from 'react'
import { useTranslation } from 'react-i18next'

const DashboardPage: React.FC = () => {
    const { t } = useTranslation()

    return (
        <>
            <PageTitle>{t('common.dashboard')}</PageTitle>
        </>
    )
}

export default DashboardPage
