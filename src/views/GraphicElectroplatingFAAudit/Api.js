import axios from '@/util/api.request'


//获得列表
export const GetTxddData = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetAuditTxddData',
        method: 'get',
        params
    })
}
//详情
export const GetTxddDetail = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetTxddDetail',
        method: 'get',
        params
    })
}
//产品
export const GetItemList = (params) => {
    return axios.request({
        url:'/api/reject/Common/GetItemList',
        method: 'get',
        params
    })
}
//产品带出明细
export const GetTxddMi = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetTxddMi',
        method: 'get',
        params
    })
}



//审核
export const AuditTxdd = (data) => {
    return axios.request({
        url:'/api/zl/Fa/AuditTxdd',
        method: 'post',
        data
    })
}