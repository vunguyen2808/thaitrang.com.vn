import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseSpace} from '@app/components/common/BaseSpace'
import DateFormat from '@app/components/common/DateFormat'
import {useIndexColumn} from '@app/components/tables/Columns'
import {SearchTable} from '@app/components/tables/SearchTable'
import {ColumnsType} from 'antd/es/table'
import {useTranslation} from 'react-i18next'
import {onConfirm} from "@app/controllers/modalController";
import {initialPagination, Pagination} from "@app/interfaces/table";
import {deletePurchase} from "@app/api/admin.api";
import {PurchaseResponse, PurchaseStatusEnum} from "@app/domain/PurchaseModel";

export const useColumns = (
    onOpenModalView: (record: PurchaseResponse) => void,
    onOpenModalUpdate: (record: PurchaseResponse) => void,
    onFetch: (pagination: Pagination) => void,
    ids: string[],
): ColumnsType<PurchaseResponse> => {
    const {t} = useTranslation()

    const onClickDelete = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deletePurchase(id)
            onFetch(initialPagination)
        })
    }

    return [
        useIndexColumn(ids),
        {
            title: t('common.customerName'),
            dataIndex: 'customerName',
            width: '25%',
            ...SearchTable('customerName'),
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
            title: t('common.customerEmail'),
            dataIndex: 'customerEmail',
            width: '25%',
            ...SearchTable('customerEmail'),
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
            title: t('common.customerPhone'),
            dataIndex: 'customerPhone',
            width: '8%',
            ...SearchTable('customerPhone'),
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
            title: t('common.status'),
            dataIndex: 'status',
            width: '12%',
            filters: [
                {text: t(`status.${PurchaseStatusEnum.PENDING}`), value: PurchaseStatusEnum.PENDING},
                {text: t(`status.${PurchaseStatusEnum.PROCESSING}`), value: PurchaseStatusEnum.PROCESSING},
                {text: t(`status.${PurchaseStatusEnum.CONFIRM}`), value: PurchaseStatusEnum.CONFIRM},
                {text: t(`status.${PurchaseStatusEnum.SUCCESS}`), value: PurchaseStatusEnum.SUCCESS},
                {text: t(`status.${PurchaseStatusEnum.CANCEL}`), value: PurchaseStatusEnum.CANCEL},
            ],
            onFilter: (value, record) => record.status === value,
            render: (text: PurchaseStatusEnum) => (
                <p
                    style={{width:'fit-content'}}
                    className={`px-3 py-1 rounded-xl border text-sm font-semibold ${
                        text === PurchaseStatusEnum.PENDING
                            ? 'bg-gray-200 text-gray-600 border-gray-400'
                            : text === PurchaseStatusEnum.PROCESSING
                                ? 'bg-yellow-200 text-yellow-700 border-yellow-500'
                                : text === PurchaseStatusEnum.CONFIRM
                                    ? 'bg-green-200 text-green-700 border-green-500'
                                    : text === PurchaseStatusEnum.SUCCESS
                                        ? 'bg-blue-200 text-blue-700 border-blue-500'
                                        : 'bg-red-200 text-red-700 border-red-500'
                    }`}
                >
                    {t(`status.${text}`)}
                </p>
            ),
        },
        {
            title: t('date.created'),
            dataIndex: 'createdDate',
            width: '15%',
            sorter: (a: PurchaseResponse, b: PurchaseResponse) =>
                new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
            render: (text: string) => <DateFormat date={text} isTime/>,
        },
        {
            title: t('tables.details'),
            dataIndex: 'actions',
            render: (text: string, record: PurchaseResponse) => (
                <BaseSpace>
                    <BaseButton size="small" type="default" onClick={() => onOpenModalView(record)}>
                        {t('buttons.view')}
                    </BaseButton>
                    <BaseButton size="small" type="primary" ghost onClick={() => onOpenModalUpdate(record)}>
                        {t('buttons.update')}
                    </BaseButton>
                    <BaseButton size="small" type="default" danger onClick={() => onClickDelete(record.id)}>
                        {t('buttons.delete')}
                    </BaseButton>
                </BaseSpace>
            ),
        },
    ]
}
