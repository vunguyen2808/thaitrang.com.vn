import { SettingOutlined } from '@ant-design/icons'
import { BaseButton } from '@app/components/common/BaseButton/BaseButton'
import { BasePopover } from '@app/components/common/BasePopover'
import { HeaderActionWrapper } from '@app/components/header/Header.styles'
import React, { useState } from 'react'
import { SettingsOverlay } from './settingsOverlay/SettingsOverlay/SettingsOverlay'

export const SettingsDropdown: React.FC = () => {
    const [isOpened, setOpened] = useState(false)

    return (
        <BasePopover content={<SettingsOverlay />} trigger="click" onOpenChange={setOpened}>
            <HeaderActionWrapper>
                <BaseButton className={`${isOpened ? 'text-white bg-main border-1 border-main hover:text-main hover:bg-white' : 'border-none text-main'}`} icon={<SettingOutlined color='#01509a' style={{ fontSize: 24 }} />} />
            </HeaderActionWrapper>
        </BasePopover>
    )
}
