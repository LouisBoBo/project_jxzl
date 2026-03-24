
import axios from '@/util/api.request'
// 查询
export const GetPlatItemData = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetPlatItemData',
    method: 'get',
    params
  })
}
export const GetPlatData = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetPlatData',
    method: 'get',
    params
  })
}

//保存
export const AnalysisPatternPlatFile = (data) => axios.request({
    url: '/api/zl/ParseFile/AnalysisPatternPlatFile',
    method: 'post',
    data
  });
  
