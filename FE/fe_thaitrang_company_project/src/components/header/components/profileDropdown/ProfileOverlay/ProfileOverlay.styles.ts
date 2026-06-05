import { BaseTypography } from '@app/components/common/BaseTypography'
import { media } from '@app/styles/themes/constants'
import styled from 'styled-components'

export const Text = styled(BaseTypography.Text)`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 50px;
    font-size: 0.875rem;
    font-weight: 600;

    & > a {
        display: block;
    }

    @media only screen and ${media.md} {
        font-size: 1rem;
    }
`
