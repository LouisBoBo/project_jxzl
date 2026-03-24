import axios from '@/util/api.request'
// 获取送检记录
export const GetRecords = (params) => {
    return axios.request({
        url:'/api/zl/HQ/GetHQResultRecords',
        method: 'get',
        params
    })
}

export const GetRecordsWithWo = (params) => {
    return axios.request({
        url:'/api/zl/HQ/GetHQResultRecordsWithWo',
        method: 'get',
        params
    })
}


export const  GetWarehouseList = (params) => {
    return axios.request({
        url:'/api/wms/FinishedProduct/GetWarehouseList',
        method: 'get',
        params
    })
}