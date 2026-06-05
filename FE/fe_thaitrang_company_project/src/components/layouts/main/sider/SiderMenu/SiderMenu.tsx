import React from 'react'
import {useTranslation} from 'react-i18next'
import {Link, useLocation} from 'react-router-dom'
import {sidebarNavigation, SidebarNavigationItem} from '../sidebarNavigation'
import * as S from './SiderMenu.styles'

interface SiderContentProps {
    setCollapsed: (isCollapsed: boolean) => void,
    mobileOnly: boolean
}

const sidebarNavFlat = sidebarNavigation.reduce(
    (result: SidebarNavigationItem[], current) =>
        result.concat(current.children && current.children.length > 0 ? current.children : current),
    [],
)

const SiderMenu: React.FC<SiderContentProps> = ({setCollapsed}) => {
    const {t} = useTranslation()
    const location = useLocation()
    const currentMenuItem = sidebarNavFlat.find(({url}) => url === location.pathname)
    const defaultSelectedKeys = currentMenuItem ? [currentMenuItem.key] : []
    const openedSubmenu = sidebarNavigation.find(({children}) =>
        children?.some(({url}) => url === location.pathname)
    )
    const defaultOpenKeys = openedSubmenu ? [openedSubmenu.key] : []
    const allOpenKeys = sidebarNavigation
        .filter((nav) => nav.children?.length)
        .map((nav) => nav.key);

    return (
        <div style={{height: 'calc(100vh - 90px)'}} className='relative'>
            <S.Menu
                mode="inline"
                openKeys={allOpenKeys}
                defaultOpenKeys={defaultOpenKeys}
                defaultSelectedKeys={defaultSelectedKeys}
                onClick={() => setCollapsed(true)}
                items={sidebarNavigation.map((nav) => {
                    const isSubMenu = nav.children?.length;

                    return {
                        key: nav.key,
                        title: t(nav.title),
                        label: isSubMenu ? t(nav.title) : <Link to={nav.url || ''}>{t(nav.title)}</Link>,
                        icon: <span style={{ color: '#1890ff' }}>{nav.icon}</span>,
                        children:
                            isSubMenu &&
                            nav.children &&
                            nav.children.map((childNav) => ({
                                key: childNav.key,
                                label: <Link to={childNav.url || ''}>{t(childNav.title)}</Link>,
                                title: t(childNav.title),
                            })),
                    };
                })}
            />
            <p className='text-gray-400 text-xs italic absolute bottom-6 left-4'>
                {t('common.version')}: {localStorage.getItem('version')}
            </p>
        </div>
    )
}

export default SiderMenu
