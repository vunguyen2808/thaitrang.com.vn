import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {Select} from 'antd'
import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {
    createProductCollection,
    getProductCollection,
    replaceProductCollectionFile,
    updateProductCollection
} from "@app/api/admin.api";
import {ProductCollectionRequest, ProductCollectionResponse} from "@app/domain/ProductCollectionModel";
import {StatusEnum} from "@app/domain/Enum";
import {RetweetOutlined, UploadOutlined} from "@ant-design/icons";
import {fileURL} from "@app/api/http.api";
import {RestResponse} from "@app/interfaces/table";

const {Option} = Select

interface Props {
    onClose: () => void
    id?: string
}

export const CreateUpdateProductCollectionModal: React.FC<Props> = ({onClose, id}) => {
    const filePath = fileURL
    const [form] = BaseForm.useForm();
    const {t} = useTranslation()
    const [initData, setInitData] = useState<any | null>()
    const [isLoading, setLoading] = useState(false)
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(initData?.status ? initData?.status : StatusEnum.ACTIVE)
    const [file, setFile] = useState<any>(null)

    useEffect(() => {
        if (id) {
            getProductCollection(id).then((res: RestResponse<ProductCollectionResponse>) => {
                if (res?.response) {
                    setInitData(res?.response)
                    form.setFieldsValue(res.response)
                }
            })
        } else {
            setInitData(new ProductCollectionRequest())
        }
    }, [form, id])

    const onChangeImage = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files && event.target.files[0]

        if (file) {
            const fileName = file.name
            const fileExtension = fileName.split('.').pop()
            const contentType = `image/${fileExtension}`

            const reader = new FileReader()
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string
                const base64 = dataUrl.split(',')[1]

                const fileObj: any = {
                    fileName: fileName,
                    contentType: contentType,
                    contentBase64: base64,
                }

                setFile(fileObj)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: ProductCollectionRequest) => {
        setLoading(true)

        request.file = file

        if (initData?.id) {
            updateProductCollection(initData?.id, request)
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
            createProductCollection(request)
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

    const onReplaceImage = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files && event.target.files[0]

        if (file) {
            const fileName = file.name
            const fileExtension = fileName.split('.').pop()
            const contentType = `image/${fileExtension}`

            const reader = new FileReader()
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string
                const base64 = dataUrl.split(',')[1]

                const fileObj: any = {
                    fileName: fileName,
                    contentType: contentType,
                    contentBase64: base64,
                }

                if (id && fileObj) {
                    replaceProductCollectionFile(id, fileObj).then((res:any) => {
                        if (res) {
                            setFile(fileObj)
                        }
                    })
                }
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSelectStatus = (value: any) => {
        setSelectStatus(value)
    }

    const getSrc = () => {
        if (file?.contentType && file?.contentBase64) {
            return `data:${file.contentType};base64,${file.contentBase64}`
        }
        if (initData?.file) {
            return `${filePath}${initData?.file?.viewUrl}`
        }
        return ''
    }

    const getFileName = () => {
        if (file) {
            return file?.fileName
        }
        if (initData?.file) {
            return initData?.file?.fileName
        }
        return ''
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
                    name="file"
                    label={t('common.fileImage')}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    {(initData?.file || file) !== null ?
                        <div className="mb-4 relative group" style={{width: 150, height: 200}}>
                            <img
                                src={getSrc()}
                                className="object-cover object-center rounded-md" alt=''
                                width={150} height={200}
                            />
                            <div
                                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-md"
                            />
                            <input type="file" accept="image/*" id="file-input"
                                   onChange={(event) => {
                                       onReplaceImage(initData?.id, event)
                                   }}/>
                            <label htmlFor="file-input">
                                <RetweetOutlined
                                    className="hover:scale-125 hover:bg-gray-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                                />
                            </label>
                            <div
                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2  text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                            >
                                {getFileName()}
                            </div>
                        </div> : <div
                            className="mb-4 relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                            style={{width: 150, height: 200}}
                        >
                            <input type="file" accept="image/*" id="file-input"
                                   onChange={(event) => {
                                       onChangeImage(event)
                                   }}/>
                            <label htmlFor="file-input">
                                <UploadOutlined
                                    className="cursor-pointer hover:scale-125 hover:bg-green-700 rounded-full hover:text-white p-3 text-xl text-green-700 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                />
                            </label>
                            <div
                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md"
                            >
                                {t('common.addImage')}
                            </div>
                        </div>
                    }
                </Auth.FormItem>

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
