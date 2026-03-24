
import axios from '@/util/api.request'
// 获取产品属性
export const getAll = (params) => axios.request({
  url: '/api/zl/Package/ItemRule/GetItemAttrName',
  method: 'get',
  params
})
// 新增产品属性
export const AddItemAttr = (data) => {
  return axios.request({
    url: '/api/zl/Package/ItemRule/AddItemAttr',
    method: 'post',
    data
  })
}

// 编辑产品属性
export const UpdateItemAttr = (data) => {
  return axios.request({
    url: '/api/zl/Package/ItemRule/UpdateItemAttr',
    method: 'post',
    data
  })
}
// 产品列表查询
export const GetItemAttrData = (params) => axios.request({
  url: '/api/zl/Package/ItemRule/GetItemAttrData',
  method: 'get',
  params
})



// 产品弹窗
export const GetAllData = (params) => axios.request({
  url: '/api/zl/Package/ItemRule/GetAllData',
  method: 'get',
  params
})

// 产品保存
export const AddItemAttrData = (data) => {
  return axios.request({
    url: '/api/zl/Package/ItemRule/AddItemAttrData',
    method: 'post',
    data
  })
}


// 产品删除
export const DeteleItemAttrData = (data) => {
  return axios.request({
    url: '/api/zl/Package/ItemRule/DeteleItemAttrData',
    method: 'post',
    data
  })
}


// 获取产品属性值
export const GetItemAttr = (params) => axios.request({
  url: '/api/zl/Package/ItemRule/GetItemAttr',
  method: 'get',
  params
})
