import axios from '@/util/api.request'
// 获取送检记录
export const GetIQCRecords = (params) => {
    return axios.request({
        url:'/api/zl/Iqc/GetIQCRecords',
        method: 'get',
        params
    })
}
// 工序下拉框
export const GetProcessList = (params) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/GetProcessList',
        method: 'get',
        params
    })
}
// 获取项目详情
export const GetInspectItem = (params) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/GetInspectItem',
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

export const ExportPdf = (data) => {
    return axios.request({
    responseType: 'blob',
      url:'/api/md/TemplateDesign/ExportPdf/download',
       method: 'post',
      data
    })
}

export const GetTemplateList = (params) => {
    return axios.request({
        url:'/api/zl/Iqc/GetTemplateList',
        method: 'get',
        params
    })
}