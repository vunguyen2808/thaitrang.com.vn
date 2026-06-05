import React from 'react'
import {ButtonProps as AntButtonProps} from 'antd'
import {Severity} from '@app/interfaces/interfaces'
import * as S from './BaseButton.styles'

export interface BaseButtonProps extends AntButtonProps {
    severity?: Severity
    noStyle?: boolean
}

export const BaseButton = React.forwardRef<HTMLElement, BaseButtonProps>(
    ({className, severity, noStyle, children, ...props}, ref: any) => (
        <S.Button ref={ref} className={className} $noStyle={noStyle} {...props} $severity={severity}>
            {children}
        </S.Button>
    ),
)
