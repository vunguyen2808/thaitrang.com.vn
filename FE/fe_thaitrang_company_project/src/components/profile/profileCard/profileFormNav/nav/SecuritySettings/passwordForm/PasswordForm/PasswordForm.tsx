import {LockOutlined} from '@ant-design/icons'
import {BaseButtonsForm} from '@app/components/common/BaseButtonsForm'
import {BaseCol} from '@app/components/common/BaseCol'
import {BaseRow} from '@app/components/common/BaseRow'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {ConfirmItemPassword} from '../ConfirmPasswordItem/ConfirmPasswordItem'
import {CurrentPasswordItem} from '../CurrentPasswordItem/CurrentPasswordItem'
import {NewPasswordItem} from '../NewPasswordItem/NewPasswordItem'
import * as S from './PasswordForm.styles'

export const PasswordForm: React.FC = () => {
    const [isFieldsChanged, setFieldsChanged] = useState(false)
    const {t} = useTranslation()


    return (
        <div className='pt-10'>
            <BaseButtonsForm
                name="newPassword"
                requiredMark="optional"
                isFieldsChanged={isFieldsChanged}
                onFieldsChange={() => setFieldsChanged(true)}
                footer={
                    <S.Btn type="primary" htmlType="submit">
                        {t('common.confirm')}
                    </S.Btn>
                }
            >
                <BaseRow gutter={{xs: 10, md: 15, xl: 30}}>
                    <BaseCol span={24}>
                        <BaseButtonsForm.Item>
                            <BaseButtonsForm.Title>
                                <LockOutlined/> {t('profile.nav.securitySettings.changePassword')}
                            </BaseButtonsForm.Title>
                        </BaseButtonsForm.Item>
                    </BaseCol>

                    <BaseCol xs={24} md={12} xl={24}>
                        <CurrentPasswordItem/>
                    </BaseCol>

                    <BaseCol xs={24} md={12} xl={24}>
                        <NewPasswordItem/>
                    </BaseCol>

                    <BaseCol xs={24} md={12} xl={24}>
                        <ConfirmItemPassword/>
                    </BaseCol>
                </BaseRow>
            </BaseButtonsForm>
        </div>
    )
}
