import axios from '@/util/api.request'


  //获取物料列表
  export const GetMaterialList = (params) => axios.request({
    url: '/api/zl/HYConfig/GetMaterialList',
    method: 'get',
    params
  })


    export const GetSettingContent = (params) => axios.request({
    url: '/api/zl/HYConfig/GetSettingContent',
    method: 'get',
    params
  })

    export const SaveContent = (data) => axios.request({
    url: '/api/zl/HYConfig/SaveContent',
    method: 'post',
    data
  })

  export const GetOtherMaterialList = (params) => axios.request({
    url: '/api/smt/IQC/GetOtherMaterialList',
    method: 'get',
    params
  })

  export const SaveDadcode = (params) => axios.request({
    url: '/api/smt/Ict/SaveDadcode',
    method: 'get',
    params
  })

  export const SaveScrapRecord = (data) => axios.request({
    url: '/api/smt/Ict/SaveScrapRecord',
    method: 'post',
    data
  })

  export const GetAQLStdList = () => axios.request({
    url: '/api/smt/IQC/GetAQLStdList',
    method: 'get',
  })

  export const GetStdList = () => axios.request({
    url: '/api/smt/IQC/GetStdList',
    method: 'get',
  })

  export const GetTypeList = () => axios.request({
    url: '/api/smt/IQC/GetTypeList',
    method: 'get',
  })

  export const GetUnitList = () => axios.request({
    url: '/api/smt/IQC/GetUnitList',
    method: 'get',
  })

  export const GetNameList = (params) => axios.request({
    url: '/api/smt/IQC/GetNameList',
    method: 'get',
    params
  })




  
  export const GetDrawingFileList = (params) => axios.request({
    url: '/api/smt/IQC/GetDrawingFileList',
    method: 'get',
    params
  })


  //上传文件
export const UploadFile = (formData) => {
    return axios.request({
        url: '/api/smt/IQC/UploadFile',
        method: 'post',
        data: formData,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}

  export const DownloadFile = (params) => axios.request({
    url: '/api/smt/IQC/DownloadFile',
    method: 'get',
    params
  })