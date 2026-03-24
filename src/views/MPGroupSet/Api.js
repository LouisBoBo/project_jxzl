import axios from '@/util/api.request'

// 获取标记的工作中心
export const GetSettingGroup = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/GetSettingGroup',
        method: 'get',
        params
    })
}


// 添加设备
export const SettingGroup = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/SettingGroup',
        method: 'get',
        params
    })
}

export const GetLink = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/GetLink',
        method: 'get',
        params
    })
}

// 查找类别
export const GetMPGroup = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/GetMPGroup',
        method: 'get',
        params
    })
}

// 物料类别下拉框
export const GetAllTag = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/GetAllTag',
        method: 'get',
        params
    })
}

// 增加关联
export const AddLink = (data) => {
    return axios.request({
        url:'/api/zl/MPGroup/AddLink',
        method: 'Post',
        data
    })
}

// 删除关联
export const DeleteLink = (params) => {
    return axios.request({
        url:'/api/zl/MPGroup/DeleteLink',
        method: 'get',
        params
    })
}
