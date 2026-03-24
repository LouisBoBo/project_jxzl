import axios from '@/util/api.request'
// 获取送检记录
export const GetInspectionRecord = (params) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/GetInspectionRecord',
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
// 删除
export const DeleteData = (data) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/DeleteData',
        method: 'post',
        data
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
// 查看图片
export const GetImages = (params) => {
    return axios.request({
        url:'/api/qm/pl/InspectionRecord/GetImages',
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

export const GetParameters = (params) => {
    return axios.request({
      url: '/api/md/TemplateDesign/GetParameters',
      method: 'get',
      params
    })
  }
  export const ExportExcel = (data) => {
      return axios.request({
      responseType: 'blob',
        url:'/api/md/TemplateDesign/ExportExcel/download',
         method: 'post',
        data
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

// 获取模板
export const GetAllTemplate = (params) => {
    return axios.request({
      url: '/api/md/TemplateDesign/GetAll?condition=&start=1&length=1000',
      method: 'get',
      params
    })
  }