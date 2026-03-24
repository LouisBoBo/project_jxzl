import axios from '@/util/api.request'


// 获取组别
export const GetGroups = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/GetGroups',
        method: 'get',
        params
    })
}




// 添加分组
export const AddGroup = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/AddGroup',
        method: 'get',
        params
    })
}


// 删除分组
export const DeleteGroup = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/DeleteGroup',
        method: 'get',
        params
    })
}


// 查找关联的用户
export const GetGroupsLinkUser = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/GetGroupsLinkUser',
        method: 'get',
        params
    })
}



// 人员下拉框
export const GetUserList = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/GetUserList',
        method: 'get',
        params
    })
}


// 增加关联
export const AddLink = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/AddLink',
        method: 'get',
        params
    })
}

// 删除关联
export const DeleteLink = (params) => {
    return axios.request({
        url:'/api/zl/MaterialGroups/DeleteLink',
        method: 'get',
        params
    })
}
