
import axios from '@/util/api.request'


export const GetGEProductRecords = (params) => axios.request({
  url: '/api/zl/GE/GetGEProductRecords',
  method: 'get',
  params
});

export const GetGEAlarmRecords = (params) => axios.request({
  url: '/api/zl/GE/GetGEAlarmRecords',
  method: 'get',
  params
});