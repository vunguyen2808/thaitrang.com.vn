import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {FormInstance, Select} from 'antd'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {PostCategoryRequest} from "@app/domain/PostCategoryModel";
import {createPostCategory, updatePostCategory} from "@app/api/admin.api";
import {StatusEnum} from "@app/domain/Enum";

const {Option} = Select

interface Props {
    onClose: () => void
    initData: PostCategoryRequest | undefined
    form: FormInstance<PostCategoryRequest>
}

export const CreateUpdatePostCategoryModal: React.FC<Props> = ({onClose, initData, form}) => {
    const [isLoading, setLoading] = useState(false)
    const {t} = useTranslation()
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(initData?.status ? initData?.status : StatusEnum.ACTIVE)

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: PostCategoryRequest) => {
        setLoading(true)

        if (initData?.id) {
            updatePostCategory(initData?.id, request)
                .then((res: any) => {
                    if (res) {
                        setLoading(false)
                        handleOnClose()
                    } else {
                        setLoading(false)
                    }
                })
                .catch(() => {
                    setLoading(false)
                })
        } else {
            createPostCategory(request)
                .then((res: any) => {
                    if (res) {
                        setLoading(false)
                        handleOnClose()
                    } else {
                        setLoading(false)
                    }
                })
                .catch(() => {
                    setLoading(false)
                })
        }
    }

    const handleSelectStatus = (value: any) => {
        setSelectStatus(value)
    }

    return (
        <BaseForm layout="vertical" onFinish={handleSubmit} initialValues={Object.assign({}, initData)}>
            <BaseModal
                open={initData !== null && initData !== undefined}
                afterClose={() => form.resetFields()}
                destroyOnClose
                title={t(initData?.id ? 'buttons.update' : 'buttons.create')}
                onCancel={handleOnClose}
                okText={t('buttons.save')}
                okButtonProps={{htmlType: 'submit', loading: isLoading}}
            >
                <Auth.FormItem
                    name="nameVI"
                    label={t('common.nameVI')}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    <Auth.FormInput maxLength={200}/>
                </Auth.FormItem>

                <Auth.FormItem
                    name="nameEN"
                    label={t('common.nameEN')}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    <Auth.FormInput maxLength={200}/>
                </Auth.FormItem>

                <Auth.FormItem
                    className='w-full'
                    name="status"
                    label={t('common.status')}
                >
                    <Select
                        value={selectStatus}
                        defaultValue={StatusEnum.ACTIVE}
                        onChange={handleSelectStatus}
                        className="w-40 border rounded-md p-1">
                        <Option
                            value={"ACTIVE"}>
                            {t(`status.ACTIVE`)}
                        </Option>
                        <Option
                            value={"INACTIVE"}>
                            {t(`status.INACTIVE`)}
                        </Option>
                        <Option
                            value={"DISABLE"}>
                            {t(`status.DISABLE`)}
                        </Option>
                    </Select>
                </Auth.FormItem>
            </BaseModal>
        </BaseForm>
    )
}
