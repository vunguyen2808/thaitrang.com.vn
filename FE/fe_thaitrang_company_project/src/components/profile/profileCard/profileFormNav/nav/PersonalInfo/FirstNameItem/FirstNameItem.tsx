import { BaseButtonsForm } from '@app/components/common/BaseButtonsForm'
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const FirstNameItem: React.FC = () => {
    const { t } = useTranslation()

    return (
        <BaseButtonsForm.Item
            name="name"
            label={t('common.name')}
            rules={[{ required: true, message: t('common.requiredField') }]}
        >
            <BaseInput />
        </BaseButtonsForm.Item>
    )
}
