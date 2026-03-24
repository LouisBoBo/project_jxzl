
import axios from '@/util/api.request'
// app权限列表
export const AppGetAll = (params) => {
  return axios.request({
    url: '/api/MD/AppServer/getall',
    method: 'get',
    params
  })
}

// //添加app权限
export const addApp = (data) => axios.request({
  url: '/api/MD/AppServer/Add',
  method: 'post',
  data
});
//编辑
export const UpdateApp = (data) => axios.request({
    url: '/api/MD/AppServer/Update',
    method: 'post',
    data
  });
  export const DeleteApp = (data) => axios.request({
    url: '/api/MD/AppServer/Delete',
    method: 'post',
    data
  });
  
