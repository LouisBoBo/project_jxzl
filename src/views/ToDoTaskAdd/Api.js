import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/task/ToDoTask/GetTask',
    method: 'get',
    params
  })



  // 保存
  export const AddTask = (data) => axios.request({
    url: '/api/task/ToDoTask/AddTask',
    method: 'post',
    data
  })


  //编辑
    export const EditTask = (data) => axios.request({
    url: '/api/task/ToDoTask/EditTask',
    method: 'post',
    data
  })

    export const DeleteTask = (params) => axios.request({
    url: '/api/task/ToDoTask/DeleteTask',
    method: 'get',
    params
  })

  export const GetLeafDepartment = (params) => axios.request({
    url: '/api/task/ToDoTask/GetLeafDepartment',
    method: 'get',
    params
  })

    export const GetUserList = (params) => axios.request({
    url: '/api/task/ToDoTask/GetUserList',
    method: 'get',
    params
  })

      export const GetOperationRecord = (params) => axios.request({
    url: '/api/task/ToDoTask/GetOperationRecord',
    method: 'get',
    params
  })

      export const GetAuditUserList = (params) => axios.request({
    url: '/api/task/ToDoTask/GetAuditUserList',
    method: 'get',
    params
  })

