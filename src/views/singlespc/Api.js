import axios from '@/util/api.request'
// 单值SPC图设备下拉框数据源
export const GetEquipments = (params) => {
    return axios.request({
        url:'/api/spc/Common/GetEquipments',
        method: 'get',
        params
    })
}
// 单值SPC图工序下拉框数据源
export const GetProcess = (params) => {
    return axios.request({
        url:'/api/spc/Common/GetProcess',
        method: 'get',
        params
    })
}
// 单值SPC图管控特性下拉框数据源
export const GetCharacteristic = (params) => {
    return axios.request({
        url:'/api/spc/Common/GetCharacteristic',
        method: 'get',
        params
    })
}
// 单值SPC图数据源
export const Get_IMR_Datas = (params) => {
    return axios.request({
        url:'/api/zl/spc/Get_IMR_Datas',
        method: 'get',
        params
    })
}

// 单值SPC图数据源
export const Get_IMR_Datas1 = (params) => {
    return axios.request({
        url:'/api/zl/spc/Get_IMR_Datas1',
        method: 'get',
        params
    })
}

// 根据异常点ID获取异常点数据
export const GetSpcNgDataById = (params) => {
    return axios.request({
        url:'/api/spc/Chart/GetSpcNgDataById',
        method: 'get',
        params
    })
}

// 更新原因分析
export const UpdateNgDatas = (data) => {
    return axios.request({
        url:'/api/spc/Chart/UpdateNgDatas',
        method: 'post',
        data
    })
}

// 导出
export const Get_IMR_Import = (params) => {
    return axios.request({
        url:'/api/spc/Chart/Get_IMR_Import',
        method: 'get',
        params
    })
}

