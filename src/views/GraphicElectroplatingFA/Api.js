import axios from '@/util/api.request'


//获得列表
export const GetTxddData = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetTxddData',
        method: 'get',
        params
    })
}
//详情
export const GetTxddDetail = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetTxddDetail',
        method: 'get',
        params
    })
}
//产品
export const GetItemList = (params) => {
    return axios.request({
        url:'/api/reject/Common/GetItemList',
        method: 'get',
        params
    })
}
//产品带出明细
export const GetTxddMi = (params) => {
    return axios.request({
        url:'/api/zl/Fa/GetTxddMi',
        method: 'get',
        params
    })
}
//提交
export const AddData = (data) => {
    return axios.request({
        url:'/api/zl/Fa/AddData',
        method: 'post',
        data
    })
}
//修改
export const UpdateData = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData',
        method: 'post',
        data
    })
}
//删除
export const DeleteData = (data) => {
    return axios.request({
        url:'/api/zl/Fa/DeleteData',
        method: 'post',
        data
    })
}


//挂板方式提交
export const UpdateData1 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData1',
        method: 'post',
        data
    })
}



//电镀参数提交
export const UpdateData2 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData2',
        method: 'post',
        data
    })
}


//切片表铜/孔铜厚度测量提交
export const UpdateData3 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData3',
        method: 'post',
        data
    })
}

// 阻抗测试结果提交
export const UpdateData4 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData4',
        method: 'post',
        data
    })
}

// 蚀刻后线宽提交
export const UpdateData5 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData5',
        method: 'post',
        data
    })
}


// 蚀刻后孔径测量提交
export const UpdateData6 = (data) => {
    return axios.request({
        url:'/api/zl/Fa/UpdateData6',
        method: 'post',
        data
    })
}
