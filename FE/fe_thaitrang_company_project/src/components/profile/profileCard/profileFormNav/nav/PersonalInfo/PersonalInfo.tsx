import {UserOutlined} from '@ant-design/icons'
import {BaseButtonsForm} from '@app/components/common/BaseButtonsForm'
import {BaseCol} from '@app/components/common/BaseCol'
import {BaseRow} from '@app/components/common/BaseRow'
import {
    FirstNameItem
} from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/FirstNameItem/FirstNameItem'
import {useAppSelector} from '@app/hooks/reduxHooks'
import {Card} from 'antd'
import React, {useEffect, useMemo, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {FirstEmailItem} from './FirstEmailItem/FirstEmailItem'
import {LastNameItem} from './LastNameItem/LastNameItem'

interface PersonalInfoFormValues {
    name: string
    email: string
    username: string
}

const initialPersonalInfoValues: PersonalInfoFormValues = {
    name: '',
    email: '',
    username: ''
}

export const PersonalInfo: React.FC = () => {
    const account = useAppSelector((state) => state?.user.account)
    const profile = useAppSelector((state) => state.profile)
    const [isFieldsChanged, setFieldsChanged] = useState(false)

    const userFormValues = useMemo(() => {
        return account && profile
            ? {
                name: profile?.name,
                email: profile?.email,
                username: profile?.login,
            }
            : initialPersonalInfoValues;
    }, [account, profile]);

    const [form] = BaseButtonsForm.useForm()

    useEffect(() => {
        form.setFieldsValue(userFormValues);
    }, [userFormValues, form]);

    const {t} = useTranslation()

    return (
        <Card>
            <BaseButtonsForm
                form={form}
                name="info"
                initialValues={userFormValues}
                isFieldsChanged={isFieldsChanged}
                setFieldsChanged={setFieldsChanged}
                onFieldsChange={() => setFieldsChanged(true)}
            >
                <BaseRow gutter={{xs: 10, md: 15, xl: 30}}>
                    <BaseCol span={24}>
                        <BaseButtonsForm.Item>
                            <BaseButtonsForm.Title>
                                <UserOutlined/> {t('profile.nav.personalInfo.title')}
                            </BaseButtonsForm.Title>
                        </BaseButtonsForm.Item>
                    </BaseCol>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full'>
                        <FirstNameItem/>
                        <FirstEmailItem/>
                        <LastNameItem/>
                    </div>
                </BaseRow>
            </BaseButtonsForm>
        </Card>
    )
}