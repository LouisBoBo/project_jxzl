import axios from '@/util/api.request'
// 新增
export const InsertDatas = (data) => axios.request({
    url: '/api/EAP/LDI/SetJob',
    method: 'post',
    data
  })
  
// 
  export const getAll = (params) => axios.request({
    url: '/api/EAP/LDI/GetWebJob',
    method: 'get',
    params
  })



  // 编辑
  export const UpdateDatas = (data) => axios.request({
    url: '/api/EAP/LDI/UpdJob',
    method: 'post',
    data
  })

 //   获取产品下拉框
 export const GetItem = (params) => axios.request({
  url: '/api/EAP/LDI/GetItem',
  method: 'get',
  params
})

 //  制造部件
 export const GetMfgParts = (params) => axios.request({
  url: '/api/EAP/LDI/GetMfgParts',
  method: 'get',
  params
})


  // 删除
  export const DeleteData = (data) => axios.request({
    url: '/api/EAP/LDI/DelJob',
    method: 'post',
    data
  })

// 根据数据集ID查询
export const GetListByDataSetId = (data) => {

  return new Promise((resolve, reject) => {
      axios.request({
        url: `/api/MD/DataSet/GetListByDataSetId`,
        method: 'post',
        params: {},
        data: data || {}
      }).then(res => {
        requestSuccessHandler(res, resolve, reject)
      }).catch(err => {
        requestErrorHandler(err, resolve, reject)
      })
    })
}

export const requestSuccessHandler = (res, resolve, reject) => {
  // debugger
     if (!res) {
         reject(false)
         return
       }
       if (res.data.Success) { // 返回数据成功
            resolve(res.data.Datas)
       } else {
         let requestException =  "请求业务异常，请联系系统管理员"
         let msg = (res.data.content == null || res.data.content == '') ? requestException: res.data.content
         showErrMessage(msg)
         reject(msg)
       }
 }
 export const requestErrorHandler = (err, resolve, reject) => {
     if (!!err) {
         showErrMessage(err)
         reject(err)
       }
 }