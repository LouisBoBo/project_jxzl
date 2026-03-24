import axios from '@/util/api.request'
// 工序
export const GetLikeData = (params) => {
    return axios.request({
        url:'/api/BD/Process/GetLikeData',
        method: 'get',
        params
    })
}
// 获取检验记录列表数据
export const GetEditData = (params) => {
    return axios.request({
        url:'/api/QM/IPQC/InspectEdit/GetEditData',
        method: 'get',
        params
    }) 
}
// 获取项目详情
export const GetInspectItem = (params) => {
    return axios.request({
        url:'/api/QM/IPQC/Report/GetInspectItem',
        method: 'get',
        params
    })
}
// 保存检验数据
export const Update = (data) => {
    return axios.request({
        url:'/api/reject/ApplyForm/UpdateEdit',
        method: 'post',
        data
    })
}
// IPQC模板
export const GetIpqcTemp = (params) => {
    return axios.request({
        url:'/api/NP/Template/GetIpqcTemp',
        method: 'get',
        params
    })
}

// 获取检验类型
export const GetInspectTypes = (params) => {
    return axios.request({
        url:'/api/qm/ipqc/InspectStandard/GetInspectTypes',
        method: 'get',
        params
    })
}
