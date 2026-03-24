import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/zl/VcpStatistic/GetVcpStatistic',
    method: 'get',
    params
  })

  export const getAllMonth = (params) => axios.request({
    url: '/api/zl/VcpStatistic/GetVcpStatisticMonth',
    method: 'get',
    params
  })

