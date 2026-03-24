import axios from '@/util/api.request'

// 获取测试项目
export const GetAllDatas = (params) => {
    return axios.request({
        url:'/api/zl/Package/PackageRule/GetAllDatas',
        method: 'get',
        params
    })
}
// 新增包装规则
export const Add = (data) => {
    return axios.request({
        url:'/api/zl/Package/PackageRule/AddData',
        method: 'post',
        data
    })
}
// 删除包装规则
export const Delete = (data) => {
    return axios.request({
        url:'/api/zl/Package/PackageRule/DeleteData',
        method: 'post',
        data
    })
}
// 更新包装规则
export const Update = (data) => {
    return axios.request({
        url:'/api/zl/Package/PackageRule/UpdateData',
        method: 'post',
        data
    })
}
// 导入包装规则
export const Import = (data) => {
    return axios.request({
        url:'/api/zl/Package/PackageRule/Import',
        method: 'post',
        data
    })
}
// 获取左边产品数据
export const GetItemDatas = (params) => {
    return axios.request({
        url:'/api/Package/PackageRule/GetItemDatas',
        method: 'get',
        params
    })
}
// 获取右边产品数据
export const GetSelectItemDatas = (params) => {
    return axios.request({
        url:'/api/Package/PackageRule/GetSelectItemDatas',
        method: 'get',
        params
    })
}
// 保存包装规则关联数据
export const Save = (data) => {
    return axios.request({
        url:'/api/Package/PackageRule/Save',
        method: 'post',
        data
    })
}

export const DownloadFile = (params) => {
    return axios.request({
        url:'/api/NP/Template/DownloadFile',
        method: 'get',
        params
    })
}
// 获取左边客户数据
export const GetCustomerDatas = (params) => {
    return axios.request({
        url:'/api/Package/PackageRule/GetCustomerDatas',
        method: 'get',
        params
    })
}
// 获取右边客户数据
export const GetSelectCustomerDatas = (params) => {
    return axios.request({
        url:'/api/Package/PackageRule/GetSelectCustomerDatas',
        method: 'get',
        params
    })
}