import {BaseModal} from '@app/components/common/BaseModal'
import React, {useCallback, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Descriptions} from "antd";
import DateFormat from "@app/components/common/DateFormat";
import {StatusEnum} from "@app/domain/Enum";
import {fileURL} from "@app/api/http.api";
import {TagFilled} from "@ant-design/icons";
import {getPost} from "@app/api/admin.api";
import {RestResponse} from "@app/interfaces/table";
import {PostResponse} from "@app/domain/PostModel";

interface Props {
    onClose: () => void
    id: string
}

export const ViewPostModal: React.FC<Props> = ({onClose, id}) => {
    const {t} = useTranslation()
    const filePath = fileURL
    const [initData, setInitData] = useState<PostResponse | null>(null)
    const [showFullContentVI, setShowFullContentVI] = useState(false)
    const [showFullContentEN, setShowFullContentEN] = useState(false)

    const fetch = useCallback(() => {
        getPost(id).then((res: RestResponse<PostResponse>) => {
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
            open={initData !== null && initData !== undefined}
            onCancel={onClose}
            afterClose={onClose}
            size="xxl"
            okButtonProps={{style: {display: 'none'}}}
        >
            <div className="flex flex-col gap-y-4">
                <div className="flex flex-col items-center justify-center">
                    <div style={{width: 400}}>
                        {initData?.file?.contentType?.startsWith('video/') ?
                            <video src={`${filePath}${initData?.file?.viewUrl}`} controls
                                   className="w-full h-full object-cover object-center rounded-md"
                            />
                            :
                            <img src={`${filePath}${initData?.file?.viewUrl}`}
                                 className="object-cover object-center rounded-md"
                                 width={400} height={200} alt=''
                            />
                        }
                    </div>

                    <div
                        className="text-sm py-1 px-2 text-center h-full"
                    >
                        {initData?.file?.fileName}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.id')}>{initData?.id}</Descriptions.Item>
                    </Descriptions>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.titleVI')}>{initData?.titleVI}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.titleEN')}>{initData?.titleEN}</Descriptions.Item>
                    </Descriptions>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.descriptionVI')}>{initData?.descriptionVI}</Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item label={t('common.descriptionEN')}>{initData?.descriptionEN}</Descriptions.Item>
                    </Descriptions>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.contentVI')}>
                            <div className="w-full">
                                {showFullContentVI && <div dangerouslySetInnerHTML={{__html: initData?.contentVI ?? ''}}/>}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullContentVI(!showFullContentVI)}>
                                    {showFullContentVI ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="vertical">
                        <Descriptions.Item
                            label={t('common.contentEN')}>
                            <div className="w-full">
                                {showFullContentEN && <div dangerouslySetInnerHTML={{__html: initData?.contentEN ?? ''}}/>}

                                <p className="text-blue-500 cursor-pointer" onClick={() => setShowFullContentEN(!showFullContentEN)}>
                                    {showFullContentEN ? t('buttons.showLess') : t('buttons.showMore')}
                                </p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>
                    <Descriptions size="small" layout="horizontal">
                        <Descriptions.Item
                            label={t('common.productCategory')}>
                            <p className={`inline-flex items-center px-2 py-1 rounded-2xl border-[1px] ${
                                initData?.category?.status === StatusEnum.ACTIVE
                                    ? 'bg-green-100 text-green-800 border-green-500'
                                    : initData?.category?.status === StatusEnum.INACTIVE
                                        ? 'bg-red-100 text-red-800'
                                        : 'bg-gray-100 text-gray-800'
                            }`}>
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