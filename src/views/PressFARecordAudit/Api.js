
import axios from '@/util/api.request'
// 获取数据列表
export const GetShootItemData = (params) => {
  return axios.request({
    url: '/api/zl/Fa/GetAuditYhyj',
    method: 'get',
    params
  })
}
//获取生产型号列表
export const GetItemList = (params) => {
  return axios.request({
    url: '/api/reject/Common/GetItemList?condition=&number=100',
    method: 'get',
    params
  })
}
//获取详细信息
export const GetDetails = (params) => {
  return axios.request({
    url: '/api/zl/Fa/GetYhyjDetail',
    method: 'get',
    params
  })
}


  //更新数据
  export const AuditYhyj = (data) => axios.request({
    url: '/api/zl/Fa/AuditYhyj',
    method: 'post',
    data
  });
