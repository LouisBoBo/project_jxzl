import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (params) => axios.request({
    url: '/api/task/ToDoTask/GetTaskByUser',
    method: 'get',
    params
  })



  // 保存
  export const ConfirmTask = (params) => axios.request({
    url: '/api/task/ToDoTask/ConfirmTask',
    method: 'get',
    params
  })

  
  export const CommitTask = (data) => axios.request({
    url: '/api/task/ToDoTask/CommitTask',
    method: 'post',
    data
  })

export const DownLoadFile = (params) => axios.request({
    url: '/api/task/ToDoTask/DownLoadFile',
    method: 'get',
    params
  })

export const GetFileName = (params) => axios.request({
    url: '/api/task/ToDoTask/GetFileName',
    method: 'get',
    params
  })

export const GetUserList = (params) => axios.request({
    url: '/api/task/ToDoTask/GetUserListForAssign',
    method: 'get',
    params
  })

export const UpLoadFile = (data) => axios.request({
    url: '/api/task/ToDoTask/UpLoadFile',
    method: 'post',
    data
  })

export const GetFileList = (params) => axios.request({
    url: '/api/task/ToDoTask/GetFileList',
    method: 'get',
    params
  })

  export const DownLoadFileById = (params) => axios.request({
    url: '/api/task/ToDoTask/DownLoadFileById',
    method: 'get',
    params
  })

    export const DeleteFileById = (params) => axios.request({
    url: '/api/task/ToDoTask/DeleteFileById',
    method: 'get',
    params
  })

    export const EditCommitTask = (data) => axios.request({
    url: '/api/task/ToDoTask/EditCommitTask',
    method: 'post',
    data
  })

      export const ComfirmCrossTask = (params) => axios.request({
    url: '/api/task/ToDoTask/ComfirmCrossTask',
    method: 'get',
    params
  })
