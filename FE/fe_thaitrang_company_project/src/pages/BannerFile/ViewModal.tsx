import {BaseModal} from '@app/components/common/BaseModal'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {StatusEnum} from "@app/domain/Enum";
import {fileURL} from "@app/api/http.api";

interface Props {
    onClose: () => void
    initData: any
}

export const ViewBannerFileModal: React.FC<Props> = ({onClose, initData}) => {
    const {t} = useTranslation()

    return (
        <BaseModal
            title={t('buttons.view')}
            open={initData !== null && initData !== undefined}
            onCancel={onClose}
            afterClose={onClose}
            size='xl'
            okButtonProps={{style: {display: 'none'}}}
        >
            <div className="flex flex-col gap-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div className="mb-4 relative group" style={{width: 400, height: 200}}>
                        <img
                            src={`${fileURL}${initData?.file?.viewUrl}`}
                            className="object-cover object-center rounded-md" alt=''
                            width={400} height={200}
                        />
                        <div
                            className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-md"
                        />
                        <div
                            className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2  text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                        >
                            {initData?.file?.fileName}
                        </div>
                    </div>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.id')}>{initData?.id}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item label={t('common.titleVI')}>{initData?.titleVI}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions size="small" layout="vertical">
                            <Descriptions.Item label={t('common.titleEN')}>{initData?.titleEN}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions size="small" layout="vertical">
                            <Descriptions.Item
                                label={t('common.descriptionVI')}>{initData?.descriptionVI}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions size="small" layout="vertical">
                            <Descriptions.Item
                                label={t('common.descriptionEN')}>{initData?.descriptionEN}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions size="small" layout="vertical">
                            <Descriptions.Item
                                label={t('common.link')}>{initData?.link}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions size="small" layout="vertical">
                            <Descriptions.Item label={t('common.status')}>
                                <p
                                    className={`px-2 rounded-2xl border-[1px] mr-2 ${
                                        initData?.status === StatusEnum.ACTIVE
                                            ? 'bg-green-200 text-green-700 border-green-500'
                                            : initData?.status === StatusEnum.INACTIVE
                                                ? 'bg-red-200 text-red-700 border-red-500'
                                                : 'bg-gray-200 text-gray-600 border-gray-400'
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