import axios from '@/util/api.request'
// 查询送检单数据
export const GetSubmissionWeb = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetSubmissionByItemWeb',
        method: 'get',
        params
    })
}

//获取工序下拉框
export const GetSubmissionProcess = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetSubmissionProcess',
        method: 'get',
        params
    })
}

// 保存数据
export const Save = (data) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/SaveInspectItemNotMust',
        method: 'post',
        data
    })
}


// 查看图片
export const GetImages = (params) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/GetImages',
        method: 'get',
        params
    })
}

// 保存图片
export const SaveImage = (data) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/SaveImage',
        method: 'post',
        data
    })
}
//上传图片
export const UploadImages = (data) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/UploadImages',
        method: 'post',
        data
    })
}
export const SaveImages = (data) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/SaveImages',
        method: 'post',
        data
    })
}
export const DeleteStandardImg = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/DeleteStandardImg',
        method: 'get',
        params
    })
}
export const GetStandardImg = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetStandardImg',
        method: 'get',
        params
    })
}

// 获取员工
export const staff = (params) => {
    return axios.request({
        url:'/api/qm/pl/SubmitInspect/FindStaffInfo',
        method: 'get',
        params
    })
}
// 上传
export const SaveFile = (data) => {
    return axios.request({
        url:'/api/product/inspect/pl/analysis',
        method: 'post',
        data
    })
}