import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/zl/GE/GetSettingGEParams',
    method: 'get',
    params
  })

// 料号下拉框
  export const GetItem = (params) => axios.request({
    url: '/api/zl/EsopFile/GetItem',
    method: 'get',
    params
  })

  // 通过料号获取料号信息
  export const GetGEParamsByItemNo = (params) => axios.request({
    url: '/api/zl/GE/GetGEParamsByItemNo',
    method: 'get',
    params
  })


  // 保存
  export const Save = (data) => axios.request({
    url: '/api/zl/GE/SaveGEParams',
    method: 'post',
    data
  })
  export const GetListByDataSetId = (data) => axios.request({
    url: '/api/MD/DataSet/GetListByDataSetId',
    method: 'post',
    data
  })

export const CheckExpansionHistory = (params) => axios.request({
    url: '/api/EAP/LDI/CheckExpansionHistory',
    method: 'get',
    params
  })

    // 获取设备模式
  export const GetMachineModels = (params) => axios.request({
    url: '/api/zl/GE/GetMachineModels',
    method: 'get',
    params
  })

    // 设置机器模式
  export const SetMachineModels = (params) => axios.request({
    url: '/api/zl/GE/SetMachineModels',
    method: 'get',
    params
  })

    export const GetGEParamsChangeLog = (params) => axios.request({
    url: '/api/zl/GE/GetGEParamsChangeLog',
    method: 'get',
    params
  })

      export const GetGEParamsUseLog = (params) => axios.request({
    url: '/api/zl/GE/GetGEParamsUseLog',
    method: 'get',
    params
  })