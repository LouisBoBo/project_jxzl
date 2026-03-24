import axios from '@/util/api.request'

// 分页查询会话历史
export const GetConversationHistoryList = (params) => axios.request({
	url: '/api/AI/Conversation/GetConversationHistoryList',
	method: 'get',
	params
})

// 获取会话历史详情
export const GetConversationHistoryById = (params) => axios.request({
	url: '/api/AI/Conversation/GetConversationHistoryById',
	method: 'get',
	params
})

// 新增会话历史
export const AddConversationHistory = (data) => axios.request({
	url: '/api/AI/Conversation/AddConversationHistory',
	method: 'post',
	data
})

// 修改会话历史
export const UpdateConversationHistory = (data) => axios.request({
	url: '/api/AI/Conversation/UpdateConversationHistory',
	method: 'post',
	data
})

// 删除会话历史
export const DeleteConversationHistory = (params) => axios.request({
	url: '/api/AI/Conversation/DeleteConversationHistory',
	method: 'post',
	params
})

// 获取会话历史详情
export const GetConversationHistoryMessage = (params) => axios.request({
	url: '/api/AI/Conversation/GetConversationHistoryMessage',
	method: 'get',
	params
})

// 发送消息（流式返回）
export const SendMessageToDify = (params, config = {}) => axios.request({
	url: '/api/AI/Conversation/SendMessageToDify',
	method: 'get',
	params,
	headers: { Accept: 'text/event-stream', ...(config.headers || {}) },
	responseType: 'text',
	...config
})