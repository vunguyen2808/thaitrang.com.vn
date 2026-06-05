import { BaseButtonsForm } from '@app/components/common/BaseButtonsForm'
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const FirstEmailItem: React.FC = () => {
    const { t } = useTranslation()

    return (
        <BaseButtonsForm.Item
            name="email"
            label={t('common.email')}
            rules={[{ required: true, message: t('common.requiredField') }]}
        >
            <BaseInput disabled/>
        </BaseButtonsForm.Item>
    )
}
