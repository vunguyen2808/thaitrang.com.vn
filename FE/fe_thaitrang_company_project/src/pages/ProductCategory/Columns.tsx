import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseSpace} from '@app/components/common/BaseSpace'
import DateFormat from '@app/components/common/DateFormat'
import {useIndexColumn} from '@app/components/tables/Columns'
import {SearchTable} from '@app/components/tables/SearchTable'
import {ColumnsType} from 'antd/es/table'
import {useTranslation} from 'react-i18next'
import {onConfirm} from "@app/controllers/modalController";
import {initialPagination, Pagination} from "@app/interfaces/table";
import {deleteProductCategory} from "@app/api/admin.api";
import {ProductCategoryResponse} from "@app/domain/ProductCategoryModel";

export const useColumns = (
    onOpenModalView: (record: ProductCategoryResponse) => void,
    onOpenModalUpdate: (record: ProductCategoryResponse) => void,
    onFetch: (pagination: Pagination) => void,
    ids: string[],
): ColumnsType<ProductCategoryResponse> => {
    const {t} = useTranslation()

    const onClickDelete = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deleteProductCategory(id)
            onFetch(initialPagination)
        })
    }

    return [
        useIndexColumn(ids),
        {
            title: t('common.nameVI'),
            dataIndex: 'nameVI',
            width: '40%',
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
            width: '40%',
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
            title: t('date.created'),
            dataIndex: 'createdDate',
            width: '15%',
            sorter: (a: ProductCategoryResponse, b: ProductCategoryResponse) =>
                new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
            render: (text: string) => <DateFormat date={text} isTime/>,
        },
        {
            title: t('tables.details'),
            dataIndex: 'actions',
            render: (text: string, record: ProductCategoryResponse) => (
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
