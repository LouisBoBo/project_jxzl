import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/EAP/LDI/GetLDLParamDatas',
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

  // 通过料号和AB板获取料号信息
  export const GetLDLParamByItemNoAndAB = (params) => axios.request({
    url: '/api/EAP/LDI/GetLDLParamByItemNoAndAB',
    method: 'get',
    params
  })


  // 保存
  export const SaveLDLParam = (data) => axios.request({
    url: '/api/EAP/LDI/SaveLDLParam',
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

    export const GetAB = (params) => axios.request({
    url: '/api/EAP/LDI/GetAB',
    method: 'get',
    params
  })


//   export const GetListByDataSetId = (data) => {

//   return new Promise((resolve, reject) => {
//       axios.request({
//         url: `/api/MD/DataSet/GetListByDataSetId`,
//         method: 'post',
//         params: {},
//         data: data || {}
//       }).then(res => {
//         requestSuccessHandler(res, resolve, reject)
//       }).catch(err => {
//         requestErrorHandler(err, resolve, reject)
//       })
//     })
// }

//  export const requestErrorHandler = (err, resolve, reject) => {
//      if (!!err) {
//          showErrMessage(err)
//          reject(err)
//        }
//  }