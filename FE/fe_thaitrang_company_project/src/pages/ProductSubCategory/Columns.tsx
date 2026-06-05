import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseSpace} from '@app/components/common/BaseSpace'
import DateFormat from '@app/components/common/DateFormat'
import {useIndexColumn, useStatusColumnHeader} from '@app/components/tables/Columns'
import {SearchTable} from '@app/components/tables/SearchTable'
import {ColumnsType} from 'antd/es/table'
import {useTranslation} from 'react-i18next'
import {onConfirm} from "@app/controllers/modalController";
import {initialPagination, Pagination} from "@app/interfaces/table";
import {deleteProductSubCategory, updateProductSubCategoryStatus} from "@app/api/admin.api";
import {StatusEnum} from "@app/domain/Enum";
import {BaseSwitch, SwitchContainer} from "@app/components/common/BaseSwitch/BaseSwitch";
import {ExclamationCircleFilled} from "@ant-design/icons";
import {ProductSubCategoryResponse} from "@app/domain/ProductSubCategoryModel";

export const useColumns = (
    onOpenModalView: (record: ProductSubCategoryResponse) => void,
    onOpenModalUpdate: (record: ProductSubCategoryResponse) => void,
    onFetch: (pagination: Pagination) => void,
    ids: string[],
): ColumnsType<ProductSubCategoryResponse> => {
    const {t} = useTranslation()

    const onClickUpdateStatus = (id: string, status: string) => {
        if (status === StatusEnum.ACTIVE) {
            const statusRequest = StatusEnum.INACTIVE
            onConfirm(t('modals.status'), async () => {
                await updateProductSubCategoryStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        } else {
            const statusRequest = StatusEnum.ACTIVE
            onConfirm(t('modals.status'), async () => {
                await updateProductSubCategoryStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        }
    }

    const onClickDelete = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deleteProductSubCategory(id)
            onFetch(initialPagination)
        })
    }

    return [
        useIndexColumn(ids),
        {
            title: t('common.nameVI'),
            dataIndex: 'nameVI',
            width: '30%',
            ...SearchTable('nameVI'),
            render: (text: string) => (
                <p className='truncate'
                   style={{
                       maxWidth: '25vw',
                       whiteSpace: 'nowrap',
                       overflow: 'hidden',
                       textOverflow: 'ellipsis'
                   }}
                >
                    {text}
                </p>
            )
        },
        {
            title: t('common.nameEN'),
            dataIndex: 'nameEN',
            width: '30%',
            ...SearchTable('nameEN'),
            render: (text: string) => (
                <p className='truncate'
                   style={{
                       maxWidth: '25vw',
                       whiteSpace: 'nowrap',
                       overflow: 'hidden',
                       textOverflow: 'ellipsis'
                   }}
                >
                    {text}
                </p>
            )
        },
        {
            ...useStatusColumnHeader([StatusEnum.ACTIVE, StatusEnum.INACTIVE, StatusEnum.DISABLE]),
            width: '10%',
            render: (status: StatusEnum, record: ProductSubCategoryResponse) =>
                (
                    <>
                        {status === StatusEnum.DISABLE ? (
                            <p className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-600">
                                <ExclamationCircleFilled className="mr-2 text-red-500"/>
                                {t('status.' + StatusEnum.DISABLE)}
                            </p>
                        ) : (
                            <SwitchContainer>
                                <BaseSwitch
                                    checkedChildren={t('status.' + StatusEnum.ACTIVE)}
                                    unCheckedChildren={t('status.' + StatusEnum.INACTIVE)}
                                    checked={status === StatusEnum.ACTIVE}
                                    onChange={() => onClickUpdateStatus(record.id, record.status)}
                                />
                            </SwitchContainer>
                        )}
                    </>
                ),
        },
        {
            title: t('date.created'),
            dataIndex: 'createdDate',
            width: '15%',
            sorter: (a: ProductSubCategoryResponse, b: ProductSubCategoryResponse) =>
                new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
            render: (text: string) => <DateFormat date={text} isTime/>,
        },
        {
            title: t('tables.details'),
            dataIndex: 'actions',
            render: (text: string, record: ProductSubCategoryResponse) => (
                <BaseSpace>
                    <BaseButton size="small" type="default" onClick={() => onOpenModalView(record)}>
                        {t('buttons.view')}
                    </BaseButton>
                    <BaseButton size="small" type="primary" ghost onClick={() => onOpenModalUpdate(record)}>
                        {t('buttons.update')}
                    </BaseButton>
                    {record?.status === StatusEnum.DISABLE &&
                        <BaseButton size="small" type="default" danger onClick={() => onClickDelete(record.id)}>
                            {t('buttons.delete')}
                        </BaseButton>}
                </BaseSpace>
            ),
        },
    ]
}
