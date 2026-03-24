import axios from '@/util/api.request'

// 获取标记的工作中心
export const GetSupplier = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetSupplier',
        method: 'get',
        params
    })
}

// 获取未标记的工作中心
export const GetLinkSupplier = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetLinkSupplier',
        method: 'get',
        params
    })
}

export const SaveLinkSupplier = (data) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/SaveLinkSupplier',
        method: 'post',
        data
    })
}

export const SaveItemLinkSupplier = (data) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/SaveItemLinkSupplier',
        method: 'post',
        data
    })
}

// 删除设备
export const DeleteDeviceSetting = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/DeleteDeviceSetting',
        method: 'get',
        params
    })
}

export const GetLinkInfo = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetLinkInfo',
        method: 'get',
        params
    })
}

//获取设备报警列表
export const GetAlarmTagList = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetAlarmTagList',
        method: 'get',
        params
    })
}

export const AddDeviceAlarmSetting = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/AddDeviceAlarmSetting',
        method: 'get',
        params
    })
}

export const DeleteLink = (data) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/DeleteLink',
        method: 'post',
        data
    })
}

export const DeleteItemLink = (data) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/DeleteItemLink',
        method: 'post',
        data
    })
}

//获取物料列表
export const GetItemList = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetItem',
        method: 'get',
        params
    })
}

export const AddDeviceItemSetting = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/AddDeviceItemSetting',
        method: 'get',
        params
    })
}


export const UpdateOtherConfigs = (data) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/UpdateOtherConfigs',
        method: 'post',
        data
    })
}

export const GetItemLinkSupplier = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetItemLinkSupplier',
        method: 'get',
        params
    })
}

export const GetItemAvailbleSupplier = (params) => {
    return axios.request({
        url:'/api/zl/SheetLinkPPConfig/GetItemAvailbleSupplier',
        method: 'get',
        params
    })
}