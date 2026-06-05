import {BaseModal} from '@app/components/common/BaseModal'
import React, {useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {StatusEnum} from "@app/domain/Enum";
import {TagFilled} from "@ant-design/icons";
import {getProductSubCategory} from "@app/api/admin.api";
import {RestResponse} from "@app/interfaces/table";

interface Props {
    onClose: () => void
    id: string
}

export const ViewProductSubCategoryModal: React.FC<Props> = ({onClose, id}) => {
    const {t} = useTranslation()
    const [initData, setInitData] = useState<ProductSubCategoryResponse>()

    useEffect(() => {
        getProductSubCategory(id).then((res: RestResponse<ProductSubCategoryResponse>) => {
            if (res?.response) {
                setInitData(res?.response)
            }
        })
    }, [id])

    return (
        <BaseModal
            title={t('buttons.view')}
            open={initData !== null && initData !== undefined}
            onCancel={onClose}
            afterClose={onClose}
            size="largest"
            okButtonProps={{style: {display: 'none'}}}
        >
            <div className="flex flex-col gap-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.id')}>{initData?.id}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.nameVI')}>{initData?.nameVI}</Descriptions.Item>
                        <Descriptions.Item label={t('common.nameEN')}>{initData?.nameEN}</Descriptions.Item>
                        <Descriptions.Item
                            label={t('common.productCategory')}>
                            <p className='inline-flex items-center px-2 py-1 rounded-2xl border-[1px] bg-gray-200 text-gray-700 border-gray-500'>
                                {initData?.category?.nameVI} - {initData?.category?.nameEN}
                                <TagFilled className="ml-2 text-gray-500"/>
                            </p>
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
                    <Descriptions.Item label={t('common.status')}>
                        <p
                            className={`px-2 rounded-2xl border-[1px] mr-2 ${
                                initData?.status === StatusEnum.ACTIVE
                                    ? 'text-green-700'
                                    : initData?.status === StatusEnum.INACTIVE
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                            }`}
                        >
                            {t(`status.${initData?.status}`)}
                        </p>
                    </Descriptions.Item>
                </Descriptions>
            </div>
        </BaseModal>
    )
}