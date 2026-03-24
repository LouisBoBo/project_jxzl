import axios from '@/util/api.request'

// 列表查询
export const GetAll = (params) => axios.request({
  url: '/api/zl/Mep/GetMaterialParamAll',
  method: 'get',
  params
});

// 获取下拉框数据
export const GetTool = (params) => axios.request({
  url: '/api/zl/Mep/GetTool',
  method: 'get',
  params
});

// 新增
export const AddMaterialParam = (data) => axios.request({
  url: '/api/zl/Mep/AddMaterialParam',
  method: 'post',
  data
});

// 修改
export const UpdateMaterialParam = (data) => axios.request({
  url: '/api/zl/Mep/UpdateMaterialParam',
  method: 'post',
  data
});

// 删除
export const DeleteMaterialParam = (CID) => axios.request({
  url: `/api/zl/Mep/UpdateMaterialParam/${CID}`,
  method: 'post'
});

// 确认
export const CheckMaterialParam = (data) => axios.request({
  url: '/api/zl/Mep/CheckMaterialParam',
  method: 'post',
  data
});
