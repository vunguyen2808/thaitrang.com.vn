import {LoginResponse} from '@app/domain/AuthModel'
import {httpApi} from './http.api'

export const login = (loginPayload: any): Promise<LoginResponse> =>
    httpApi.post<LoginResponse>('/auth/login', {...loginPayload}).then(({data}) => data)