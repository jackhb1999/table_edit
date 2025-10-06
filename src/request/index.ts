import {createAlova, Method, RequestElements} from 'alova';
import VueHook from 'alova/vue';
import adapterFetch from "alova/fetch";

export const alovaInstance = createAlova({
    requestAdapter: adapterFetch(),
    baseURL: "",
    responded(response: Response) {
        if (response.status === 200) {
            return response.json()
        } else {
            return Promise.reject(new Error("Request Error"));
        }
    },
    timeout: 15 * 1000,
    statesHook: VueHook
});