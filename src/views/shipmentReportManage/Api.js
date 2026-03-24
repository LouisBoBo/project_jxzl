 
import axios from '@/util/api.request'

/**
 * 获取报告列表
 * @param {{Condition:string,PageIndex:int,PageSize:int,showDelete:boolean}} params 
 * @returns 
 */
export const GetReports = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetReports`,
    method: 'get',
    params:params
  })
}
/**
 * 添加报告
 * @param {{CCODE:String,CNAME:String,CDESC:String}} data 
 * @returns 
 */
export const AddReport = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/AddReport`,
    method: 'post',
    data:data
  })
}
/**
 * 修改报告
 * @param {*} data 
 * @returns 
 */
export const UpdateReport = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/UpdateReport`,
    method: 'post',
    data:data
  })
}
/**
 * 删除报告
 * @param {{CID:long}} data 
 * @returns 
 */
export const DeleteReport = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/DeleteReport`,
    method: 'post',
    data:data
  })
}
/**
 * 获取报告关联模板
 * @param {long} ReportID 报告CID
 * @returns 
 */
export const GetReportTemp = (ReportID) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetReportTemp?ReportID=${ReportID}`,
    method: 'get',
    // data:data
  })
}
/**
 * 修改报告关联模板信息
 * @param {{ReportID:long,Templist:[{TempID:long,SEQ:int}]}} data 
 * @returns 
 */
export const UpdateReportTemp = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/UpdateReportTemp`,
    method: 'post',
    data:data
  })
}

/**
 * 获取Excel模板列表
 * @param {{Condition:string,PageIndex:int,PageSize:int,showDelete:boolean}} params 
 * @returns 
 */
export const GetTempList = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ExcelTemplate/GetTempList`,
    method: 'get',
    params:params
  })
}
/**
 * 获取模板数据源参数信息
 * @param {string} TempNO Excel模板编号
 * @returns 
 */
export const GetTempDataSource = (TempNO) => {
  return axios.request({
    url: `/api/ShipmentReport/ExcelTemplate/GetTempDataSource?TempNO=${TempNO}`,
    method: 'get', 
  })
}
/**
 * 获取报告数据源参数信息
 * @param {long} ReportID 报告ID
 * @returns 
 */
export const GetReportDataSource = (ReportID) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetReportDataSource?ReportID=${ReportID}`,
    method: 'get', 
  })
}
/**
 * 模板Excel导出
 * @param {{TemplateNo:string,Parameter:{key:value}}} data 
 * @returns 
 */
export const ExportExcel = (data) => {
  return axios.request({
    url: `/api/md/TemplateDesign/ExportExcel/download`,
    method: 'post', 
    data:data,
    responseType:'blob'

  })
}

export const UploadPic = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ExcelTemplate/UploadPic`,
    method: 'post', 
    data
  })
}



export const GetAllItem = (condition, pageIndex, pageSize) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetAllItem`,
    method: 'get',
    params: {
      condition,
      pageIndex,
      pageSize
    }
  })
}

export const SaveLinkItems = (param) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/SaveLinkItems`,
    method: 'post',
    data: param
  })
}

export const GetAllLink = (reportId, condition) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetAllLink`,
    method: 'get',
    params: {
      reportId,
      condition
    }
  })
}

export const DeleteLink = (linkId) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/DeleteLink?linkId=${linkId}`,
    method: 'get', 
  })
}


export const GetAllReportType = () => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportManage/GetAllReportType`,
    method: 'get', 
  })
}
