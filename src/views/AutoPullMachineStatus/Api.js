import axios from '@/util/api.request'

// 获取状态数据
export function GetMachineState() {
  return axios.request({
    url: '/api/EAP/SJSK/GetMachineState',
    method: 'get',
    params: {
      
    }
  })
}

// 提交状态
export function SetAndGetMachineState(params){
  return axios.request({
    url: '/api/EAP/SJSK/SetAndGetMachineState',
    method: 'get',
    params
  })
}

// 获取工作中心列表
export function getWorkCenters() {
  return axios.request({
    url: '/api/work-centers',
    method: 'get'
  })
}

// 获取车间列表
export function getWorkshops() {
  return axios.request({
    url: '/api/workshops',
    method: 'get'
  })
}

export function GetReadRecord(params){
  return axios.request({
    url: '/api/EAP/SJSK/GetReadRecord',
    method: 'get',
    params
  })
}


// 获取标记的工作中心
export const GetSettingWc = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/GetSettingWc',
        method: 'get',
        params
    })
}

// 获取未标记的工作中心
export const GetUnSettingWc = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/GetUnSettingWc',
        method: 'get',
        params
    })
}

// 添加设备
export const AddDeviceSetting = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/AddDeviceSetting',
        method: 'get',
        params
    })
}

// 删除设备
export const DeleteDeviceSetting = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/DeleteDeviceSetting',
        method: 'get',
        params
    })
}

export const GetLinkInfo = (params) => {
    return axios.request({
        url:'/api/EAP/SJSK/GetLinkInfo',
        method: 'get',
        params
    })
}

//获取设备报警列表
export const GetAlarmTagList = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/GetAlarmTagList',
        method: 'get',
        params
    })
}

export const AddDeviceAlarmSetting = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/AddDeviceAlarmSetting',
        method: 'Post',
        data
    })
}

export const DeleteAlarmLink = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/DeleteAlarmLink',
        method: 'Post',
        data
    })
}

//获取物料列表
export const GetItemList = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/GetItemList',
        method: 'get',
        params
    })
}

export const AddDeviceItemSetting = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/AddDeviceItemSetting',
        method: 'get',
        params
    })
}

export const DeleteItemLink = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/DeleteItemLink',
        method: 'Post',
        data
    })
}

export const GetPotionItemList = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/GetPotionItemList',
        method: 'get',
        params
    })
}

export const UpdateOtherConfigs = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/UpdateOtherConfigs',
        method: 'post',
        data
    })
}

export const AddDevicePotionItemSetting = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/AddDevicePotionItemSetting',
        method: 'Post',
        data
    })
}

export const DeletePotionItemLink = (data) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/DeletePotionItemLink',
        method: 'Post',
        data
    })
}

export const SetItemState = (params) => {
    return axios.request({
        url:'/api/zl/MachineProduceConfig/SetItemState',
        method: 'get',
        params
    })
}

export const SetAllState = (params) => {
    return axios.request({
        url:'/api/EAP/SJSK/SetAllState',
        method: 'get',
        params
    })
}
