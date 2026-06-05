import * as S from '@app/components/tables/Tables.styles'
import {useMounted} from '@app/hooks/useMounted'
import {initialPagination, initialTableData, Pagination} from '@app/interfaces/table'
import {Form, Space, Table} from 'antd'
import React, {useCallback, useEffect, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useColumns} from './Columns'
import {BaseButton} from "@app/components/common/BaseButton/BaseButton";
import {BaseButtonsForm} from "@app/components/common/BaseButtonsForm";
import {getAllProductCollection} from "@app/api/admin.api";
import {CreateUpdateProductCollectionModal} from "@app/pages/ProductCollection/CreateUpdateModal";
import {ProductCollectionRequest, ProductCollectionResponse} from "@app/domain/ProductCollectionModel";
import {ViewProductCollectionModal} from "@app/pages/ProductCollection/ViewModal";

export const ProductCollectionTable: React.FC = () => {
    const {t} = useTranslation()
    const {isMounted} = useMounted()
    const [form] = Form.useForm()
    const [tableData, setTableData] = useState<any>(initialTableData)
    const [responseData, setResponseData] = useState<ProductCollectionResponse | undefined>(undefined)
    const [requestData, setRequestData] = useState<ProductCollectionRequest | undefined>(undefined)
    const [openRegistrationModal, setOpenRegistrationModal] = useState<boolean>(false)

    const fetch = useCallback(
        (pagination: Pagination) => {
            setTableData((tableData: any) => ({...tableData, loading: true}))
            getAllProductCollection().then((res: any) => {
                if (isMounted.current) {
                    setTableData({data: res?.response, pagination: pagination, loading: false})
                }
            })
        },
        [isMounted],
    )

    useEffect(() => {
        fetch(initialPagination)
    }, [fetch])

    const onOpenModalView = (data: any) => {
        setResponseData(data)
    }

    const closeModal = () => {
        setOpenRegistrationModal(true)
        setResponseData(undefined)
        setRequestData(undefined)
        fetch(initialPagination)
        setOpenRegistrationModal(false)
    }

    const onOpenCreateModal = () => {
        setOpenRegistrationModal(true)
        setRequestData(new ProductCollectionRequest())
        setTimeout(() => form.resetFields(), 0)
    }

    const onOpenModalUpdate = (data: any) => {
        setRequestData(data)
        setOpenRegistrationModal(true)
        setTimeout(() => form.resetFields(), 0)
    }

    const onClickTableChange = (pagination: Pagination) => fetch(pagination)

    const columns = useColumns(
        onOpenModalView,
        onOpenModalUpdate,
        onClickTableChange,
        tableData.data?.map((m: any) => m.id) || [])

    return (
        <S.TablesWrapper>
            {responseData &&
                <ViewProductCollectionModal
                    id={responseData?.id}
                    onClose={closeModal}/>}

            {openRegistrationModal &&
                <CreateUpdateProductCollectionModal
                    onClose={closeModal}
                    id={requestData?.id}/>}

            <S.Card id="basic-table" padding="1.25rem 1.25rem 0">
                <S.WrapperRow style={{marginBottom: 0}} justify="space-between">
                    <S.Title>{t('menus.productCollection')}</S.Title>
                </S.WrapperRow>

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
                        <BaseButtonsForm.Item style={{marginBottom: 0}}>
                            <BaseButton style={{backgroundColor: '#01509a'}} type="primary"
                                        onClick={onOpenCreateModal}>
                                {t('buttons.add')}
                            </BaseButton>
                        </BaseButtonsForm.Item>
                    </Space>
                </div>

                <Table
                    columns={columns}
                    dataSource={tableData.data}
                    pagination={tableData.pagination}
                    loading={tableData.loading}
                    onChange={onClickTableChange}
                    scroll={{x: 800}}
                    bordered
                    rowKey="id"
                />
            </S.Card>
        </S.TablesWrapper>
    )
}
