import * as S from '@app/components/tables/Tables.styles'
import {useMounted} from '@app/hooks/useMounted'
import {initialPagination, initialTableData, Pagination} from '@app/interfaces/table'
import React, {useCallback, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {deleteBannerFile, getAllBannerFile, updateBannerFileStatus} from "@app/api/admin.api"
import {onConfirm} from "@app/controllers/modalController"
import {fileURL} from "@app/api/http.api"
import {
    CheckCircleFilled,
    CloseCircleFilled,
    DeleteFilled,
    EditFilled,
    EyeFilled,
    PlusCircleFilled
} from "@ant-design/icons"
import {Descriptions, Form, Space} from "antd"
import {StatusEnum} from "@app/domain/Enum"
import {ViewBannerFileModal} from "@app/pages/BannerFile/ViewModal"
import {CreateUpdateBannerFileModal} from "@app/pages/BannerFile/CreateUpdateModal"
import {BannerFileRequest, BannerFileResponse} from "@app/domain/BannerFileModel"

export const BannerTable: React.FC = () => {
    const {t} = useTranslation()
    const {isMounted} = useMounted()
    const [form] = Form.useForm()
    const [tableData, setTableData] = useState<any>(initialTableData)
    const [responseData, setResponseData] = useState<BannerFileResponse | undefined>(undefined)
    const [requestData, setRequestData] = useState<BannerFileRequest | undefined>(undefined)
    const [openModal, setOpenModal] = useState<boolean>(false)
    const filePath = fileURL

    const style = {
        maxWidth: '100%',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
    }

    const fetch = useCallback(
        (pagination: Pagination) => {
            setTableData((tableData: any) => ({...tableData, loading: true}))
            getAllBannerFile().then((res: any) => {
                if (isMounted.current) {
                    setTableData({data: res?.response, pagination: pagination, loading: false})
                }
            })
        },
        [isMounted, setTableData],
    )

    const onUpdateImageStatus = (id: string, status: string) => {
        updateBannerFileStatus(id, status).then(() => {
            fetch(initialPagination)
        })
    }

    const onDeleteImage = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deleteBannerFile(id).then((res) => {
                if (res) {
                    fetch(initialPagination)
                }
            })
        })
    }

    const onViewModal = (data: any) => {
        setResponseData(data)
    }

    const onCloseModal = () => {
        setOpenModal(true)
        setResponseData(undefined)
        setRequestData(undefined)
        fetch(initialPagination)
        setOpenModal(false)
    }

    const onCreateModal = () => {
        setOpenModal(true)
        setRequestData(new BannerFileRequest())
        setTimeout(() => form.resetFields(), 0)
    }

    const onUpdateModal = (data: any) => {
        setOpenModal(true)
        setRequestData(data)
        setTimeout(() => form.resetFields(), 0)
    }

    useEffect(() => {
        fetch(initialPagination)
    }, [fetch])

    return (
        <S.TablesWrapper>
            {responseData &&
                <ViewBannerFileModal
                    initData={responseData}
                    onClose={onCloseModal}/>}

            {openModal &&
                <CreateUpdateBannerFileModal
                    onClose={onCloseModal}
                    initData={requestData}
                    form={form}/>
            }
            <S.Card id="basic-table" padding="1.25rem 1.25rem 0">
                <S.WrapperRow style={{marginBottom: 0}} justify="space-between">
                    <S.Title>{t('menus.interfaceConfig')}</S.Title>
                </S.WrapperRow>

                <div className='flex flex-col gap-4'>
                    <div className='flex items-end float-right gap-4 pb-0.5' style={{marginBottom: '0.5rem'}}>
                        <Space className='flex items-end justify-end w-full'>
                            <span style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                color: '#333',
                            }}>
                                {t('quota.total')}
                                <span style={{
                                    backgroundColor: '#f5f5f5',
                                    color: '#01509a',
                                    padding: '4px 8px',
                                    borderRadius: '12px',
                                    minWidth: '30px',
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                }}>
                                    {tableData?.data?.length || 0}
                                </span>
                            </span>
                        </Space>
                    </div>

                    <div className="p-4 bg-white border rounded-lg shadow-md flex flex-col gap-3">
                        <div onClick={onCreateModal}
                             className="relative cursor-pointer group flex items-center justify-center border border-dashed border-gray-400 rounded-md"
                             style={{width: 400, height: 200}}
                        >
                            <label>
                                <PlusCircleFilled
                                    className="cursor-pointer hover:scale-125 hover:bg-green-700 rounded-full hover:text-white p-3 text-xl text-green-700 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                />
                            </label>
                            <div
                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md"
                            >
                                {t('common.addImage')}
                            </div>
                        </div>

                        {tableData?.data.map((item: BannerFileResponse, index: number) => (
                            <div style={{border: !item?.file ? "1px solid #a7a7a7" : "none"}}
                                 key={index} className=" group w-full rounded-md">
                                <div style={{width: "100%", height: "auto"}} className="relative rounded-md">
                                    <div className='flex flex-row gap-x-4'>
                                        <div className="relative flex flex-row gap-4 items-center justify-center">
                                            <img
                                                src={`${filePath}${item?.file?.viewUrl}`}
                                                className="object-cover object-center rounded-md" alt=""
                                                width={400}
                                                height={200}
                                            />
                                            <div
                                                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-md"/>
                                            <EyeFilled
                                                className="hover:scale-125 hover:bg-gray-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                onClick={() => onViewModal(item)}
                                            />
                                            <EditFilled
                                                className="hover:scale-125 hover:bg-blue-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 left-20 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                onClick={() => onUpdateModal(item)}
                                            />
                                            <DeleteFilled
                                                className="hover:scale-125 hover:bg-red-500 rounded-full hover:text-white p-3 text-xl text-white absolute top-1/2 right-20 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                onClick={() => onDeleteImage(item?.id)}
                                            />
                                            <div
                                                className="absolute bottom-0 w-full bg-black bg-opacity-70 text-white text-sm py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md overflow-hidden"
                                            >
                                                {item.file?.fileName}
                                            </div>
                                            {item?.status === StatusEnum.ACTIVE ? (
                                                <CheckCircleFilled
                                                    className="absolute bottom-2 right-2 text-green-500 text-xl"
                                                    onClick={() => onUpdateImageStatus(item?.id, StatusEnum.INACTIVE)}
                                                />
                                            ) : (
                                                <CloseCircleFilled
                                                    className="absolute bottom-2 right-2 text-red-500 text-xl"
                                                    onClick={() => onUpdateImageStatus(item?.id, StatusEnum.ACTIVE)}
                                                />
                                            )}
                                        </div>

                                        <div className="flex flex-col gap-y-4">
                                            <div className="grid grid-cols-1 gap-4">
                                                <Descriptions style={style} size="small" layout="horizontal">
                                                    <Descriptions.Item
                                                        label={t('common.titleVI')}>{item?.titleVI}</Descriptions.Item>
                                                </Descriptions>
                                                <Descriptions style={style} size="small" layout="horizontal">
                                                    <Descriptions.Item
                                                        label={t('common.titleEN')}>{item?.titleEN}</Descriptions.Item>
                                                </Descriptions>
                                                <Descriptions style={style} size="small" layout="horizontal">
                                                    <Descriptions.Item
                                                        label={t('common.descriptionVI')}>{item?.descriptionVI}</Descriptions.Item>
                                                </Descriptions>
                                                <Descriptions style={style} size="small" layout="horizontal">
                                                    <Descriptions.Item
                                                        label={t('common.descriptionEN')}>{item?.descriptionEN}</Descriptions.Item>
                                                </Descriptions>
                                                <Descriptions style={style} size="small" layout="horizontal">
                                                    <Descriptions.Item
                                                        label={t('common.link')}>{item?.link}</Descriptions.Item>
                                                </Descriptions>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </S.Card>
        </S.TablesWrapper>
    )
}
