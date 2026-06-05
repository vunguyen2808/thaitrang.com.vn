import {BaseModal} from '@app/components/common/BaseModal'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {PurchaseResponse, PurchaseStatusEnum} from "@app/domain/PurchaseModel";

interface Props {
    onClose: () => void
    initData: PurchaseResponse
}

export const ViewPostPurchaseModal: React.FC<Props> = ({onClose, initData}) => {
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
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.id')}>{initData?.id}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.customerName')}>{initData?.customerName}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.customerEmail')}>{initData?.customerEmail}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.customerPhone')}>{initData?.customerPhone}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.customerAddress')}>{initData?.customerAddress}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.note')}>{initData?.note}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.status')}>
                            <p
                                className={`px-2 rounded-2xl border-[1px] mr-2 ${
                                    initData?.status === PurchaseStatusEnum.PENDING
                                        ? 'bg-gray-200 text-gray-600 border-gray-400'
                                        : initData?.status === PurchaseStatusEnum.PROCESSING
                                            ? 'bg-yellow-200 text-yellow-700 border-yellow-500'
                                            : initData?.status === PurchaseStatusEnum.CONFIRM
                                                ? 'bg-green-200 text-green-700 border-green-500'
                                                : initData?.status === PurchaseStatusEnum.SUCCESS
                                                    ? 'bg-blue-200 text-blue-700 border-blue-500'
                                                    : 'bg-red-200 text-red-700 border-red-500'
                                }`}
                            >
                                {t(`status.${initData?.status}`)}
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
                </Descriptions>
            </div>
        </BaseModal>
    )
}