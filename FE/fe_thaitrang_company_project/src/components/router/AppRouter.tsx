import ProfileLayout from '@app/components/profile/ProfileLayout'
import LoginPage from '@app/pages/LoginPage'
import React from 'react'
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom'
import MainLayout from '@app/components/layouts/main/MainLayout/MainLayout'
import RequireAuth from '@app/components/router/RequireAuth'
import {withLoading} from '@app/hocs/withLoading.hoc'
import {PersonalInfo} from "@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/PersonalInfo";

const AuthLayout = React.lazy(() => import('@app/components/layouts/AuthLayout/AuthLayout'))
const Logout = React.lazy(() => import('./Logout'))
const DashboardPage = React.lazy(() => import('@app/pages/Dashboard/Page'))
const PostCategoryPage = React.lazy(() => import('@app/pages/PostCategory/Page'))
const PostPage = React.lazy(() => import('@app/pages/Post/Page'))
const ProductCollectionPage = React.lazy(() => import('@app/pages/ProductCollection/Page'))
const ProductCategoryPage = React.lazy(() => import('@app/pages/ProductCategory/Page'))
const ProductSubCategoryPage = React.lazy(() => import('@app/pages/ProductSubCategory/Page'))
const ProductPage = React.lazy(() => import('@app/pages/Product/Page'))
const PurchasePage = React.lazy(() => import('@app/pages/Purchase/Page'))
const BannerFilePage = React.lazy(() => import('@app/pages/BannerFile/Page'))
const ServerErrorPage = React.lazy(() => import('@app/pages/ServerErrorPage'))
const Error404Page = React.lazy(() => import('@app/pages/Error404Page'))

export const DASHBOARD_PATH = '/'

const AuthLayoutFallback = withLoading(AuthLayout)
const LogoutFallback = withLoading(Logout)
const Dashboard = withLoading(DashboardPage)
const BannerFile = withLoading(BannerFilePage)
const PostCategory = withLoading(PostCategoryPage)
const Post = withLoading(PostPage)
const ProductCollection = withLoading(ProductCollectionPage)
const ProductCategory = withLoading(ProductCategoryPage)
const ProductSubCategory = withLoading(ProductSubCategoryPage)
const Product = withLoading(ProductPage)
const Purchase = withLoading(PurchasePage)
const ServerError = withLoading(ServerErrorPage)
const Error404 = withLoading(Error404Page)

export const AppRouter: React.FC = () => {
    const protectedLayout = (
        <RequireAuth>
            <MainLayout/>
        </RequireAuth>
    )

    return (
        <BrowserRouter>
            <Routes>
                <Route path={DASHBOARD_PATH} element={protectedLayout}>
                    <Route path="/" element={<Navigate to="/web"/>}/>
                    <Route path="web">
                        <Route index element={<Dashboard/>}/>
                        <Route path="banner-file" element={<BannerFile/>}/>
                        <Route path="post-category" element={<PostCategory/>}/>
                        <Route path="post" element={<Post/>}/>
                        <Route path="product-collection" element={<ProductCollection/>}/>
                        <Route path="product-category" element={<ProductCategory/>}/>
                        <Route path="product-sub-category" element={<ProductSubCategory/>}/>
                        <Route path="product" element={<Product/>}/>
                        <Route path="purchase" element={<Purchase/>}/>
                        <Route path="profile" element={<ProfileLayout/>}>
                            <Route path="personal-info" element={<PersonalInfo/>}/>
                        </Route>
                        <Route path="logout" element={<LogoutFallback/>}/>
                        <Route path="404" element={<Error404/>}/>
                        <Route path="server-error" element={<ServerError/>}/>
                    </Route>
                </Route>

                <Route path="/auth" element={<AuthLayoutFallback/>}>
                    <Route path="login" element={<LoginPage/>}/>
                </Route>

                <Route path="server-error" element={<ServerError/>}/>
                <Route path="logout" element={<LogoutFallback/>}/>
            </Routes>
        </BrowserRouter>
    )
}
