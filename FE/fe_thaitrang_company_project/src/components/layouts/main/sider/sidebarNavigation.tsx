import {AppstoreAddOutlined, InboxOutlined, LinkOutlined, MenuOutlined, ShoppingCartOutlined} from '@ant-design/icons'
import {Authority} from '@app/domain/AuthModel'
import React from 'react'

export interface SidebarNavigationItem {
    title: string
    key: string
    url?: string
    type?: number
    children?: SidebarNavigationItem[]
    icon?: React.ReactNode
    roles: Authority[] | any
}

export const sidebarNavigation: SidebarNavigationItem[] = [
    {
        title: 'menus.dashboard',
        key: 'dashboard',
        url: 'web',
        type: 1,
        icon: <MenuOutlined/>,
        roles: [Authority.ADMIN],
    },
    {
        title: 'menus.interfaceConfig',
        key: 'bannerFile',
        url: 'web/banner-file',
        type: 2,
        icon: <AppstoreAddOutlined/>,
        roles: [Authority.ADMIN],
    },
    {
        title: 'menus.newsFeed',
        key: 'newsFeed',
        icon: <LinkOutlined/>,
        type: 3,
        roles: [Authority.ADMIN],
        children: [
            {
                title: 'menus.category',
                key: 'postCategory',
                url: '/web/post-category',
                roles: [Authority.ADMIN],
            },
            {
                title: 'menus.post',
                key: 'post',
                url: '/web/post',
                roles: [Authority.ADMIN],
            },
        ],
    },
    {
        title: 'menus.shop',
        key: 'shop',
        icon: <InboxOutlined/>,
        type: 4,
        roles: [Authority.ADMIN],
        children: [
            {
                title: 'menus.collection',
                key: 'productCollection',
                url: '/web/product-collection',
                roles: [Authority.ADMIN],
            },
            {
                title: 'menus.category',
                key: 'productCategory',
                url: '/web/product-category',
                roles: [Authority.ADMIN],
            },
            {
                title: 'menus.subcategory',
                key: 'productSubCategory',
                url: '/web/product-sub-category',
                roles: [Authority.ADMIN],
            },
            {
                title: 'menus.product',
                key: 'product',
                url: '/web/product',
                roles: [Authority.ADMIN],
            },
        ],
    },
    {
        title: 'menus.purchase',
        key: 'purchase',
        url: 'web/purchase',
        type: 9,
        icon: <ShoppingCartOutlined/>,
        roles: [Authority.ADMIN],
    },
]
