import { BaseCol } from '@app/components/common/BaseCol'
import { BaseRow } from '@app/components/common/BaseRow'
import React from 'react'
import * as S from '../Header.styles'
import { ProfileDropdown } from '../components/profileDropdown/ProfileDropdown/ProfileDropdown'

interface MobileHeaderProps {
    toggleSider: () => void
    isSiderOpened: boolean
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ toggleSider, isSiderOpened }) => {
    return (
        <BaseRow
            style={{ height: '64px', display: 'flex', alignItems: 'center' }}
            justify="space-between"
            align="middle"
        >
            <BaseCol>
                <ProfileDropdown />
            </BaseCol>

            <S.BurgerCol>
                <S.MobileBurger onClick={toggleSider} isCross={isSiderOpened} />
            </S.BurgerCol>
        </BaseRow>
    )
}
