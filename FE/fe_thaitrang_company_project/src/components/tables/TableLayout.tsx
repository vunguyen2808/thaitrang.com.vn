import {BaseButton} from '@app/components/common/BaseButton/BaseButton'
import {Authority} from '@app/domain/AuthModel'
import {TableLayoutProps} from '@app/interfaces/table'
import {Select, Table} from 'antd'
import dayjs from 'dayjs'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {BaseButtonsForm} from '../common/BaseButtonsForm'
import {DayjsDatePicker} from '../common/pickers/DayjsDatePicker'
import * as S from './Tables.styles'

const {Option} = Select

const TableLayout: React.FC<TableLayoutProps> = ({
                                                     title,
                                                     columns,
                                                     tableData,
                                                     showButtonCreate,
                                                     showButtonClose,
                                                     fromDate,
                                                     toDate,
                                                     onChange,
                                                     onOpenModal,
                                                     handleSelect,
                                                     handleSelectServer,
                                                     changeRange,
                                                     onClose,
                                                     accountId,
                                                     serverId,
                                                     only
                                                 }) => {
    const {t} = useTranslation()

    return (
        <S.Card id="basic-table" padding="1.25rem 1.25rem 0">
            <div className='flex items-start flex-col mb-3'>
                <S.Title>{title}</S.Title>
                <S.WrapperRow className='w-full' justify={accountId || serverId ? 'space-between' : 'end'}>
                    {accountId && !only &&
                        <Select className='w-1/5' defaultValue={0} onChange={handleSelect}>
                            <Option value={0}>{t('common.viewAll')}</Option>
                            {accountId?.filter((e: any) => e.role === Authority.ADMIN)?.map((item: any) => (
                                <Option key={item.id} value={item.id}>
                                    {item.login}
                                </Option>
                            ))}
                        </Select>
                    }

                    {accountId?.length > 0 && only &&
                        <Select className='w-1/5' defaultValue={0} onChange={handleSelect}>
                            <Option value={0}>{t('buttons.default')}</Option>

                            {accountId?.map((item: any) => (
                                <Option key={item.id} value={item.id}>
                                    {item.login}
                                </Option>
                            ))}
                        </Select>}

                    {serverId?.length > 0 &&
                        <Select className='w-1/5' defaultValue={0} onChange={handleSelectServer}>
                            <Option value={0}>{t('common.viewAll')}</Option>
                            {serverId?.map((item: any) => (
                                <Option key={item.id} value={item.id}>
                                    {item.login}
                                </Option>
                            ))}
                        </Select>
                    }

                    <div className='flex items-center gap-4 justify-end'>
                        {toDate && fromDate && <BaseButtonsForm.Item style={{marginBottom: 0}}>
                            <DayjsDatePicker.RangePicker
                                allowClear={false}
                                value={[dayjs(fromDate, 'DD-MM-YYYY'), dayjs(toDate, 'DD-MM-YYYY')]}
                                format="DD-MM-YYYY"
                                onChange={changeRange}
                            />
                        </BaseButtonsForm.Item>}
                        {showButtonClose &&
                            <BaseButton size="small" type="default" danger onClick={onClose}>
                                {t('buttons.close')}
                            </BaseButton>}
                        {showButtonCreate && (
                            <BaseButton style={{backgroundColor: '#01509a'}} type="primary" onClick={onOpenModal}>
                                {t('buttons.add')}
                            </BaseButton>
                        )}
                    </div>
                </S.WrapperRow>
            </div>
            <Table
                columns={columns}
                dataSource={tableData.data || []}
                pagination={tableData.pagination}
                loading={tableData.loading}
                onChange={onChange}
                scroll={{x: 800}}
                bordered
                rowKey="id"
            />
        </S.Card>
    )
}

export default TableLayout
