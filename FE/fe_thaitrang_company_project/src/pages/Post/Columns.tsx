import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {BaseSpace} from '@app/components/common/BaseSpace'
import DateFormat from '@app/components/common/DateFormat'
import {useIndexColumn, useStatusColumnHeader} from '@app/components/tables/Columns'
import {SearchTable} from '@app/components/tables/SearchTable'
import {ColumnsType} from 'antd/es/table'
import {useTranslation} from 'react-i18next'
import {onConfirm} from "@app/controllers/modalController";
import {initialPagination, Pagination} from "@app/interfaces/table";
import {deletePost, updatePostPopular, updatePostStatus} from "@app/api/admin.api";
import {StatusEnum} from "@app/domain/Enum";
import {BaseSwitch, SwitchContainer} from "@app/components/common/BaseSwitch/BaseSwitch";
import {PostResponse} from "@app/domain/PostModel";
import {ExclamationCircleFilled} from "@ant-design/icons";

export const useColumns = (
    onOpenModalView: (record: PostResponse) => void,
    onOpenModalUpdate: (record: PostResponse) => void,
    onFetch: (pagination: Pagination) => void,
    ids: string[],
): ColumnsType<PostResponse> => {
    const {t} = useTranslation()

    const onClickUpdateStatus = (id: string, status: string) => {
        if (status === StatusEnum.ACTIVE) {
            const statusRequest = StatusEnum.INACTIVE
            onConfirm(t('modals.status'), async () => {
                await updatePostStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        } else {
            const statusRequest = StatusEnum.ACTIVE
            onConfirm(t('modals.status'), async () => {
                await updatePostStatus(id, statusRequest)
                onFetch(initialPagination)
            })
        }
    }

    const onClickUpdatePopular = (id: string, popular: boolean) => {
        onConfirm(t('modals.status'), async () => {
            await updatePostPopular(id, !popular)
            onFetch(initialPagination)
        })
    }

    const onClickDelete = (id: string) => {
        onConfirm(t('modals.delete'), async () => {
            await deletePost(id)
            onFetch(initialPagination)
        })
    }

    return [
        useIndexColumn(ids),
        {
            title: t('common.titleVI'),
            dataIndex: 'titleVI',
            width: '30%',
            ...SearchTable('titleVI'),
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
            title: t('common.titleEN'),
            dataIndex: 'titleEN',
            width: '30%',
            ...SearchTable('titleEN'),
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
            width: '11%',
            render: (status: StatusEnum, record: PostResponse) =>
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
            title: t('common.popular'),
            width: '6%',
            render: (popular: boolean, record: PostResponse) => (
                <>
                    <SwitchContainer>
                        <BaseSwitch
                            className='w-16'
                            checkedChildren={t('status.' + StatusEnum.ON)}
                            unCheckedChildren={t('status.' + StatusEnum.OFF)}
                            checked={record?.popular}
                            onChange={() => onClickUpdatePopular(record.id, record.popular)}
                        />
                    </SwitchContainer>
                </>
            ),
        },
        {
            title: t('date.created'),
            dataIndex: 'createdDate',
            width: '15%',
            sorter: (a: PostResponse, b: PostResponse) =>
                new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
            render: (text: string) => <DateFormat date={text} isTime/>,
        },
        {
            title: t('tables.details'),
            dataIndex: 'actions',
            render: (text: string, record: PostResponse) => (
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
