import {Authority, LoginResponse, ProfileResponsive} from '@app/domain/AuthModel'

const testAccount: LoginResponse = {
    timestamp: new Date(),
    status: 200,
    response: {
        id: '',
        subject: '',
        issuer: '',
        issuedAt: new Date(),
        expireAt: new Date(),
        clientId: '',
        type: '',
        token: '',
        login: '',
        role: Authority.ADMIN,
        expiresAt: new Date(),
    }
}

export const persistToken = (token: string): void => {
    localStorage.setItem('token', token)
}

export const readToken = (): string | null => {
    return localStorage.getItem('token')
}

export const readLangues = (): string | null => {
    return localStorage.getItem('lng')
}

export const persistAccount = (user: LoginResponse): void => {
    localStorage.setItem('account', JSON.stringify(user))
}

export const persistProfile = (profile: ProfileResponsive): void => {
    localStorage.setItem('profile', JSON.stringify(profile));
}

export const readAccount = (): LoginResponse | null => {
    const accountrStr = localStorage.getItem('account')
    return accountrStr && accountrStr !== 'undefined' ? JSON.parse(accountrStr) : testAccount
}

export const readAuthority = (): Authority | string => {
    const account = readAccount()
    return account ? account.response.role : ''
}

export const persistVersion = (partner: any): void => {
    localStorage.setItem('version', JSON.stringify(partner));
}

export const readVersion = (): any | null => {
    const partnerStr = localStorage.getItem('version')
    return partnerStr && partnerStr !== 'undefined' ? JSON.parse(partnerStr) : {}
}

export const deleteToken = (): void => localStorage.removeItem('token')

export const deleteProfile = (): null => {
    localStorage.removeItem('profile');
    return null;
}

export const deleteAccount = (): void => localStorage.removeItem('account')
