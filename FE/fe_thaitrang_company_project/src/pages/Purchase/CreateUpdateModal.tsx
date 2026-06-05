import {BaseForm} from '@app/components/common/BaseForm'
import {BaseModal} from '@app/components/common/BaseModal'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {FormInstance, Select} from 'antd'
import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {createPurchase, getAllProduct, updatePurchase} from "@app/api/admin.api"
import {ProductRequest, PurchaseRequest, PurchaseStatusEnum} from "@app/domain/PurchaseModel"
import {useMounted} from "@app/hooks/useMounted"
import {fileURL} from "@app/api/http.api"
import {ProductResponse} from "@app/domain/ProductModel"
import {ProductFileResponse, ProductFileType} from "@app/domain/ProductFileModel"
import {StatusEnum} from "@app/domain/Enum"
import {PurchaseTransactionResponse} from "@app/domain/PurchaseTransactionModel"
import {CompressLevel} from "@app/domain/ProductFileDetailModel";

const {Option} = Select

interface Props {
    onClose: () => void
    initData: any | undefined
    form: FormInstance<PurchaseRequest>
}

export const CreateUpdatePurchaseModal: React.FC<Props> = ({onClose, initData, form}) => {
    const [isLoading, setLoading] = useState(false)
    const {t} = useTranslation()
    const {isMounted} = useMounted()
    const [selectStatus, setSelectStatus] = useState<PurchaseStatusEnum>(initData?.status ? initData?.status : PurchaseStatusEnum.PENDING)
    const [product, setProduct] = useState<ProductResponse[]>()
    const [selectedProduct, setSelectedProduct] = useState<
        { product: ProductResponse, quantity: number }[]
    >(() => {
        return (
            initData?.transactions?.map((transaction: PurchaseTransactionResponse) => ({
                product: transaction.product,
                quantity: transaction.quantity,
            })) || []
        )
    })
    const [quantities] = useState<{ [key: number]: number }>({})
    const filePath = fileURL

    useEffect(() => {
        getAllProduct().then((res: any) => {
            if (isMounted.current) {
                setProduct(res?.response)
            }
        })
    }, [isMounted])

    const handleOnClose = () => {
        setLoading(false)
        onClose()
        form.resetFields()
    }

    const handleSubmit = (request: PurchaseRequest) => {
        setLoading(true)

        const products: ProductRequest[] =
            selectedProduct?.map(({product, quantity}) => ({
                productId: product.id,
                quantity,
            })) || []

        const updatedRequest = {...request, products}

        const apiCall = initData?.id
            ? updatePurchase(initData.id, updatedRequest)
            : createPurchase(updatedRequest)

        apiCall
            .then((res: any) => {
                setLoading(false)
                if (res) handleOnClose()
            })
            .catch(() => setLoading(false))
    }

    const handleSelectStatus = (value: any) => {
        setSelectStatus(value)
    }

    const handleSelectProduct = (selectedIds: string[]) => {
        const updatedProducts = product
            ?.filter((item) => selectedIds.includes(item.id))
            .map((item) => ({
                product: item,
                quantity: 0,
            })) || []

        setSelectedProduct((prevSelected) => [...prevSelected, ...updatedProducts])
    }

    const handleQuantityChange = (index: number, value: number) => {
        setSelectedProduct((prev) =>
            prev.map((item, i) =>
                i === index ? {...item, quantity: value} : item
            )
        )
    }

    const calculateTotal = () => {
        const total = selectedProduct.reduce((total, {product, quantity}) => {
            const itemTotal = product.price ? product.price * quantity : 0;
            return total + itemTotal;
        }, 0);

        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND'}).format(total);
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
                size='xxl'
            >
                <div className='grid grid-cols-3 gap-x-4'
                     style={{maxHeight: 700}}>
                    <div className='col-span-1'>
                        <Auth.FormItem
                            name="customerName"
                            label={t('common.customerName')}
                            rules={[{required: true, message: t('common.requiredField')}]}
                        >
                            <Auth.FormInput maxLength={200}/>
                        </Auth.FormItem>

                        <Auth.FormItem
                            name="customerEmail"
                            label={t('common.customerEmail')}
                            rules={[{required: true, message: t('common.requiredField')}]}
                        >
                            <Auth.FormInput maxLength={200}/>
                        </Auth.FormItem>

                        <Auth.FormItem
                            name="customerPhone"
                            label={t('common.customerPhone')}
                            rules={[
                                {required: true, message: t('common.requiredField')},
                                {pattern: /^(0|[1-9]\d*)$/, message: t('common.requiredValid')},
                            ]}
                        >
                            <Auth.FormInput maxLength={50}/>
                        </Auth.FormItem>

                        <Auth.FormItem
                            name="customerAddress"
                            label={t('common.customerAddress')}
                        >
                            <Auth.FormInput maxLength={200}/>
                        </Auth.FormItem>

                        <Auth.FormItem
                            name="note"
                            label={t('common.note')}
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
                                defaultValue={PurchaseStatusEnum.PENDING}
                                onChange={handleSelectStatus}
                                className="w-40 border rounded-md p-1">
                                <Option
                                    value={"PENDING"}>
                                    {t(`status.PENDING`)}
                                </Option>
                                <Option
                                    value={"PROCESSING"}>
                                    {t(`status.PROCESSING`)}
                                </Option>
                                <Option
                                    value={"CONFIRM"}>
                                    {t(`status.CONFIRM`)}
                                </Option>
                                <Option
                                    value={"SUCCESS"}>
                                    {t(`status.SUCCESS`)}
                                </Option>
                                <Option
                                    value={"CANCEL"}>
                                    {t(`status.CANCEL`)}
                                </Option>
                            </Select>
                        </Auth.FormItem>

                        <Auth.FormItem
                            label={t('common.product')}
                        >
                            <Select
                                value={null}
                                allowClear={true}
                                onChange={handleSelectProduct}
                                className="w-40 border rounded-md p-1"
                                placeholder={t('selects.pleaseSelect')}
                            >
                                {product?.map((item: ProductResponse) => (
                                    <Option key={item.id} value={item.id}>
                                        <div className='flex flex-row gap-x-4'>
                                            <div
                                                key={item.id}
                                                className="relative group"
                                                style={{width: 50, height: 70}}
                                            >
                                                <img
                                                    src={`${filePath}${item?.files?.find((file: ProductFileResponse) => file.type === ProductFileType.MAIN)?.fileDetails?.find(detail => detail.compressLevel === CompressLevel.HARD)?.viewUrl}`}
                                                    className="object-cover object-center rounded-md" alt=""
                                                    width={50}
                                                    height={70}
                                                />
                                            </div>

                                            <div className='grid grid-rows-3 gap-x-4'>
                                                <div className='font-bold'>
                                                    {item?.nameVI}
                                                </div>

                                                <div style={{color: '#c96'}}>
                                                    {`${t('common.price')}: ${item?.price}`}
                                                </div>

                                                <div
                                                    className={`px-3 py-1 rounded-xl border text-sm font-semibold ${item?.status === StatusEnum.ACTIVE
                                                        ? 'bg-green-200 text-green-700 border-green-500'
                                                        : item?.status === StatusEnum.INACTIVE
                                                            ? 'bg-yellow-200 text-yellow-700 border-yellow-500'
                                                            : 'bg-red-200 text-red-700 border-red-500'}`}>{`${t(`status.${item?.status}`)}`}
                                                </div>
                                            </div>
                                        </div>
                                    </Option>
                                ))}
                            </Select>
                        </Auth.FormItem>
                    </div>

                    <div className='col-span-2 gap-x-4'>
                        <div className="border-b border-gray-300 py-2">
                            <div className="grid grid-cols-6 items-center">
                                <div className="col-span-3">
                                    <p className="text-gray-500">Product</p>
                                </div>

                                <div className="text-center">
                                    <p className="text-gray-500">Price</p>
                                </div>

                                <div className="text-center">
                                    <p className="text-gray-500">Quantity</p>
                                </div>

                                <div className="text-center">
                                    <p className="text-gray-500">Total</p>
                                </div>
                            </div>
                            <div className='bg-gray-300 w-full h-1'/>
                        </div>

                        {selectedProduct?.map(({product, quantity}, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-6 mb-4 items-center justify-center text-center"
                            >
                                <div className="col-span-3 flex flex-row gap-x-4">
                                    <img
                                        src={`${filePath}${product?.files?.find((file: ProductFileResponse) => file.type === ProductFileType.MAIN)?.fileDetails?.find(detail => detail.compressLevel === CompressLevel.HARD)?.viewUrl}`}
                                        className="object-cover object-center rounded-md" alt=""
                                        width={50} height={70}
                                    />
                                    <div className="flex justify-center items-center">
                                        {product?.nameVI} - {product?.nameEN}
                                    </div>
                                </div>

                                <p className="text-gray-500">{product?.price}</p>

                                <div className="flex justify-center items-center">
                                    <Auth.FormItem
                                        style={{width: 70, marginBottom: 0}}
                                        rules={[
                                            {required: true, message: t("common.requiredField")},
                                            {pattern: /^(0|[1-9]\d*)$/, message: t("common.requiredValid")},
                                        ]}
                                    >
                                        <Auth.FormInput
                                            maxLength={6}
                                            value={quantities[index] || quantity || 0}
                                            onChange={(e) =>
                                                handleQuantityChange(index, parseInt(e.target.value, 10))
                                            }
                                        />
                                    </Auth.FormItem>
                                </div>

                                <p style={{color: "#c96"}}>
                                    {product?.price && (quantities[index] || quantity)
                                        ? new Intl.NumberFormat("vi-VN", {
                                            style: "currency",
                                            currency: "VND",
                                        }).format(product.price * (quantities[index] || quantity))
                                        : "0 ₫"}
                                </p>
                            </div>
                        ))}

                        <div>
                            <div className='bg-gray-300 w-full h-1'/>
                            <div className="grid grid-cols-6 items-center">
                                <div className="col-span-3"/>
                                <div className="text-center"/>
                                <div className="text-center"/>
                                <p style={{color: '#c96'}}
                                   className="text-center font-bold">{calculateTotal()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </BaseModal>
        </BaseForm>
    )
}
