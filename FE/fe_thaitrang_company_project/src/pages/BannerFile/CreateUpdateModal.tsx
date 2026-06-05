import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import {BaseInput} from '@app/components/common/inputs/BaseInput/BaseInput';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {FormInstance, Select} from 'antd'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {createBannerFile, replaceBannerFile, updateBannerFile} from "@app/api/admin.api";
import {StatusEnum} from "@app/domain/Enum";
import {RetweetOutlined, UploadOutlined} from "@ant-design/icons";
import {BannerFileRequest} from "@app/domain/BannerFileModel";
import {fileURL} from "@app/api/http.api";

const {Option} = Select

interface Props {
    onClose: () => void
    initData: any | undefined
    form: FormInstance<BannerFileRequest>
}

export const CreateUpdateBannerFileModal: React.FC<Props> = ({onClose, initData, form}) => {
    const [isLoading, setLoading] = useState(false)
    const {t} = useTranslation()
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(initData?.status ? initData?.status : StatusEnum.ACTIVE)
    const [file, setFile] = useState<any | null>(null)
    const filePath = fileURL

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
                    replaceBannerFile(id, fileObj)
                }

                setFile(fileObj)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: BannerFileRequest) => {
        setLoading(true)

        const newRequest = {
            ...request,
            file: file,
        }

        if (initData?.id) {
            updateBannerFile(initData?.id, request)
                .then((res: any) => {
                    if (res) {
                        setLoading(false)
                        handleClose()
                    } else {
                        setLoading(false)
                    }
                })
                .catch(() => {
                    setLoading(false)
                })
        } else {
            createBannerFile(newRequest)
                .then((res: any) => {
                    if (res) {
                        setLoading(false)
                        handleClose()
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
        <BaseForm layout="vertical" onFinish={handleSubmit} initialValues={Object.assign({}, initData)}>
            <BaseModal
                open={initData !== null && initData !== undefined}
                afterClose={() => form.resetFields()}
                destroyOnClose
                title={t(initData?.id ? 'buttons.update' : 'buttons.create')}
                onCancel={handleClose}
                okText={t('buttons.save')}
                okButtonProps={{htmlType: 'submit', loading: isLoading}}
                size='xl'
            >
                {(initData?.file || file) !== null ?
                    <div className="mb-4 relative group" style={{width: 400, height: 200}}>
                        <img
                            src={getSrc()}
                            className="object-cover object-center rounded-md" alt=''
                            width={400} height={200}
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
                        style={{width: 400, height: 200}}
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

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="titleVI"
                        label={t('common.titleVI')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput maxLength={50}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="titleEN"
                        label={t('common.titleEN')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput maxLength={50}/>
                    </Auth.FormItem>
                </div>

                <Auth.FormItem
                    name="descriptionVI"
                    label={t('common.descriptionVI')}
                >
                    <BaseInput.TextArea className='mt-3 mb-3' rows={2} maxLength={200}/>
                </Auth.FormItem>

                <Auth.FormItem
                    name="descriptionEN"
                    label={t('common.descriptionEN')}
                >
                    <BaseInput.TextArea className='mt-3 mb-3' rows={2} maxLength={200}/>
                </Auth.FormItem>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="link"
                        label={t('common.link')}
                    >
                        <Auth.FormInput maxLength={50}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        className='w-full'
                        name="status"
                        label={t('common.status')}
                        required={true}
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
                </div>
            </BaseModal>
        </BaseForm>
    )
}
