import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/zl/HS/GetSettingHSParams',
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

  // 通过料号获取料号信息
  export const GetGEParams = (params) => axios.request({
    url: '/api/zl/GE/GetGEParams',
    method: 'get',
    params
  })


  // 保存
  export const Save = (data) => axios.request({
    url: '/api/zl/HS/SaveHSParams',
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
