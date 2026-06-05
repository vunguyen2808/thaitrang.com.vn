import {BaseModal} from '@app/components/common/BaseModal'
import React, {useCallback, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {StatusEnum} from "@app/domain/Enum";
import {ProductResponse} from "@app/domain/ProductModel";
import {ProductFileResponse, ProductFileType} from "@app/domain/ProductFileModel";
import {fileURL} from "@app/api/http.api";
import {TagFilled} from "@ant-design/icons";
import {RestResponse} from "@app/interfaces/table";
import {getProduct} from "@app/api/admin.api";
import {CompressLevel} from "@app/domain/ProductFileDetailModel";

interface Props {
    onClose: () => void
    id: string
}

export const ViewProductModal: React.FC<Props> = ({onClose, id}) => {
    const {t} = useTranslation()
    const filePath = fileURL
    const [initData, setInitData] = useState<ProductResponse | null>(null)
    const [showFullDescVI, setShowFullDescVI] = useState(false);
    const [showFullDescEN, setShowFullDescEN] = useState(false);
    const [showFullInfoVI, setShowFullInfoVI] = useState(false);
    const [showFullInfoEN, setShowFullInfoEN] = useState(false);

    const fetch = useCallback(() => {
        getProduct(id).then((res: RestResponse<ProductResponse>) => {
            if (res?.response) {
                setInitData(res?.response)
            }
        })
    }, [id])

    useEffect(() => {
        fetch()
    }, [fetch])

    return (
        <BaseModal
            title={t('buttons.view')}
            open={initData !== null}
            onCancel={onClose}
            afterClose={onClose}
            size="xxl"
            okButtonProps={{style: {display: 'none'}}}
        >
            <div className="flex flex-col gap-y-4">
                <div className='flex flex-row gap-x-4'>
                    {Object.values(ProductFileType).map((type) => {
                        const filteredFiles = initData?.files?.filter(
                            (file: ProductFileResponse) => file?.type === type
                        ) ?? []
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
                                                            <div
                                                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                                                            >
                                                                {file?.fileName}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </>
                                        ) : (
                                            <div
                                                key={`new-file-${type}`}
                                                className="mb-4 relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                                                style={{width: 150, height: 200}}
                                            >
                                                <div
                                                    className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md"
                                                >
                                                    {t('common.noImage')}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                        )
                    })}
                </div>

                <Descriptions size="small" layout="horizontal">
                    <Descriptions.Item label={t('common.id')}>{initData?.id}</Descriptions.Item>
                    <Descriptions.Item label={t('common.nameVI')}>{initData?.nameVI}</Descriptions.Item>
                    <Descriptions.Item label={t('common.nameEN')}>{initData?.nameEN}</Descriptions.Item>
                </Descriptions>

                <Descriptions size="small" layout="horizontal">
                    <Descriptions.Item label={t('common.price')}>{initData?.price}</Descriptions.Item>
                    <Descriptions.Item label={t('common.originalPrice')}>{initData?.originalPrice}</Descriptions.Item>
                    <Descriptions.Item label={t('common.discount')}>{initData?.discount}</Descriptions.Item>
                </Descriptions>

                <Descriptions size="small" layout="horizontal">
                    <Descriptions.Item label={t('common.productSubCategory')}>
                        {initData?.category ? (
                            <p
                                className={`inline-flex items-center px-2 py-1 rounded-2xl border ${
                                    initData?.category?.status === StatusEnum.ACTIVE
                                        ? 'bg-green-100 text-green-800'
                                        : initData?.category?.status === StatusEnum.INACTIVE
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-gray-100 text-gray-800'
                                }`}
                            >
                                <TagFilled className="mr-2 text-gray-700" />
                                {initData?.category?.nameVI} - {initData?.category?.nameEN}
                            </p>
                        ) : (
                            <p className="text-gray-500">Không có</p>
                        )}
                    </Descriptions.Item>
                    <Descriptions.Item
                        label={t('common.productCollection')}>
                        {initData?.category ? (
                            <p className={`inline-flex items-center px-2 py-1 rounded-2xl border-[1px] ${
                                initData?.collection?.status === StatusEnum.ACTIVE
                                    ? 'bg-green-100 text-green-800'
                                    : initData?.collection?.status === StatusEnum.INACTIVE
                                        ? 'bg-red-100 text-red-800'
                                        : 'bg-gray-100 text-gray-800'
                            }`}>
                                <TagFilled className="mr-2 text-gray-700"/>
                                {initData?.collection?.nameVI} - {initData?.collection?.nameEN}
                            </p>
                        ) : (
                            <p className="text-gray-500">Không có</p>
                        )}
                    </Descriptions.Item>
                    <Descriptions.Item label={t('common.status')}>
                        <p
                            className={`px-2 rounded-2xl border-[1px] mr-2 ${
                                initData?.status === StatusEnum.ACTIVE
                                    ? 'text-green-700'
                                    : initData?.status === StatusEnum.INACTIVE
                                        ? 'text-red-700'
                                        : 'text-gray-600'
                            }`}
                        >
                            {t(`status.${initData?.status}`)}
                        </p>
                    </Descriptions.Item>
                </Descriptions>

                <div className="grid grid-cols-2 gap-4">
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.introduceVI')}>{initData?.introduceVI}</Descriptions.Item>
                    </Descriptions>

                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.introduceEN')}>{initData?.introduceEN}</Descriptions.Item>
                    </Descriptions>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.descriptionVI')}>
                            <div className="flex flex-col gap-2 items-center justify-between">
                                {showFullDescVI && <div dangerouslySetInnerHTML={{ __html: initData?.descriptionVI ?? '' }} />}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullDescVI(!showFullDescVI)}>
                                    {showFullDescVI ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>

                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.descriptionEN')}>
                            <div className="flex flex-col gap-2 items-center justify-between">
                                {showFullDescEN && <div dangerouslySetInnerHTML={{__html: initData?.descriptionEN ?? ''}}/>}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullDescEN(!showFullDescEN)}>
                                    {showFullDescEN ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.informationVI')}>
                            <div className="flex flex-col gap-2 items-center justify-between">
                                {showFullInfoVI && <div dangerouslySetInnerHTML={{__html: initData?.informationVI ?? ''}}/>}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullInfoVI(!showFullInfoVI)}>
                                    {showFullInfoVI ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>

                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.informationEN')}>
                            <div className="flex flex-col gap-2 items-center justify-between">
                                {showFullInfoEN && <div dangerouslySetInnerHTML={{__html: initData?.informationEN ?? ''}}/>}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullInfoEN(!showFullInfoEN)}>
                                    {showFullInfoEN ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                </div>

                <Descriptions size="small" layout="vertical"
                              className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                    <Descriptions.Item label={t('date.created')}>
                        <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                            <span className="font-medium text-blue-600">{t('date.created')}:&nbsp;</span>
                            <span className="text-blue-900 font-semibold">
                            <DateFormat date={String(initData?.createdDate)}/>
                        </span>
                        </div>
                    </Descriptions.Item>
                    <Descriptions.Item label={t('date.lastModifiedDate')}>
                        <div className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                            <span className="font-medium text-yellow-600">{t('date.lastModifiedDate')}:&nbsp;</span>
                            <span className="text-yellow-900 font-semibold">
                            <DateFormat date={String(initData?.lastModifiedDate)}/>
                        </span>
                        </div>
                    </Descriptions.Item>
                </Descriptions>
            </div>
        </BaseModal>
    )
}