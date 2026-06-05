import { BaseButtonsForm } from '@app/components/common/BaseButtonsForm'
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const LastNameItem: React.FC = () => {
    const { t } = useTranslation()

    return (
        <BaseButtonsForm.Item name="username" label={t('common.username')}>
            <BaseInput disabled />
        </BaseButtonsForm.Item>
    )
}
