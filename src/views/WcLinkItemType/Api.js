import axios from '@/util/api.request'

// 获取标记的工作中心
export const GetSettingWc = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/GetSettingWc',
        method: 'get',
        params
    })
}

// 获取未标记的工作中心
export const GetUnSettingWc = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/GetUnSettingWc',
        method: 'get',
        params
    })
}

// 添加设备
export const UpdateWcSetting = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/UpdateWcSetting',
        method: 'get',
        params
    })
}

// 查找类别
export const GetWcLinkType = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/GetWcLinkType',
        method: 'get',
        params
    })
}

// 物料类别下拉框
export const GetItemTypeList = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/GetItemTypeList',
        method: 'get',
        params
    })
}

// 增加关联
export const AddLink = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/AddLink',
        method: 'get',
        params
    })
}

// 删除关联
export const DeleteLink = (params) => {
    return axios.request({
        url:'/api/zl/WcLinkType/DeleteLink',
        method: 'get',
        params
    })
}
