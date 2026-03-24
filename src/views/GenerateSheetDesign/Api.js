 
import axios from '@/util/api.request'

/**
 * 获取报告生成记录
 * @param {{ReportID:long,ItemNo:string,SoNO:string,Period:string,FileCode:string}} params 
 * @returns 
 */
export const GetGenerateReports = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GetGenerateReports`,
    method: 'get',
    params
  })
}
/**
 * 生成报告
 * @param {{ReportID:long,
 * SoNO:string,
 * ItemNO:string,
 * Period:string,
 * FileList:[
 * {TempName:string,
 * FilePath:string,
 * TempID:long,
 * TempCode:string,
 * FileCode:string}],
 * ParamList:[{key:string,
 * value:string,
 * desc:string}],
 * Remark:string}} data 
 * @returns 
 */
export const GenerateReports = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GenerateReports`,
    method: 'post',
    data
  })
}
/**
 * 获取待审核的报告
 * @param {{ReportID:long,
 * ItemNo:string,
 * SoNO:string,
 * Period:string,
 * FileCode:string}} params 
 * @returns 
 */
export const GetAuditReports = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GetAuditReports`,
    method: 'get',
    params
  })
}
/**
 * 审核报告
 * @param {{LogID:[long],Remark:string,IsPass:bool}} data 
 * @returns 
 */
export const AuditReport = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/AuditReport`,
    method: 'post',
    data
  })
}
/**
 * 获取产品列表
 * @param {{Condition:string}} params 
 * @returns 
 */
export const GetItemInfo = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GetItemInfo`,
    method: 'get',
    params
  })
}
/**
 * 获取订单列表
 * @param {{Condition:string,ItemNo:string}} params 
 * @returns 
 */
export const GetSoInfo = (params) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GetSoInfo`,
    method: 'get',
    params
  })
}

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
/**
 * 获取导出数据集
 * @param {{TemplateNo:string,Parameter:{key:value}}} data 
 * @returns 
 */
export const GetExportDatas = (data) => {
  return axios.request({
    url: `/api/md/TemplateDesign/GetTest`,
    method: 'post', 
    data:data
  })
}
/**
 * 上传图片
 * @param {*} data 
 * @returns 
 */
export const UploadPic = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ExcelTemplate/UploadPic`,
    method: 'post', 
    data
  })
}
/**
 * 上传excel文件
 * @param {*} data 
 * @returns 
 */
export const UploadExcel = (data) => {
  return axios.request({
    url: `/api/ShipmentReport/ExcelTemplate/UploadExcel`,
    method: 'post', 
    data
  })
}

export const GetItemLinkReport = (itemId) => {
  return axios.request({
    url: `/api/ShipmentReport/ShipmentReportGenerate/GetItemLinkReport?itemId=${itemId}`,
    method: 'get', 
  })
}