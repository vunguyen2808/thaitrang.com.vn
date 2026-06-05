import { ReactComponent as BonesIcon } from '@app/assets/icons/basket.svg'
import { ReactComponent as FatIcon } from '@app/assets/icons/stat.svg'
import { ReactComponent as UserIcon } from '@app/assets/icons/user.svg'
//import { ReactComponent as WaterBalanceIcon } from '@app/assets/icons/water.svg'
import { FC } from 'react'

export type StatisticColor = 'linear-gradient(to right, #ffbf96, #fe7096)' | 'linear-gradient(to right, #90caf9, #047edf 99%)' | 'linear-gradient(to right, #84d9d2, #07cdae)'

interface ConfigStatistic {
    id: number
    name: string
    title: string
    color: StatisticColor
    status: string
    NotStatus: string
    url: string
    Icon: FC
}

export const statistics: ConfigStatistic[] = [
    {
        id: 1,
        name: 'protein',
        title: 'menus.user',
        color: 'linear-gradient(to right, #ffbf96, #fe7096)',
        status: 'Active',
        NotStatus: 'NotActive',
        url: '/user',
        Icon: UserIcon,
    },
    {
        id: 2,
        name: 'fat',
        title: 'menus.licenseKey',
        color: 'linear-gradient(to right, #90caf9, #047edf 99%)',
        status: 'Active',
        NotStatus: 'NotActive',
        url: '/license-key',
        Icon: FatIcon,
    },
    {
        id: 3,
        name: 'bones',
        title: 'menus.service',
        color: 'linear-gradient(to right, #84d9d2, #07cdae)',
        status: 'Success',
        NotStatus: 'Failure',
        url: '/purchase',
        Icon: BonesIcon,
    },
    //{
    //    id: 4,
    //    name: 'water',
    //    title: 'medical-dashboard.water',
    //    color: 'secondary',
    //    status: 'active',
    //    Icon: WaterBalanceIcon,
    //},
]
