import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {Select} from 'antd'
import React, {useCallback, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {
    createProduct,
    createProductFile,
    getAllProductCollection,
    getAllProductSubCategory,
    getProduct,
    replaceProductFile,
    updateProduct
} from "@app/api/admin.api"
import {StatusEnum} from "@app/domain/Enum"
import {ProductRequest, ProductResponse} from "@app/domain/ProductModel"
import {BaseSwitch, SwitchContainer} from "@app/components/common/BaseSwitch/BaseSwitch"
import {RetweetOutlined, UploadOutlined} from "@ant-design/icons"
import {ProductFileResponse, ProductFileType} from "@app/domain/ProductFileModel"
import CKEditorComponent from "@app/pages/Product/CKEditor"
import {ProductCollectionResponse} from "@app/domain/ProductCollectionModel";
import {BaseInput} from "@app/components/common/inputs/BaseInput/BaseInput";
import {RestResponse} from "@app/interfaces/table";
import {fileURL} from "@app/api/http.api";
import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {CompressLevel} from "@app/domain/ProductFileDetailModel";

const {Option} = Select

interface Props {
    onClose: () => void
    id?: string
}

export const CreateUpdateProductModal: React.FC<Props> = ({onClose, id}) => {
    const [form] = BaseForm.useForm();
    const {t} = useTranslation()
    const [baseData, setBaseData] = useState<any | null>(null)
    const [isLoading, setLoading] = useState(false)
    const [selectStatus, setSelectStatus] = useState<StatusEnum>(baseData?.status ? baseData?.status : StatusEnum.ACTIVE)
    const [subcategory, setSubCategory] = useState<ProductSubCategoryResponse[]>()
    const [selectSubCategoryId, setSelectSubCategoryId] = useState<string>(baseData?.subCategory?.id)
    const [collection, setCollection] = useState<ProductCollectionResponse[]>()
    const [selectCollectionId, setSelectCollectionId] = useState<string>(baseData?.collection?.id)
    const [selectTrending, setSelectTrending] = useState<boolean>(baseData?.trending)
    const [selectNewArrival, setSelectNewArrival] = useState<boolean>(baseData?.newArrival)
    const filePath = fileURL

    const fetch = useCallback(() => {
        if (id) {
            getProduct(id).then((res: RestResponse<ProductResponse>) => {
                if (res?.response) {
                    setBaseData(res?.response)
                    setSelectSubCategoryId(res?.response?.category?.id)
                    setSelectCollectionId(res?.response?.collection?.id)
                    setSelectTrending(res?.response?.trending)
                    setSelectNewArrival(res?.response?.newArrival)
                    form.setFieldsValue(res?.response)
                }
            })
        } else {
            setBaseData(new ProductRequest())
        }
    }, [form, id])

    useEffect(() => {
        fetch()
        getAllProductSubCategory().then((res: any) => {
            setSubCategory(res?.response)
        })
        getAllProductCollection().then((res: any) => {
            setCollection(res?.response)
        })
    }, [fetch, id])

    const onChangeImage = (id: string, type: ProductFileType, event: React.ChangeEvent<HTMLInputElement>) => {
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

                createProductFile(id, type, fileObj).then((res: any) => {
                    if (res?.response) {
                        setBaseData((prevBaseData: any) => ({
                            ...prevBaseData,
                            file: res?.response,
                        }))
                        fetch()
                    }
                })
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
                    replaceProductFile(id, fileObj).then((res: any) => {
                        if (res?.response) {
                            setBaseData((prevBaseData: any) => ({
                                ...prevBaseData,
                                file: res?.response,
                            }))
                            fetch()
                        }
                    })
                }
            }
            reader.readAsDataURL(file)
        }
    }

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: ProductRequest) => {
        setLoading(true)

        request.subCategoryId = selectSubCategoryId
        request.collectionId = selectCollectionId
        request.status = selectStatus
        request.trending = selectTrending
        request.newArrival = selectNewArrival

        if (baseData?.id) {
            updateProduct(baseData?.id, request)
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
            createProduct(request)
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

    const handleSelectSubCategoryId = (value: any) => {
        setSelectSubCategoryId(value)
    }

    const handleSelectCollectionId = (value: any) => {
        setSelectCollectionId(value)
    }

    const handleSelectTrending = (value: any) => {
        setSelectTrending(value)
    }

    const handleSelectNewArrival = (value: any) => {
        setSelectNewArrival(value)
    }

    const handleEditorChange = (fieldName: any, data: string) => {
        form.setFieldValue(fieldName, data)
    }

    return (
        <BaseForm form={form} layout="vertical" onFinish={handleSubmit}>
            <BaseModal
                open={baseData !== null && baseData !== undefined}
                afterClose={() => form.resetFields()}
                destroyOnClose
                title={t(baseData?.id ? 'buttons.update' : 'buttons.create')}
                onCancel={handleOnClose}
                okText={t('buttons.save')}
                okButtonProps={{htmlType: 'submit', loading: isLoading}}
                size='xxl'
            >
                {baseData?.id && <div className='flex flex-row gap-x-4'>
                    {Object.values(ProductFileType).map((type) => {
                        const filteredFiles = baseData?.files?.filter((file: ProductFileResponse) => file?.type === type)
                        return (
                            <div key={type} className='flex flex-row gap-x-4'>
                                <div className='flex flex-col gap-x-4'>
                                    <div className='flex flex-row gap-x-2'>
                                        <span>{t(`common.image${type}`)}</span>
                                        {type !== ProductFileType.PHOTO &&
                                            <span>{`(${filteredFiles?.length}/1)`}</span>}
                                    </div>
                                    <div
                                        className={`flex flex-row gap-x-4 ${type === ProductFileType.PHOTO ? 'grid grid-cols-5' : ''}`}>
                                        {filteredFiles?.length > 0 ? (
                                            <>
                                                {filteredFiles.map((file: ProductFileResponse) => {
                                                    return (
                                                        <div
                                                            key={file.id}
                                                            className="mb-4 relative group"
                                                            style={{width: 150, height: 200}}
                                                        >
                                                            <img
                                                                src={`${filePath}${
                                                                    file?.fileDetails?.find(
                                                                        detail => detail.compressLevel === CompressLevel.HARD
                                                                    )?.viewUrl ?? ''
                                                                }`}
                                                                className="object-cover object-center rounded-md" alt=""
                                                                width={150}
                                                                height={200}
                                                            />
                                                            <div
                                                                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-md"
                                                            />
                                                            <input
                                                                style={{display: "none"}}
                                                                className="hidden"
                                                                type="file"
                                                                accept="image/*"
                                                                id={`file-input-${file.id}`}
                                                                onChange={(event) => onReplaceImage(file?.id, event)}
                                                            />
                                                            <label htmlFor={`file-input-${file.id}`}>
                                                                <RetweetOutlined
                                                                    className="hover:scale-125 hover:bg-gray-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                                                                />
                                                            </label>
                                                            <div
                                                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                                                            >
                                                                {file?.fileName}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                                {type === ProductFileType.PHOTO && (
                                                    <div
                                                        key={`new-file-${type}`}
                                                        className="mb-4 relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                                                        style={{width: 150, height: 200}}
                                                    >
                                                        <input
                                                            style={{display: "none"}}
                                                            className="hidden"
                                                            type="file"
                                                            accept="image/*"
                                                            id={`file-input-new-${type}`}
                                                            onChange={(event) => onChangeImage(baseData?.id, type, event)}
                                                        />
                                                        <label htmlFor={`file-input-new-${type}`}>
                                                            <UploadOutlined
                                                                className="cursor-pointer hover:scale-125 hover:bg-green-700 rounded-full hover:text-white p-3 text-xl text-green-700 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                            />
                                                        </label>
                                                        <div
                                                            className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md"
                                                        >
                                                            {t("common.addImage")}
                                                        </div>
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <div
                                                key={`new-file-${type}`}
                                                className="mb-4 relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                                                style={{width: 150, height: 200}}
                                            >
                                                <input
                                                    style={{display: 'none'}}
                                                    className="hidden"
                                                    type="file"
                                                    accept="image/*"
                                                    id={`file-input-new-${type}`}
                                                    onChange={(event) => onChangeImage(baseData?.id, type, event)}
                                                />
                                                <label htmlFor={`file-input-new-${type}`}>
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
                                        )}
                                    </div>

                                </div>
                            </div>

                        )
                    })}
                </div>}

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="nameVI"
                        label={t('common.nameVI')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput defaultValue={baseData?.nameVI} maxLength={200}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="nameEN"
                        label={t('common.nameEN')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <Auth.FormInput defaultValue={baseData?.nameEN} maxLength={200}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="introduceVI"
                        label={t('common.introduceVI')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <BaseInput.TextArea defaultValue={baseData?.introduceVI} className='mt-3 mb-3' rows={2} maxLength={200}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="introduceEN"
                        label={t('common.introduceEN')}
                        rules={[{required: true, message: t('common.requiredField')}]}
                    >
                        <BaseInput.TextArea defaultValue={baseData?.introduceEN} className='mt-3 mb-3' rows={2} maxLength={200}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="descriptionVI"
                        label={t('common.descriptionVI')}
                    >
                        <CKEditorComponent
                            data={baseData?.descriptionVI}
                            onChange={(data) => handleEditorChange('descriptionVI', data)}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="descriptionEN"
                        label={t('common.descriptionEN')}
                    >
                        <CKEditorComponent
                            data={baseData?.descriptionEN}
                            onChange={(data) => handleEditorChange('descriptionEN', data)}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="informationVI"
                        label={t('common.informationVI')}
                    >
                        <CKEditorComponent
                            data={baseData?.informationVI}
                            onChange={(data) => handleEditorChange('informationVI', data)}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="informationEN"
                        label={t('common.informationEN')}
                    >
                        <CKEditorComponent
                            data={baseData?.informationEN}
                            onChange={(data) => handleEditorChange('informationEN', data)}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-3 gap-x-4'>
                    <Auth.FormItem
                        name="price"
                        label={t('common.price')}
                        rules={[
                            {required: true, message: t('common.requiredField')},
                            {pattern: /^(0|[1-9]\d*)$/, message: t('common.requiredValid')},
                        ]}
                    >
                        <Auth.FormInput defaultValue={baseData?.price} maxLength={100}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="originalPrice"
                        label={t('common.originalPrice')}
                        rules={[
                            {required: true, message: t('common.requiredField')},
                            {pattern: /^(0|[1-9]\d*)$/, message: t('common.requiredValid')},
                        ]}
                    >
                        <Auth.FormInput defaultValue={baseData?.originalPrice} maxLength={100}/>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="discount"
                        label={t('common.discount')}
                        rules={[
                            {required: true, message: t('common.requiredField')},
                            {pattern: /^(0|[1-9]\d*)$/, message: t('common.requiredValid')},
                        ]}
                    >
                        <Auth.FormInput defaultValue={baseData?.discount} maxLength={100}/>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <Auth.FormItem
                        name="subCategoryId"
                        className='w-full'
                        label={t('common.productSubCategory')}
                    >
                        <Select
                            value={selectSubCategoryId ?? null}
                            defaultValue={selectSubCategoryId ?? null}
                            onChange={handleSelectSubCategoryId}
                            className="w-40 border rounded-md p-1"
                        >
                            <Option key="none" value={null}>
                                Không chọn
                            </Option>
                            {subcategory?.map((item: any) => (
                                <Option key={item.id} value={item.id}>
                                    {item.nameVI} - {item.nameEN}
                                </Option>
                            ))}
                        </Select>
                    </Auth.FormItem>

                    <Auth.FormItem
                        name="collectionId"
                        className='w-full'
                        label={t('common.productCollection')}
                    >
                        <Select
                            value={selectCollectionId ?? null}
                            defaultValue={selectCollectionId ?? null}
                            onChange={handleSelectCollectionId}
                            className="w-40 border rounded-md p-1"
                        >
                            <Option key="none" value={null}>
                                Không chọn
                            </Option>
                            {collection?.map((item: any) => (
                                <Option key={item.id} value={item.id}>
                                    {item.nameVI} - {item.nameEN}
                                </Option>
                            ))}
                        </Select>
                    </Auth.FormItem>
                </div>

                <div className='grid grid-cols-2 gap-x-4'>
                    <div className='grid grid-cols-3 gap-x-4'>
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

                        <div className='flex gap-x-4'>
                            <Auth.FormItem
                                name="trending"
                                label={t('common.trending')}
                            >
                                <SwitchContainer>
                                    <BaseSwitch
                                        className='w-16'
                                        checkedChildren={t(`status.${StatusEnum.ON}`)}
                                        unCheckedChildren={t(`status.${StatusEnum.OFF}`)}
                                        checked={selectTrending}
                                        onChange={() => handleSelectTrending(!selectTrending)}
                                    />
                                </SwitchContainer>
                            </Auth.FormItem>

                            <Auth.FormItem
                                name="newArrival"
                                label={t('common.newArrival')}
                            >
                                <SwitchContainer>
                                    <BaseSwitch
                                        className='w-16'
                                        checkedChildren={t(`status.${StatusEnum.ON}`)}
                                        unCheckedChildren={t(`status.${StatusEnum.OFF}`)}
                                        checked={selectNewArrival}
                                        onChange={() => handleSelectNewArrival(!selectNewArrival)}
                                    />
                                </SwitchContainer>
                            </Auth.FormItem>
                        </div>
                    </div>
                </div>
            </BaseModal>
        </BaseForm>
    )
}
