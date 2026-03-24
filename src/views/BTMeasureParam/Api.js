import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/zl/BTMeasure/GetBTParams',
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
  export const GetLDLParamByItemNo = (params) => axios.request({
    url: '/api/EAP/LDI/GetLDLParamByItemNo',
    method: 'get',
    params
  })


  // 保存
  export const SaveBTParams = (data) => axios.request({
    url: '/api/zl/BTMeasure/SaveBTParams',
    method: 'post',
    data
  })


  export const GetListByDataSetId = (data) => axios.request({
    url: '/api/MD/DataSet/GetListByDataSetId',
    method: 'post',
    data
  })
  
  export const GetBTParamsDtl = (params) => axios.request({
    url: '/api/zl/BTMeasure/GetBTParamsDtl',
    method: 'get',
    params
  })

    export const UpdateBTParams = (data) => axios.request({
    url: '/api/zl/BTMeasure/UpdateBTParams',
    method: 'post',
    data
  })

    export const ScanMo = (params) => axios.request({
    url: '/api/zl/BTMeasure/ScanMo',
    method: 'get',
    params
  })

      export const SelectNC = (params) => axios.request({
    url: '/api/zl/BTMeasure/SelectNC',
    method: 'get',
    params
  })