import {useTranslation} from "react-i18next";
import {ColumnType} from "antd/es/table";
import {StatusEnum} from "@app/domain/Enum";

export const useIndexColumn = (
    ids: string[],
): {
    title: string
    dataIndex: string
    key: string
    width?: string
    render: (text: string, record: { id: string }, index: number, width?: string) => number
} => {
    return {
        title: '#',
        dataIndex: 'index',
        key: 'index',
        width: '3%',
        render: (text: string, record: { id: string }, index: number) => {
            try {
                if (ids[0] !== undefined) {
                    const i = ids.findIndex((id) => id === record.id)
                    return i + 1
                } else {
                    return index + 1
                }
            } catch (error) {
                return index + 1
            }
        },
    }
}

export const useStatusColumnHeader = (values: StatusEnum[]): ColumnType<any> => {
    const {t} = useTranslation()
    return {
        title: t('common.status'),
        dataIndex: 'status',
        filterMode: 'menu',
        filters: [
            {
                text: t('common.status'),
                value: 'status',
                children: values.map((value) => ({
                    text: t(`status.${value}`),
                    value: value.toString(),
                })),
            },
        ],
        width: '10%',
        onFilter: (value: any, record: any) => record.status === value,
    }
}
