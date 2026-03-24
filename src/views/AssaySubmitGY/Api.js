import axios from '@/util/api.request'
// 工作中心下拉框
export const GetWcLikeData = (params) => {
      return axios.request({
        url: `/api/qm/assay/MedicineTank/GetWcLikeData`,
        method: 'get',
        params
      })
}
// 药水缸下拉框
export const GetMtLikeDataByWc = (params) => {
      return axios.request({
        url: `/api/qm/assay/MedicineTank/GetMtLikeDataByWc`,
        method: 'get',
        params
      })
}
// 取样记录查询
export const GetWaitAssayData = (params) => {
      return axios.request({
        url: `/api/qm/assay/Report/GetWaitAssayData`,
        method: 'get',
        params
      })
}
// 根据任务Id获取项目
export const GetTaskTempItems = (params) => {
      return axios.request({
        url: `/api/qm/assay/AssaySubmit/GetTaskTempItems`,
        method: 'get',
        params
      })
}
// 保存化验数据
export const Save = (data) => {
      return axios.request({
        url: `/api/qm/assay/AssaySubmit/Save`,
        method: 'post',
        data
      })
}
