import axios from '@/util/api.request'


  export const GetShutdownList = (params) => axios.request({
    url: '/api/zl/MachineProduceConfig/GetShutdownList',
    method: 'get',
    params
  })

    export const GetDevice = (params) => axios.request({
    url: '/api/zl/MachineProduceConfig/GetDevice',
    method: 'get',
    params
  })