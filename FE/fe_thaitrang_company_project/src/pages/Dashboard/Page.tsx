import {BarAnimationDelayChart} from '@app/components/charts/BarAnimationDelayChart/BarAnimationDelayChart'
import {BaseCol} from '@app/components/common/BaseCol'
import React from 'react'

const DashboardPage: React.FC = () => {

    return (
        <>
            <BaseCol className='mb-5' id="common.bar" xs={24}>
                <BarAnimationDelayChart/>
            </BaseCol>
        </>
    )
}

export default DashboardPage
