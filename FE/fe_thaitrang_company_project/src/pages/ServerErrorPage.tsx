import serverError from '@app/assets/images/server-error.svg'
import { Error } from '@app/components/Error/Error'
import { PageTitle } from '@app/components/common/PageTitle'
import React from 'react'
import { useTranslation } from 'react-i18next'

const ServerErrorPage: React.FC = () => {
    const { t } = useTranslation()

    return (
        <>
            <PageTitle>{t('common.serverError')}</PageTitle>
            <Error img={serverError} msg={t('serverError.main')} />
        </>
    )
}

export default ServerErrorPage
