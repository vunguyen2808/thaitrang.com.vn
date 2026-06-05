import { BaseCard } from '@app/components/common/BaseCard/BaseCard';

interface DataRow {
  id: string;
  fromDatasetId: string;
  transform: {
    type: string;
    config: { and: [{ dimension: string; gte: number }, { dimension: string; '=': string }] };
  };
}

interface SeriesRow {
  type: string;
  datasetId: string;
  showSymbol: boolean;
  name: string;
  endLabel: {
    show: boolean;
    formatter: (params: { value: string }) => string;
    color?: string;
  };
  labelLayout: {
    moveOverlap: string;
  };
  emphasis: {
    focus: string;
  };
  encode: {
    x: string;
    y: string;
    label: [string, string];
    itemName: string;
    tooltip: [string];
  };
}

const dataYear = [
  {
    id: 1,
    year: 2023,
  },
  {
    id: 2,
    year: 2024,
  },
  {
    id: 3,
    year: 2025,
  },
  {
    id: 4,
    year: 2026,
  },
]


const convertData = (data: any[]) => {
//   const convertedData: any[][] = [];

//   data?.forEach((item: { cardIntegrityResult: any; field: string; cardLegitimacyResult: any; faceCompareResult: any; faceLivenessResult: any; }) => {
//     convertedData.push([item.cardIntegrityResult, "INTEGRITY", Number(item.field)]);
//     convertedData.push([item.cardLegitimacyResult, "LEGITIMACY", Number(item.field)]);
//     convertedData.push([item.faceCompareResult, "FACE_COMPARE", Number(item.field)]);
//     convertedData.push([item.faceLivenessResult, "FACE_LIVENESS", Number(item.field)]);
//     // convertedData.push([item.faceLivenessResult, "DATA_EXTRACTION", Number(item.field)]);
//     // convertedData.push([item.faceLivenessResult, "USER", Number(item.field)]);
//   });

//   const dataHeader = ["Amount", "Type", "Time"]
//   const dataHeader1 = [0, "INTEGRITY", 0];
//   const dataHeader2 = [0, "LEGITIMACY", 0];
//   // const dataHeader3 = [0, "DATA_EXTRACTION", 0];
//   const dataHeader4 = [0, "FACE_COMPARE", 0];
//   const dataHeader5 = [0, "FACE_LIVENESS", 0];
//   // const dataHeader6 = [0, "USER", 0]
//   const dataDisplay = [dataHeader, dataHeader1, dataHeader2, dataHeader4, dataHeader5, ...convertedData];

//   return dataDisplay;
// };



// export const LineRaceChart: React.FC = () => {
//   const { t } = useTranslation();

//   const dataTime = [
//     {
//       id: 1,
//       label: `${t('date.DAY')}`,
//     },
//     {
//       id: 2,
//       label: `${t('date.WEEK')}`,
//     },
//     {
//       id: 3,
//       label: `${t('date.MONTH')}`,
//     },
//     {
//       id: 4,
//       label:  `${t('date.YEAR')}`
//     },
//   ]
  
//   const [data, setData] = useState<any>([]);
//   const [dataInit, setDataInit] = useState<any>([]);
//   const [series, setSeries] = useState<SeriesRow[]>([]);
//   const rawData = JSON.parse(JSON.stringify(Data));
//   const { isMounted } = useMounted()
//   const [accountId, setAccountId] = useState<any>()
//   const [dataTimeSelect, setDataTimeSelect] = useState<any>(3)
//   const [dataYearSelect, setDataYearSelect] = useState<any>(new Date().getFullYear())
//   const [dataAccountSelect, setDataAccountSelect] = useState<any>(0)

  

//   useEffect(() => {
//     if (isMounted.current) {
//       findAllAccount().then((res: any) => {
//         if (isMounted.current) {
//           setAccountId(res?.response)
//         }
//       })
//     }
//   }, [isMounted])

//   const handleSelectAccount = (value: any) => {
//     setDataAccountSelect(value)
//   }

//   const handleSelectYear = (value: any) => {
//     setDataYearSelect(value)
//   }

//   const handleSelect = (value: any) => {
//     setDataTimeSelect(value)
//   }

//   const fetchData = async (fetchFunction: any, accountSelect?: any) => {
//     try {
//       const response = await fetchFunction(accountSelect);
//       setDataInit(convertData(response?.response));
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       switch (dataTimeSelect) {
//         case 4:
//           return dataAccountSelect !== 0 ? fetchData(getDataDashboardYear, dataAccountSelect) : fetchData(getDataDashboardYearNoAccount, dataYearSelect);

//         case 3:
//           return dataAccountSelect !== 0 ? fetchData(getDataDashboardMonth, dataAccountSelect) : fetchData(getDataDashboardMonthNoAccount);

//         case 2:
//           return dataAccountSelect !== 0 ? fetchData(getDataDashboardWeek, dataAccountSelect) : fetchData(getDataDashboardWeekNoAccount);

//         case 1:
//           return dataAccountSelect !== 0 ? fetchData(getDataDashboardDay, dataAccountSelect) : fetchData(getDataDashboardDayNoAccount);

//         default:
//           return;
//       }
//     };

//     if (isMounted.current) {
//       fetchDashboardData();
//     }
//   }, [dataTimeSelect, dataAccountSelect, isMounted])


//   const theme = useAppSelector((state) => state.theme.theme);

//   const runAnimation = useCallback(() => {
//     const types: string[] = ["INTEGRITY", "LEGITIMACY", "FACE_COMPARE", "FACE_LIVENESS"]

//     const datasetWithFilters: DataRow[] = [];
//     const seriesList: SeriesRow[] = [];

//     types.forEach((type_) => {
//       const datasetId = `dataset_${type_}`;

//       datasetWithFilters.push({
//         id: datasetId,
//         fromDatasetId: 'dataset_raw',
//         transform: {
//           type: 'filter',
//           config: {
//             and: [
//               { dimension: 'Time', gte: 0 },
//               { dimension: 'Type', '=': type_ },
//             ],
//           },
//         },
//       });
//       seriesList.push({
//         type: 'line',
//         datasetId: datasetId,
//         showSymbol: true,
//         name: type_,
//         endLabel: {
//           show: true,
//           formatter: (params) => `${t(`type.${params.value[1]}`)}: ${params.value[0]}`,
//           color: themeObject[theme].textMain,
//         },
//         labelLayout: {
//           moveOverlap: 'shiftY',
//         },
//         emphasis: {
//           focus: 'series',
//         },
//         encode: {
//           x: 'Time',
//           y: 'Amount',
//           label: ['Type', 'Amount'],
//           itemName: 'Time',
//           tooltip: ['Amount'],
//         },
//       });
//     });
//     setData(datasetWithFilters);
//     setSeries(seriesList);
//   }, [theme]);

//   useEffect(() => {
//     setTimeout(() => {
//       runAnimation();
//     }, 200);
//   }, [runAnimation]);

//   const option = {
//     animationDuration: 5000,
//     dataset: [
//       {
//         id: 'dataset_raw',
//         source: dataInit.length > 0 ? dataInit : rawData,
//       },
//       ...data,
//     ],
//     tooltip: {
//       order: 'valueDesc',
//       trigger: 'axis',
//     },
//     xAxis: {
//       name: dataTimeSelect === 'YEAR' ? 'Tháng' : dataTimeSelect === 'MONTH' ? 'Ngày' : dataTimeSelect === 'WEEK' ? 'Thứ' : 'Giờ',
//       nameLocation: 'middle',
//     },
//     yAxis: {
//       name: 'Lượt',
//     },
//     grid: {
//       left: 65,
//       right: 185,
//       top: 50,
//       bottom: 30,
//     },
//     series: series,
//   };

  return (
    <BaseCard padding="0 0 1.875rem">
      {/* <div className='flex w-full justify-between'>
        <span />
        <div className='w-2/3 flex items-center gap-4 justify-end'>
          <BaseSelect className='w-1/4' defaultValue={3} onChange={handleSelect}>
            {dataTime?.map((item: any) => (
              <Option key={item.id} value={item.id}>
                {item.label}
              </Option>
            ))}
          </BaseSelect>

          {dataTimeSelect == 4 && <BaseSelect className='w-1/4' defaultValue={new Date().getFullYear()} onChange={handleSelectYear}>
            {dataYear?.map((item: any) => (
              <Option key={item.id} value={item.year}>
                {item.year}
              </Option>
            ))}
          </BaseSelect>}

          <BaseSelect className='w-1/4' defaultValue={dataAccountSelect} onChange={handleSelectAccount}>
            <Option value={0}>{t('common.viewAll')}</Option>
            {accountId?.map((item: any) => (
              <Option key={item.id} value={item.id}>
                {item.email ? item.email : item.login}
              </Option>
            ))}
          </BaseSelect>
        </div>

      </div>
      <BaseChart option={option} height="24rem" /> */}
    </BaseCard>
  );
};
