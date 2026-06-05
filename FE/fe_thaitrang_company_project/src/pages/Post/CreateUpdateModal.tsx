import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {Select} from 'antd'
import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {StatusEnum} from "@app/domain/Enum";
import {PostRequest, PostResponse} from "@app/domain/PostModel";
import {BaseSwitch, SwitchContainer} from "@app/components/common/BaseSwitch/BaseSwitch";
import {createPost, getAllPostCategory, getPost, updatePost} from "@app/api/admin.api";
import {RetweetOutlined, UploadOutlined} from "@ant-design/icons";
import {fileURL} from "@app/api/http.api";
import CKEditorComponent from "@app/pages/Product/CKEditor";
import {BaseInput} from "@app/components/common/inputs/BaseInput/BaseInput";
import {PostCategoryResponse} from "@app/domain/PostCategoryModel";
import {RestResponse} from "@app/interfaces/table";

const {Option} = Select

interface Props {
    onClose: () => void
    id?: string
}

export const CreateUpdatePostModal: React.FC<Props> = ({onClose, id}) => {
    const filePath = fileURL
    const [form] = BaseForm.useForm();
    const {t} = useTranslation()
    const [isLoading, setLoading] = useState(false)
    const [initData, setInitData] = useState<any | null>(null)
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(StatusEnum.ACTIVE)
    const [file, setFile] = useState<any | null>(null)
    const [category, setCategory] = useState<PostCategoryResponse[]>()
    const [selectCategoryId, setSelectCategoryId] = useState<string>(initData?.category?.id)
    const [selectPopular, setSelectPopular] = useState<boolean>(initData?.popular)

    useEffect(() => {
        getAllPostCategory().then((res: any) => {
            if (res.response) {
                setCategory(res?.response)
            }
        })
        if (id) {
            getPost(id).then((res: RestResponse<PostResponse>) => {
                if (res?.response) {
                    setInitData(res?.response)
                    setSelectStatus(res?.response?.status)
                    setSelectCategoryId(res?.response?.category?.id)
                    setSelectPopular(res?.response?.popular)
                    form.setFieldsValue(res.response)
                }
            })
        } else {
            setInitData(new PostRequest())
        }
    }, [form, id])

    const onChangeFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0]

        if (!selectedFile) return

        const isImage = selectedFile.type.startsWith("image/")
        const isVideo = selectedFile.type.startsWith("video/")

        if (!isImage && !isVideo) {
            alert("Chỉ hỗ trợ hình ảnh và video")
            return
        }

        const reader = new FileReader()

        reader.onload = (e) => {
            const dataUrl = e.target?.result as string
            const base64 = dataUrl.split(",")[1]

            setFile({
                fileName: selectedFile.name,
                contentType: selectedFile.type,
                contentBase64: base64,
            })
        }

        reader.readAsDataURL(selectedFile)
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

    const handleSubmit = (request: PostRequest) => {
        setLoading(true)

        request.postCategoryId = selectCategoryId
        request.popular = selectPopular

        const newRequest = {
            ...request,
            file: file,
        }

        if (initData?.id) {
            updatePost(initData?.id, request)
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
            createPost(newRequest)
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

    const handleSelectPopular = (value: any) => {
        setSelectPopular(value)
    }

    const getFileInfo = () => {
        if (file?.contentType && file?.contentBase64) {
            return {
                src: `data:${file.contentType};base64,${file.contentBase64}`,
                contentType: file.contentType,
            }
        }

        if (initData?.file?.viewUrl) {
            return {
                src: `${filePath}${initData.file.viewUrl}`,
                contentType: initData.file.contentType,
            }
        }

        return {
            src: '',
            contentType: '',
        }
    }
    const { src, contentType } = getFileInfo()
    const isVideo = contentType?.startsWith('video/')

    const getFileName = () => {
        if (file) {
            return file?.fileName
        }
        if (initData?.file) {
            return initData?.file?.fileName
        }
        return ''
    }

    const handleEditorChange = (fieldName: any, data: string) => {
        form.setFieldValue(fieldName, data)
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
                size='xxl'
            >
                <Auth.FormItem
                    name="file"
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    {(initData?.file || file) !== null ?
                        <div className="flex flex-col items-center justify-center">
                            <div style={{width: 400}}>
                                {isVideo ? (
                                    <video src={src} controls className="w-full object-cover object-center rounded-md"/>
                                ) : (
                                    <img src={src} alt="" className="w-full object-cover object-center rounded-md"/>
                                )}
                            </div>

                            <div className="flex items-center justify-center">
                                <div className="text-sm py-1 px-2">
                                    {getFileName()}
                                </div>

                                <div>
                                    <input type="file" accept="image/*" id="file-input"
                                           onChange={(event) => {onReplaceImage(initData?.id, event)}}
                                    />

                                    <label htmlFor="file-input">
                                        <RetweetOutlined
                                            className="bg-gray-200 rounded-lg mt-2 px-3 py-2 text-lg
                                            text-black cursor-pointer hover:scale-125 transform duration-300"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        /*<div className="mb-4 relative group" style={{width: 400, height: 200}}>
                            <img
                                src={src} className="object-cover object-center rounded-md" alt=''
                                width={400} height={200}
                            />

                            <div
                                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-md"
                            />

                            <input type="file" accept="image/!*" id="file-input"
                                   onChange={(event) => {
                                       onReplaceImage(initData?.id, event)
                                   }}
                            />

                            <label htmlFor="file-input">
                                <RetweetOutlined
                                    className="hover:scale-125 hover:bg-gray-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                                />
                            </label>

                            <div
                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                            >
                                {getFileName()}
                            </div>
                        </div>*/
                        :
                        <div className="flex items-center justify-center">
                            <div
                                className="mb-4 relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                                style={{width: 400, height: 200}}
                            >
                                <input type="file" accept="image/*,video/*" id="file-input"
                                       onChange={(event) => onChangeFile(event)}
                                />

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
                        </div>
                    }
                </Auth.FormItem>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="titleVI"
                        label={t('common.titleVI')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput maxLength={200}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="titleEN"
                        label={t('common.titleEN')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput maxLength={200}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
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
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="contentVI"
                        label={t('common.contentVI')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <CKEditorComponent
                            data={initData?.contentVI}
                            onChange={(data) => handleEditorChange('contentVI', data)}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="contentEN"
                        label={t('common.contentEN')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <CKEditorComponent
                            data={initData?.contentEN}
                            onChange={(data) => handleEditorChange('contentEN', data)}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-3 gap-x-4'>
                    <Auth.FormItem
                        className='w-full'
                        name="status"
                        label={t('common.status')}
                    >
                        <Select
                            value={selectStatus}
                            defaultValue={selectStatus}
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

                    <Auth.FormItem
                        className='w-full'
                        name="postCategoryId"
                        label={t('common.postCategory')}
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
                        name="popular"
                        label={t('common.popular')}
                    >
                        <SwitchContainer>
                            <BaseSwitch
                                className='w-16'
                                value={selectPopular}
                                defaultChecked={selectPopular}
                                checked={selectPopular}
                                checkedChildren={t(`status.${StatusEnum.ON}`)}
                                unCheckedChildren={t(`status.${StatusEnum.OFF}`)}
                                onChange={() => handleSelectPopular(!selectPopular)}
                            />
                        </SwitchContainer>
                    </Auth.FormItem>
                </div>
            </BaseModal>
        </BaseForm>
    )
}
