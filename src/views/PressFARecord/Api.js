
import axios from '@/util/api.request'
// 获取数据列表
export const GetShootItemData = (params) => {
  return axios.request({
    url: '/api/zl/Fa/GetYhyjData',
    method: 'get',
    params
  })
}
//获取生产型号列表
export const GetItemList = (params) => {
  return axios.request({
    url: '/api/reject/Common/GetItemList',
    method: 'get',
    params
  })
}
//获取详细信息
export const GetDetails = (params) => {
  return axios.request({
    url: '/api/zl/Fa/GetYhyjDetail',
    method: 'get',
    params
  })
}


//保存
export const AnalysisExcelFile = (data) => axios.request({
    url: '/api/zl/ParseFile/AnalysisExcelFile',
    method: 'post',
    data
  });

  //新增
export const AddYhyj = (data) => axios.request({
  url: '/api/zl/Fa/AddYhyj',
  method: 'post',
  data
});
  
  //删除数据行
export const DeleteYhyj = (data) => axios.request({
  url: '/api/zl/Fa/DeleteYhyj',
  method: 'post',
  data
});
  //更新数据
  export const UpdateYhyj = (data) => axios.request({
    url: '/api/zl/Fa/UpdateYhyj',
    method: 'post',
    data
  });


  // 通过产品型号带出数据
  export const GetYhyjMi = (params) => {
    return axios.request({
      url: '/api/zl/Fa/GetYhyjMi',
      method: 'get',
      params
    })
  }