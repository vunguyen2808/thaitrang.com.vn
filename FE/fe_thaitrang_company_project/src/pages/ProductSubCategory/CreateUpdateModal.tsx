import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {Select} from 'antd'
import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {createProductSubCategory, getAllProductCategory, getProductSubCategory, updateProductSubCategory} from "@app/api/admin.api";
import {ProductSubCategoryRequest, ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {StatusEnum} from "@app/domain/Enum";
import {ProductCategoryResponse} from "@app/domain/ProductCategoryModel";
import {RestResponse} from "@app/interfaces/table";

const {Option} = Select

interface Props {
    onClose: () => void
    id?: string
}

export const CreateUpdateProductSubCategoryModal: React.FC<Props> = ({onClose, id}) => {
    const [form] = BaseForm.useForm();
    const {t} = useTranslation()
    const [isLoading, setLoading] = useState(false)
    const [initData, setInitData] = useState<any | null>()
    const [category, setCategory] = useState<ProductCategoryResponse[]>()
    const [selectCategoryId, setSelectCategoryId] = useState<any>(initData?.category?.id)
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(initData?.status ? initData?.status : StatusEnum.ACTIVE)

    useEffect(() => {
        getAllProductCategory().then((res: RestResponse<ProductCategoryResponse[]>) => {
            if (res?.response) {
                setCategory(res?.response)
            }
        })
        if (id) {
            getProductSubCategory(id).then((res: RestResponse<ProductSubCategoryResponse>) => {
                if (res?.response) {
                    setInitData(res?.response)
                    setSelectCategoryId(res?.response?.category?.id)
                    form.setFieldsValue(res?.response)
                }
            })
        } else {
            setInitData(new ProductSubCategoryRequest())
        }
    }, [form, id])

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: ProductSubCategoryRequest) => {
        setLoading(true)

        request.categoryId = selectCategoryId
        request.status = selectStatus

        if (initData?.id) {
            updateProductSubCategory(initData?.id, request)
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
            createProductSubCategory(request)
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

    const handleSelectCategoryId = (value: any) => {
        setSelectCategoryId(value)
    }

    return (
        <BaseForm form={form} layout="vertical" onFinish={handleSubmit}>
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
                    name="categoryId"
                    label={t('common.productCategory')}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    <Select
                        value={selectCategoryId}
                        defaultValue={selectCategoryId}
                        onChange={handleSelectCategoryId}
                        className="w-40 border rounded-md p-1"
                    >
                        {category?.map((item: any) => (
                            <Option key={item.id} value={item.id}>
                                {item.nameVI} - {item.nameEN}
                            </Option>
                        ))}
                    </Select>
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
