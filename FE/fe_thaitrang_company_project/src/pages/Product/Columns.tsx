import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseSpace} from '@app/components/common/BaseSpace'
import DateFormat from '@app/components/common/DateFormat'
import {useIndexColumn, useStatusColumnHeader} from '@app/components/tables/Columns'
import {SearchTable} from '@app/components/tables/SearchTable'
import {ColumnsType} from 'antd/es/table'
import {useTranslation} from 'react-i18next'
import {onConfirm} from "@app/controllers/modalController";
import {initialPagination, Pagination} from "@app/interfaces/table";
import {deleteProduct, updateProductNewArrival, updateProductStatus, updateProductTrending} from "@app/api/admin.api";
import {StatusEnum} from "@app/domain/Enum";
import {ExclamationCircleFilled, WarningFilled} from "@ant-design/icons";
import {BaseSwitch, SwitchContainer} from "@app/components/common/BaseSwitch/BaseSwitch";
import {ProductResponse} from "@app/domain/ProductModel";

export const useColumns = (
    onOpenModalView: (record: ProductResponse) => void,
    onOpenModalUpdate: (record: ProductResponse) => void,
    onFetch: (pagination: Pagination) => void,
    ids: string[],
): ColumnsType<ProductResponse> => {
    const {t} = useTranslation()

    const onClickUpdateTrending = (id: string, trending: boolean) => {
        onConfirm(t('modals.status'), async () => {
            await updateProductTrending(id, !trending)
            onFetch(initialPagination)
        })
    }

    const onClickUpdateNewArrival = (id: string, newArrival: boolean) => {
        onConfirm(t('modals.status'), async () => {
            await updateProductNewArrival(id, !newArrival)
            onFetch(initialPagination)
        })
    }

    const onClickUpdateStatus = (id: string, status: string) => {
        if (status === StatusEnum.ACTIVE) {
            const statusRequest = StatusEnum.INACTIVE
            onConfirm(t('modals.status'), async () => {
                await updateProductStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        } else {
            const statusRequest = StatusEnum.ACTIVE
            onConfirm(t('modals.status'), async () => {
                await updateProductStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        }
    }

    const onClickDelete = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deleteProduct(id)
            onFetch(initialPagination)
        })
    }

    return [
        useIndexColumn(ids),
        {
            title: t('common.nameVI'),
            dataIndex: 'nameVI',
            width: '15%',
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
            width: '15%',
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
            title: t('common.price'),
            dataIndex: 'price',
            width: '10%',
            ...SearchTable('price'),
        },
        {
            title: t('common.discount'),
            dataIndex: 'discount',
            width: '10%',
            ...SearchTable('discount'),
        },
        {
            title: t('common.productCategory'),
            width: '12%',
            render: (_: string, record: ProductResponse) => {
                const hasCategory = !!record?.category;
                const bgClass = hasCategory ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-800';
                const title = hasCategory
                    ? `${record.category.nameVI ?? ''} - ${record.category.nameEN ?? ''}`
                    : t('common.none');

                return (
                    <p
                        title={title}
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium max-w-[160px] truncate ${bgClass}`}
                    >
                      <span className="truncate">
                        {hasCategory
                            ? `${record.category.nameVI} - ${record.category.nameEN}`
                            : t('common.none')}
                      </span>
                    </p>
                );
            }
        },
        {
            title: t('common.productCollection'),
            width: '12%',
            render: (_: string, record: ProductResponse) => {
                const hasCollection = !!record?.collection;
                const bgClass = hasCollection ? 'bg-purple-50 text-purple-700' : 'bg-gray-100 text-gray-800';
                const title = hasCollection
                    ? `${record.collection.nameVI ?? ''} - ${record.collection.nameEN ?? ''}`
                    : t('common.none');

                return (
                    <p
                        title={title}
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium max-w-[160px] truncate ${bgClass}`}
                    >
                      <span className="truncate">
                        {hasCollection
                            ? `${record.collection.nameVI} - ${record.collection.nameEN}`
                            : t('common.none')}
                      </span>
                    </p>
                );
            }
        },
        {
            title: t('common.trending'),
            width: '10%',
            render: (trending: boolean, record: ProductResponse) => (
                <>
                    <SwitchContainer>
                        <BaseSwitch
                            className='w-16'
                            checkedChildren={t('status.' + StatusEnum.ON)}
                            unCheckedChildren={t('status.' + StatusEnum.OFF)}
                            checked={record?.trending}
                            onChange={() => onClickUpdateTrending(record.id, record.trending)}
                        />
                    </SwitchContainer>
                </>
            ),
        },
        {
            title: t('common.newArrival'),
            width: '10%',
            render: (newArrival: boolean, record: ProductResponse) => (
                <>
                    <SwitchContainer>
                        <BaseSwitch
                            className='w-20'
                            checkedChildren={t('status.' + StatusEnum.ON)}
                            unCheckedChildren={t('status.' + StatusEnum.OFF)}
                            checked={record?.newArrival}
                            onChange={() => onClickUpdateNewArrival(record.id, record.newArrival)}
                        />
                    </SwitchContainer>
                </>
            ),
        },
        {
            width: '10%',
            ...useStatusColumnHeader([StatusEnum.ACTIVE, StatusEnum.INACTIVE, StatusEnum.DISABLE]),
            render: (status: StatusEnum, record: ProductResponse) =>
                (
                    <>
                        {status === StatusEnum.DISABLE ? (
                            <p className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-600 truncate">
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
            sorter: (a: ProductResponse, b: ProductResponse) =>
                new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
            render: (text: string) => <DateFormat date={text} isTime/>,
        },
        {
            title: t('tables.details'),
            dataIndex: 'actions',
            render: (text: string, record: ProductResponse) => (
                <BaseSpace>
                    <BaseButton size="small" type="default" onClick={() => onOpenModalView(record)}>
                        {t('buttons.view')}
                    </BaseButton>
                    <BaseButton size="small" type="primary" ghost onClick={() => onOpenModalUpdate(record)}>
                        {record?.fileCount === 0 &&
                            <WarningFilled className='text-yellow-500' title={t("common.productNoImage")}/>} {t('buttons.update')}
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
