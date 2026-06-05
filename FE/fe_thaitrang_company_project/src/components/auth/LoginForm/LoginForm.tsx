import logoDetail from '@app/assets/logo.png'
import {BaseForm} from '@app/components/common/BaseForm'
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles'
import {LoginRequest} from '@app/domain/AuthModel'
import {useAppDispatch} from '@app/hooks/reduxHooks'
import {doLogin} from '@app/store/slices/authSlice'
import {Checkbox} from 'antd'
import React, {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useNavigate} from 'react-router-dom'
import * as S from './LoginForm.styles'
import {getServerVersion} from "@app/api/global.api";
import {setVersion} from "@app/store/slices/partnerSlice";

export const LoginForm: React.FC = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const {t} = useTranslation()
    const [isLoading, setLoading] = useState(false)


    const handleSubmit = async (values: LoginRequest) => {
        try {
            setLoading(true);
            const res = await dispatch(doLogin(values)).unwrap();
            if (res) {
                getServerVersion().then((res: any) => {
                    if (res) {
                        dispatch(setVersion(res.response))
                    }
                })
                navigate('/')
            } else {
                navigate('/auth/login')
            }
        } catch (error) {
            console.error('An error occurred during login:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Auth.FormWrapper style={{
            border: "1px solid #E0E0E0", borderRadius: 20, padding: "30px 40px", maxWidth: 500,
            margin: "auto", background: "#FFFFFF", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        }}>
            <div className='flex items-center w-full mx-auto gap-5 justify-center mb-4'>
                <img
                    src={logoDetail}
                    alt="CIC"
                    width={80}
                />
                <div className='flex items-start flex-col'>
                    <p style={{color: "#01509a"}} className='text-4xl font-bold'>THAI TRANG</p>
                    <p style={{color: "#01509a"}} className='text-xl'>Company</p>
                </div>
            </div>
            <BaseForm
                layout="vertical"
                onFinish={handleSubmit}
                requiredMark="optional"
                initialValues={new LoginRequest()}
            >
                <Auth.FormTitle>{t('common.login')}</Auth.FormTitle>
                <S.LoginDescription>{t('login.loginInfo')}</S.LoginDescription>

                <Auth.FormItem
                    name="login"
                    label={<span style={{fontWeight: 500, color: "#555555"}}>{t('common.username')}</span>}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    <Auth.FormInput placeholder={t('common.username')}
                                    style={{borderRadius: 8, padding: "10px 15px", border: "1px solid #CCCCCC"}}/>
                </Auth.FormItem>

                <Auth.FormItem
                    name="password"
                    label={<span style={{fontWeight: 500, color: "#555555"}}>{t('common.password')}</span>}
                    rules={[{required: true, message: t('common.requiredField')}]}
                >
                    <Auth.FormInputPassword placeholder={t('common.password')} minLength={8} maxLength={32}
                                            style={{
                                                borderRadius: 8,
                                                padding: "10px 15px",
                                                border: "1px solid #CCCCCC"
                                            }}/>
                </Auth.FormItem>

                <Auth.ActionsWrapper>
                    <BaseForm.Item name="remember" valuePropName="checked" noStyle>
                        <Checkbox>{t('login.rememberMe')}</Checkbox>
                    </BaseForm.Item>
                </Auth.ActionsWrapper>

                <BaseForm.Item noStyle>
                    <Auth.SubmitButton type="primary" htmlType="submit" loading={isLoading}>
                        {t('common.login')}
                    </Auth.SubmitButton>
                </BaseForm.Item>
            </BaseForm>
        </Auth.FormWrapper>
    )
}
