import {BaseCard} from '@app/components/common/BaseCard/BaseCard';
import {BaseSelect, Option} from '@app/components/common/BaseSelect/BaseSelect';
import {BaseChart} from '@app/components/common/charts/BaseChart';
import * as S from '@app/components/tables/Tables.styles';
import {useAppSelector} from '@app/hooks/reduxHooks';
import {useMounted} from '@app/hooks/useMounted';
import {themeObject} from '@app/styles/themes/themeVariables';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ReportInfo} from "@app/domain/ReportModel";

const dataYear = [
    {
        id: 1,
        year: 2024,
    },
    {
        id: 2,
        year: 2025,
    },
    {
        id: 3,
        year: 2026,
    },
    {
        id: 4,
        year: 2027,
    },
]

export const BarAnimationDelayChart: React.FC = () => {
    const {t} = useTranslation();
    const theme = useAppSelector((state) => state.theme.theme);

    const dataTime = [
        {
            id: 1,
            label: `${t('date.DAY')}`,
        },
        {
            id: 2,
            label: `${t('date.WEEK')}`,
        },
        {
            id: 3,
            label: `${t('date.MONTH')}`,
        },
        {
            id: 4,
            label: `${t('date.YEAR')}`
        },
    ]

    const [data, setData] = useState<{
        data0?: number[];
        data1?: number[];
        data2: number[];
        data3: number[];
        xAxisData: string[]
    }>({
        data0: [],
        data1: [],
        data2: [],
        data3: [],
        xAxisData: [],
    });

    const [dataInit, setDataInit] = useState<any>([]);
    const {isMounted} = useMounted()
    const [dataTimeSelect, setDataTimeSelect] = useState<any>(3)
    const [dataYearSelect, setDataYearSelect] = useState<any>(new Date().getFullYear())

    useEffect(() => {
        if (isMounted) {
        }
    }, [isMounted])

    const handleSelect = (value: any) => {
        setDataTimeSelect(value)
    }

    const handleSelectYear = (value: any) => {
        setDataYearSelect(value)
    }

    const fetchData = async (fetchFunction: any, dataYearSelect?: any) => {
        try {
            const response = await fetchFunction(dataYearSelect);
            setDataInit(response?.response);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            /*switch (dataTimeSelect) {
                case 4:
                    return fetchData(dataYearSelect);

                case 3:
                    return fetchData();

                case 2:
                    return fetchData();

                case 1:
                    return fetchData();

                default:
                    return;
            }*/
        };

        if (isMounted.current) {
            fetchDashboardData();
        }
    }, [dataTimeSelect, dataYearSelect, isMounted])

    useEffect(() => {
        const xAxisData: string[] = [];
        const data0: number[] = [];
        const data1: number[] = [];
        const data2: number[] = [];
        const data3: number[] = [];

        setTimeout(() => {
            dataInit?.forEach((item: ReportInfo) => {
                data0.push(item.data || 0);
                if (dataTimeSelect !== 2) {
                    xAxisData.push(String(parseInt(item.field) || 0));
                } else {
                    xAxisData.push(String(`${t(`week.${item.field}`)}`));
                }
            });
            setData({data0, data1, data2, data3, xAxisData});
        }, 200);
    }, [dataInit, dataTimeSelect, t]);

    const option = {
        legend: {
            data: [],
            left: 40,
            top: 0,
            textStyle: {
                color: themeObject[theme].textMain,
            },
        },
        grid: {
            left: 40,
            right: 100,
            bottom: 0,
            top: 70,
            containLabel: true,
        },
        tooltip: {},
        xAxis: {
            name: dataTimeSelect === 4 ? `${t('date.month')}` : dataTimeSelect === 3 ? `${t('date.day')}` : dataTimeSelect === 2 ? `${t('date.firstDay')}` : `${t('date.hours')}`,
            nameTextStyle: {
                padding: [0, 0],
                align: 'bottom',
            },
            data: data.xAxisData,
            splitLine: {
                show: true,
            },
        },
        yAxis: {
            splitLine: {
                show: true,
            },
            name: t('tables.amount'),
            nameTextStyle: {
                padding: [0, 10],
                align: 'left',
            },
        },
        series: [
            {
                name: t('status.GROOMS_FAMILY'),
                type: 'bar',
                data: data.data2 || [],
                color: themeObject[theme].chartColor1,
                emphasis: {
                    focus: 'series',
                },
                animationDelay: (idx: number) => idx * 10 + 100,
            },
            {
                name: t('status.BRIDES_FAMILY'),
                type: 'bar',
                data: data.data1 || [],
                color: themeObject[theme].chartColor2,
                emphasis: {
                    focus: 'series',
                },
                animationDelay: (idx: number) => idx * 10,
            },
        ],
        animationEasing: 'elasticOut',
    };

    return (
        <BaseCard padding="0 0 1.875rem">
            <S.WrapperRow className='pt-5 pl-5' justify="space-between">
                <S.Title>{t('common.bar')}</S.Title>
            </S.WrapperRow>

            <div className='flex w-full justify-between px-5 pb-4'>
                <span/>
                <div className='w-2/3 flex items-center gap-4 justify-end'>
                    <BaseSelect className='w-1/4' defaultValue={3} onChange={handleSelect}>
                        {dataTime?.map((item: any) => (
                            <Option key={item.id} value={item.id}>
                                {item.label}
                            </Option>
                        ))}
                    </BaseSelect>

                    {dataTimeSelect == 4 && <BaseSelect className='w-1/4' defaultValue={new Date().getFullYear()}
                                                        onChange={handleSelectYear}>
                        {dataYear?.map((item: any) => (
                            <Option key={item.id} value={item.year}>
                                {item.year}
                            </Option>
                        ))}
                    </BaseSelect>}
                </div>
            </div>

            <BaseChart option={option}/>
        </BaseCard>
    )
}
