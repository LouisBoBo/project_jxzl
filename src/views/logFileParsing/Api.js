
import axios from '@/util/api.request'
// 查询
export const GetThreeDData = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetThreeDDataNew',
    method: 'get',
    params
  })
}
export const GetThreeDItemData = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetThreeDItemDataNew',
    method: 'get',
    params
  })
}

//保存
export const AnalysisExcelFile = (data) => axios.request({
    url: '/api/zl/ParseFile/AnalysisExcelFile',
    method: 'post',
    data
  });
  
