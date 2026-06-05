import {SwitchProps} from 'antd'
import * as S from './BaseSwitch.styles'
import styled from 'styled-components'

export type BaseSwitchProps = SwitchProps

export const BaseSwitch: React.FC<SwitchProps> = (props) => {
    return <S.Switch {...props} />
}

export const SwitchContainer = styled.div`
    display: flex;
    justify-content: space-between;
`
