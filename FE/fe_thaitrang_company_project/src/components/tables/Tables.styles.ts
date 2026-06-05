import { BaseCard as CommonCard } from '@app/components/common/BaseCard/BaseCard'
import { BaseRow } from '@app/components/common/BaseRow'
import { FormTitle } from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import { media } from '@app/styles/themes/constants'
import styled from 'styled-components'

export const TablesWrapper = styled.div`
    margin-top: 0;
`
export const SwitchContainer = styled.div`
    display: flex;
    justify-content: space-between;
`

export const Card = styled(CommonCard)`
    margin-bottom: 2rem;
`

export const WrapperRow = styled(BaseRow)`
    margin-bottom: 1.5rem;

    @media only screen and ${media.xl} {
        margin-bottom: 1.225rem;
    }
`
export const Title = styled(FormTitle)`
    margin-bottom: 1.225rem;
`
