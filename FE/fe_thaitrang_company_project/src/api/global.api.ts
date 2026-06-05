import {RestResponse} from "@app/interfaces/table";
import {httpApi} from "@app/api/http.api";

export const getServerVersion = (): Promise<RestResponse<string>> =>
    httpApi
        .get<RestResponse<string>>(`/global/version`)
        .then(({data}) => data)