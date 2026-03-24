import axios from '@/util/api.request'
// 查询送检单数据
export const GetSubmissionWeb = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetSubmissionWeb',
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


// 通过模板ID获取项目
export const GetTemplateItemById = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetTemplateItemById',
        method: 'get',
        params
    })
}
// 获取模板下拉框数据
export const GetTemplateData = (params) => {
    return axios.request({
        url:'/api/qm/pl/TemplateLink/GetTemplateData',
        method: 'get',
        params
    })
}
// 保存数据
export const Save = (data) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/Save',
        method: 'post',
        data
    })
}




// ----通过CID获取项目
export const GetTestItemById = (params) => {
    return axios.request({
        url:'/api/qm/pl/Inspect/GetTestItemById',
        method: 'get',
        params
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

// /api/qm/pl/Inspect/DeleteStandardImg?Id=0
