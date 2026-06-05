import { BaseCard } from '@app/components/common/BaseCard/BaseCard'
import { BaseCol } from '@app/components/common/BaseCol'
import { BaseRow } from '@app/components/common/BaseRow'
import React from 'react'
import { PasswordForm } from './passwordForm/PasswordForm/PasswordForm'

export const SecuritySettings: React.FC = () => (
    <BaseCard>
        <BaseRow gutter={[30, 0]}>
            <BaseCol xs={24} xl={10}>
                <PasswordForm />
            </BaseCol>
        </BaseRow>
    </BaseCard>
)
