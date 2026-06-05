export interface RegistrationRequest {
    email: string
    name: string
    login: string
}

export interface ActivatedAccountRequest {
    verifyCode: string | undefined
    email: string
    password: string
}

export class LoginRequest {
    login: string
    password: string
    remember?: boolean

    constructor() {
        this.login = ''
        this.password = ''
        this.remember = true
    }
}

export class LoginSystemRequest {
    serverId: string
    serverSecret: string

    constructor() {
        this.serverId = ''
        this.serverSecret = ''
    }
}

export class RefreshTokenRequest {
    account: string
    password: string
    remember?: boolean

    constructor() {
        this.account = ''
        this.password = ''
        this.remember = true
    }
}

export interface LoginResponse {
    timestamp: Date
    status: number,
    response: {
        id: string
        subject: string
        issuer: string
        issuedAt: Date
        expireAt: Date
        clientId: string
        type: string
        token: string
        login: string
        role: Authority
        expiresAt: Date
    }
}

export interface ProfileResponsive {
    email: string
    imageBase64: string | null
    imageUrl: string | null
    name: string
}

export interface QuotaResponsive {
    accountId: string;
    quotaType: string;
    quotaIntegrity: Record<string, unknown>;
    quotaLegitimacy: Record<string, unknown>;
    quotaFaceLiveness: Record<string, unknown>;
    quotaDataExtraction: Record<string, unknown>;
    quotaUser: Record<string, unknown>;
    expiration: Date;
}

export enum Authority {
    ADMIN = 'ADMIN',
}

export interface ChangePasswordRequest {
    currentPassword: string
    newPassword: string
}

