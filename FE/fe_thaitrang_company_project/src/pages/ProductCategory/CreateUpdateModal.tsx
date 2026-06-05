import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {FormInstance} from 'antd'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {createProductCategory, updateProductCategory} from "@app/api/admin.api";
import {ProductCategoryRequest} from "@app/domain/ProductCategoryModel";

interface Props {
    onClose: () => void
    initData: ProductCategoryRequest | undefined
    form: FormInstance<ProductCategoryRequest>
}

export const CreateUpdateProductCategoryModal: React.FC<Props> = ({onClose, initData, form}) => {
    const [isLoading, setLoading] = useState(false)
    const {t} = useTranslation()

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: ProductCategoryRequest) => {
        setLoading(true)

        if (initData?.id) {
            updateProductCategory(initData?.id, request)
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
            createProductCategory(request)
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
            </BaseModal>
        </BaseForm>
    )
}
