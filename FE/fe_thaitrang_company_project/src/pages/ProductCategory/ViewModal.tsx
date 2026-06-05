import {BaseModal} from '@app/components/common/BaseModal'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {ProductCategoryResponse} from "@app/domain/ProductCategoryModel";
import {TagFilled} from "@ant-design/icons";
import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";
import {StatusEnum} from "@app/domain/Enum";

interface Props {
    onClose: () => void
    initData: ProductCategoryResponse
}

export const ViewProductCategoryModal: React.FC<Props> = ({onClose, initData}) => {
    const {t} = useTranslation()

    return (
        <BaseModal
            title={t('buttons.view')}
            open={initData !== null && initData !== undefined}
            onCancel={onClose}
            afterClose={onClose}
            size="large"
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
                    </Descriptions>
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.productSubCategory')}>
                            <div className="flex flex-row gap-2 max-h-80 overflow-auto">
                                {initData?.subCategories.map((item: ProductSubCategoryResponse, index) => (
                                    <p
                                        key={index}
                                        className={`inline-flex items-center px-2 py-1 rounded-2xl border-[1px] ${
                                            item?.status === StatusEnum.ACTIVE
                                                ? 'bg-green-100 text-green-800'
                                                : item?.status === StatusEnum.INACTIVE
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-gray-100 text-gray-800'
                                        }`}
                                    >
                                        <TagFilled className="mr-2 text-gray-500"/>
                                        {item?.nameVI} - {item?.nameEN}
                                    </p>
                                ))}
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                </div>

                <Descriptions size="small" layout="vertical" className="bg-gray-100 p-4 rounded-lg border border-gray-300">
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