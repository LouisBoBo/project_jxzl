import axios from '@/util/api.request'

export const getAll = (params) => axios.request({
  url: '/api/zl/Complain/GetComplainList',
  method: 'get',
  params
})

// 本厂型号
export const GetItemList = (params) => axios.request({
  url: '/api/reject/Common/GetItemList',
  method: 'get',
  params
})
//发生工序、流出工序接口
export const GetProcessList = (params) => axios.request({
  url: '/api/reject/Common/GetProcessList',
  method: 'get',
  params
})

//责任单位
export const GetAllOrganization = (params) => axios.request({
  url: '/api/SYS/Organization/GetAllOrganization',
  method: 'get',
  params
})


// 责任人
export const GetUserList = (params) => axios.request({
  url: '/api/reject/Common/GetUserList',
  method: 'get',
  params 
})

// 客诉类型
export const GetByParentCode = (params) => axios.request({
  url: '/api/SYS/Dictionary/GetByParentCode?parentCode=QM_COMPLAIN_TYPE&start=1&length=100000&Condition=',
  method: 'get',
  params 
})

// 新增提交
export const AddComplain = (data) => axios.request({
  url: '/api/zl/Complain/AddComplain',
  method: 'post',

  data
})

// 获取图片
export const GetFile = (params) => axios.request({
  url: '/api/zl/Complain/GetFile',
  method: 'get',
  params
})

// 删除
export const DeleteComplain = (data) => axios.request({
  url: '/api/zl/Complain/DeleteComplain',
  method: 'post',
  data
})
// 编辑提交
export const UpdateComplain = (data) => axios.request({
  url: '/api/zl/Complain/UpdateComplain',
  method: 'post',
  data
})