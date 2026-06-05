import {RightOutlined} from '@ant-design/icons'
import {useAppSelector} from '@app/hooks/reduxHooks'
import logo from '@app/assets/logo.png'
import {useResponsive} from '@app/hooks/useResponsive'
import React from 'react'
import * as S from './MainSider/MainSider.styles'

interface SiderLogoProps {
    isSiderCollapsed: boolean
    toggleSider: () => void
}

export const SiderLogo: React.FC<SiderLogoProps> = ({isSiderCollapsed, toggleSider}) => {
    const {tabletOnly} = useResponsive()

    const theme = useAppSelector((state) => state.theme.theme)

    const img = theme === 'dark' ? logo : logo

    return (
        <S.SiderLogoDiv>
            <S.SiderLogoLink to='/'>
                <img src={img} alt='' width={50}/>
                <S.LogoContainer>
                    <p
                        style={{
                            fontSize: '20px',
                            color: '#01509a',
                            marginLeft: '12px',
                            fontWeight: 'bold',
                            letterSpacing: '5px',
                        }}
                    >
                        ADMIN
                    </p>
                    <p style={{fontSize: '16px', color: '#01509a', marginLeft: '12px'}}>Thai Trang</p>
                </S.LogoContainer>
            </S.SiderLogoLink>
            {tabletOnly && (
                <S.CollapseButton
                    shape="circle"
                    size="small"
                    $isCollapsed={isSiderCollapsed}
                    icon={<RightOutlined rotate={isSiderCollapsed ? 0 : 180}/>}
                    onClick={toggleSider}
                />
            )}
        </S.SiderLogoDiv>
    )
}
