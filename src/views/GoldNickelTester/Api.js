
import axios from '@/util/api.request'
// 查询
export const GetThreeDData = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetAuNicktelTesterFile',
    method: 'get',
    params
  })
}
export const GetAuNicktelTesterFileDetail = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetAuNicktelTesterFileDetail',
    method: 'get',
    params
  })
}

//沉金
export const SaveGoldNickelTesterData = (data) => axios.request({
    url: '/api/zl/ParseFile/SaveGoldNickelTesterData',
    method: 'post',
    data
  });

  //沉锡
  export const SaveGoldNickelTesterSNData = (data) => axios.request({
    url: '/api/zl/ParseFile/SaveGoldNickelTesterSNData',
    method: 'post',
    data
  });
  

  // 查询沉锡
export const GetAuNicktelTesterFileSN = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetAuNicktelTesterFileSN',
    method: 'get',
    params
  })
}
export const GetAuNicktelTesterFileDetailSN = (params) => {
  return axios.request({
    url: '/api/zl/ParseFile/GetAuNicktelTesterFileDetailSN',
    method: 'get',
    params
  })
}
