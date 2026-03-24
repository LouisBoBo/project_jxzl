import axios from '@/util/api.request'
// 获取列表数据
export const GetPassRate = (params) => {
    return axios.request({
        url:'/api/qm/assay/Report/GetPassRate',
        method: 'get',
        params
    })
}

// 药水缸下拉
export const GetMtLikeData = (params) => {
    return axios.request({
        url:'/api/qm/assay/MedicineTank/GetMtLikeData',
        method: 'get',
        params
    })
}