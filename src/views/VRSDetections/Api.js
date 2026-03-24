import axios from '@/util/api.request'

export const GetVRSDetectionInfo = (params) => {
    return axios.request({
        url:'/api/zl/VRSInfo/GetVRSDetectionInfo',
        method: 'get',
        params
    })
}

export const GetVRSDetectionDtlInfo = (params) => {
    return axios.request({
        url:'/api/zl/VRSInfo/GetVRSDetectionDtlInfo',
        method: 'get',
        params
    })
}

export const GetImg = (params) => {
    return axios.request({
        url:'/api/zl/VRSInfo/GetImgOnNet',
        method: 'get',
        params
    })
}

export const GetVRSDeviceList = (params) => {
    return axios.request({
        url:'/api/zl/VRSInfo/GetVRSDeviceList',
        method: 'get',
        params
    })
}

