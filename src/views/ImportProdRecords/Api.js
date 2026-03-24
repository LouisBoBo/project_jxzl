import axios from '@/util/api.request'
//模板下拉框
export const GetAllTemplate = (params) => {
    return axios.request({
        url:'/api/sfc/ws/ImportData/GetAllTemplate',
        method: 'get',
        params
    })
}


//保存
export const Save = (data) => {
    return axios.request({
        url:'/api/sfc/ws/ImportData/Save',
        method: 'post',
        data
    })
}


