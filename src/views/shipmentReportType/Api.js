import axios from '@/util/api.request';

// 获取报告类型分页列表
export const GetList = (condition, pageIndex = 1, pageSize = 20) => {
	return axios.request({
		url: `/api/zl/ShipmentReportType/GetList`,
		method: 'get',
		params: { condition, pageIndex, pageSize }
	});
};

// 根据 ID 获取报告类型详情
export const GetById = id => {
	return axios.request({
		url: `/api/zl/ShipmentReportType/GetById`,
		method: 'get',
		params: { id }
	});
};

// 新增报告类型
export const Add = data => {
	return axios.request({
		url: `/api/zl/ShipmentReportType/AddType`,
		method: 'post',
		data
	});
};

// 修改报告类型
export const Update = data => {
	return axios.request({
		url: `/api/zl/ShipmentReportType/UpdateType`,
		method: 'post',
		data
	});
};

// 删除报告类型
export const Delete = id => {
	return axios.request({
		url: `/api/zl/ShipmentReportType/DeleteType`,
		method: 'get',
		params: { id }
	});
};
