
import axios from '@/util/api.request'

// 列表查询
export const GetAll = (params) => axios.request({
  url: '/api/zl/ParseFile/GetTOutHistoryData',
  method: 'get',
  params
});
