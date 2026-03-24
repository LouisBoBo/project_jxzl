import axios from '@/util/api.request'

  
// 获取列表数据 
  export const getAll = (data) => axios.request({
    url: '/api/task/ToDoTask/GetTaskByAnyOne',
    method: 'post',
    data
  })



  // 保存
  export const AuditTask = (params) => axios.request({
    url: '/api/task/ToDoTask/AuditTask',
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

      export const GetOperationRecord = (params) => axios.request({
    url: '/api/task/ToDoTask/GetOperationRecord',
    method: 'get',
    params
  })

        export const GetStatisticalData = (params) => axios.request({
    url: '/api/task/ToDoTask/GetStatisticalData',
    method: 'get',
    params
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

