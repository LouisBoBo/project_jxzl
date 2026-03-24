<template>
  <div>
    <div class="autopull-status">
      <!-- 查询条件区 -->
      <el-form :inline="true" class="search-form" size="small">
        <el-form-item label="设备在线状态">
          <el-select v-model="deviceStatus" placeholder="请选择" @change="handleStatusChange">
            <el-option label="全部" value="all" />
            <el-option label="在线" value="ONLINE" />
            <el-option label="离线" value="OFFLINE" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">查询</el-button>
          <el-button type="info" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>


      <!-- 设备状态网格 -->
      <div class="device-grid-pull">
        <div v-for="device in devices" :key="device.id" class="device-card" :class="getCardClass(device)">
          <div class="card-header">
            <el-link class="device-id" icon="el-icon-edit-outline" @click="(event) => showSetDialog(event, device)">{{ device.id }}</el-link>
            <!-- <span class="device-id">{{ device.id }}</span> -->
          </div>
          <div class="card-body">
            <div class="status-row">
              <span class="label">在线状态</span>
              <span class="value">{{ device.statusText }}</span>
            </div>
            <div class="rate-row">
              <span class="label">运行模式</span>
              <span class="value">
                <el-link style="color: blue;" v-if="device.statusText == '在线'"
                  @click="(event) => showDialog(event, device)">{{
                    device.CMES_MODEL }}</el-link>
                <span v-else>{{ device.CMES_MODEL }}</span>
              </span>
            </div>
            <div class="model-row">
              <span class="label">运行状态</span>
              <span class="value">
                <el-link style="color: blue;" v-if="device.statusText == '在线'"
                  @click="(event) => showDialog(event, device)">{{
                    device.CRUN
                  }}</el-link>
                <span v-else>{{ device.CRUN }}</span>
              </span>
            </div>

            <div class="model-row">
              <span class="label">是否放板</span>
              <span class="value">
                <el-link style="color: blue;" 
                  @click="(event) => showBoardLog(event, device)">{{
                    device.CIS_BOARD
                  }}</el-link>
                <!-- <span >{{ device.CIS_BOARD }}</span> -->
              </span>
            </div>

            <div class="status-row">
              <span class="label">最近在线时间</span>
              <span class="value">{{ device.CDATETIME_MODIFIED }}</span>
            </div>
            <!-- <div class="progress-bar">
            <el-tooltip :content="`${device.operationRate ? device.operationRate.toFixed(2) : '0.00'}%`" placement="top">
              <div class="progress" :style="{width: (device.operationRate || 0) + '%', backgroundColor: getProgressColor(device.status)}"></div>
            </el-tooltip>
          </div> -->
          </div>
        </div>
      </div>
    </div>

    <vxe-modal title="设置放板机状态" v-model="dialogVisible" width="400px" height="280px">
      <vxe-form :data="form" :title-width="100" title-align="right" style="flex:1;">
        <vxe-form-gather span="24">
          <vxe-form-item title="放板机名称" field="deviceNo" span="24" title-align="right">
            <template #default="{ data }">
              <span>{{ data.deviceNo }}</span>
            </template>
          </vxe-form-item>
          <vxe-form-item title="运行模式" field="deviceMesModel" span="24" title-align="right">
            <template #default="{ data }">
              <el-select v-model="data.deviceMesModel" size="small" style="width: 100%;">
                <el-option v-for="item in mesModelList" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </template>
          </vxe-form-item>
          <vxe-form-item title="运行状态" field="deviceRun" span="24" title-align="right">
            <template #default="{ data }">
              <el-select v-model="data.deviceRun" size="small" style="width: 100%;">
                <el-option v-for="item in deviceRunList" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </template>
          </vxe-form-item>
        </vxe-form-gather>
      </vxe-form>
      <div style="position: absolute; bottom: 10px; right: 10px">
        <vxe-button @click="() => (dialogVisible = false)" size="small">
          取消
        </vxe-button>
        <vxe-button status="primary" @click="submitData" size="small">
          提交
        </vxe-button>
      </div>
    </vxe-modal>

            <vxe-modal v-model="readLog" width="980" height="590" resize show-footer>
                <template #title>
                    <span>读码器记录</span>
                </template>
                <el-table ref="xTableSup" style="width: 100%" height="460px" class="el-table-css-height-mpc-right"
                    :data="readTable">
                    <el-table-column prop="CDATETIME_CREATED" label="读码时间" align="left" width="180"></el-table-column>
                    <el-table-column prop="EQPID" label="编号" align="left" width="80"></el-table-column>
                    <el-table-column prop="CLOT_ID" label="在制工单" align="left"></el-table-column>
                    <el-table-column prop="PANEL_LOT" label="工单料号" align="left" width="200"></el-table-column>
                    <el-table-column prop="CITEM_ID" label="读码料号" align="left" width="200"></el-table-column>
                    
                </el-table>
    
                <template #footer>
                    <el-button size="small" type="primary" @click="readLog = false">确定</el-button>
                </template>
            </vxe-modal>

            <vxe-modal v-model="showSet" width="980" height="730" resize show-footer>
                <template #title>
                    <span>设备配置</span>
                </template>
                
                <el-tabs v-model="currentConfig" >
                    <el-tab-pane label="报警管控" name="alarm">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('ALARM', 'A')"
                                style="margin-left: 15px;position: absolute;right: 120px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('ALARM', 'D')"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">全部取消</el-button>
                            <!-- <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddAlarm"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeleteAlarm"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button> -->
                        </div>
                        <el-table :data="tableDataRightAlarm" style="width: 100%" height="100hv" ref="alarmTable"
                            class="el-table-css-height-mpc-right">
                            <!-- <el-table-column type="selection"> </el-table-column> -->
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CALARM_NAME" label="报警名称" align="center"></el-table-column>
                            <el-table-column prop="CTAG_ID" label="测点编号" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => alarmCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                            
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="料号管控" name="itemNo">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('ITEM', 'A')"
                                style="margin-left: 15px;position: absolute;right: 120px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('ITEM', 'D')"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">全部取消</el-button>
                            <!-- <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddItem"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeleteItem"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button> -->
                        </div>
                        <el-table :data="tableDataRightItem" style="width: 100%" height="100hv" ref="itemTable"
                            class="el-table-css-height-mpc-right">
                            <!-- <el-table-column type="selection"> </el-table-column>-->
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CITEM_NO" label="料号名称" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => itemCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                        </el-table>
                    </el-tab-pane>

                    <el-tab-pane label="药水管控" name="potion">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('POTION', 'A')"
                                style="margin-left: 15px;position: absolute;right: 120px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('POTION', 'D')"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">全部取消</el-button>
                            <!-- <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddPotion"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeletePotion"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button> -->
                        </div>
                        <el-table :data="tableDataRightPotion" style="width: 100%" height="100hv" ref="potionTable"
                            class="el-table-css-height-mpc-right">
                            <!-- <el-table-column type="selection"> </el-table-column>-->
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CTEMPLATE_ITEM_NAME" label="化验项目名称" align="center"></el-table-column>
                            <el-table-column prop="CTEMPLATE_NAME" label="检验模板" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => potionCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                        </el-table>
                    </el-tab-pane>

                    <el-tab-pane label="其它管控" name="other">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            
                            <el-button icon="el-icon-check" type="success" size="small" @click="handleSave"
                                style="position: absolute;right: 10px;">保存</el-button>
                        </div>
                        <el-checkbox-group v-model="checkList">
                            <el-checkbox label="FIRST_CHECK">首件管控</el-checkbox>
                            <el-checkbox label="PRODUCELOG_CHECK">生产记录管控</el-checkbox>
                            <el-checkbox label="INSPECTION_CHECK">设备点检管控</el-checkbox>
                            <el-checkbox label="TIME_CHECK">放板机运行时间管控</el-checkbox>
                        </el-checkbox-group>

                        <el-divider></el-divider>

                        <div style="margin-top: 5px;" v-if="checkList.some(a => a == 'TIME_CHECK')">
                            <div style=" margin-right: 10px; display: inline">设备禁止运行时间</div>
                            <div style="display: inline">
                                <el-time-picker v-model="startTime" format="HH:mm:ss" value-format="HH:mm:ss"
                                    :picker-options="{
                                        selectableRange: '00:00:00 - 23:59:59'
                                    }"></el-time-picker>
                                -
                                <el-time-picker v-model="endTime" format="HH:mm:ss" value-format="HH:mm:ss"
                                    :picker-options="{
                                        selectableRange: '00:00:00 - 23:59:59'
                                    }"></el-time-picker>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
    
                <template #footer>
                    <el-button size="small" type="primary" @click="showSet = false">确定</el-button>
                </template>
            </vxe-modal>

  </div>
</template>

<script>
import { 
  GetMachineState, SetAndGetMachineState, GetReadRecord ,
  AddDeviceSetting,
  DeleteDeviceSetting,
  GetLinkInfo,
  GetAlarmTagList,
  AddDeviceAlarmSetting,
  DeleteAlarmLink,
  GetItemList,
  AddDeviceItemSetting,
  DeleteItemLink,
  UpdateOtherConfigs,
  GetPotionItemList,
  AddDevicePotionItemSetting,
  DeletePotionItemLink,

  SetItemState,
  SetAllState

} from './Api'

export default {
  name: 'AutoPullMachineStatus',

  data() {
    return {
      deviceStatus: 'all',
      loading: false,
      statistics: {
        actualRate: 0,
        targetRate: 85,
        yesterDaytargetRate: 85,
        startRate: 0,
        modelCount: 0,
        workingCount: 0,
        alarmCount: 0,
        stoppedCount: 0,
        offlineCount: 0
      },
      devices: [],
      allDevices: [], // 保存所有设备数据
      gridHeight: null,

      timer: "",
      dialogVisible: false,

      form: {
        deviceNo: "",
        deviceMesModel: "",
        deviceRun: ""
      },

      readLog:false,
      showSet:false,
      readTable:[],

      mesModelList: [{
        name: "MES模式",
        value: "MES模式"
      }, {
        name: "本地模式",
        value: "本地模式"
      }],

      deviceRunList: [{
        name: "运行",
        value: "运行"
      }, {
        name: "停机",
        value: "停机"
      }],

      currentConfig: "alarm", // 当前标签页
      checkList: [], // 复选框选中值

      tableDataRightAlarm:[],
      tableDataRightItem:[],
      tableDataRightPotion:[],

      currentDevice:{},
    }
  },

  methods: {
    getStatusType(status) {
      const statusMap = {
        working: 'success',
        alarm: 'danger',
        stopped: 'warning',
        standby: 'info'
      }
      return statusMap[status] || 'info'
    },

    getProgressColor(status) {
      const colorMap = {
        'working': '#2196F3', // 蓝色进度条
        'alarm': '#F56C6C',   // 红色进度条
        'stopped': '#E6A23C', // 黄色进度条
        'offline': '#404040'  // 深灰色进度条
      }
      return colorMap[status] || '#2196F3'
    },

    convertStatus(status) {
      const statusMap = {
        'WORK': 'working',
        'ALARM': 'alarm',
        'STOP': 'stopped',
        'OFFLINE': 'offline'
      }
      return statusMap[status] || 'stopped'
    },

    getStatusText(status) {
      const textMap = {
        'ONLINE': '在线',
        'OFFLINE': '离线'
      }
      return textMap[status] || '未知'
    },

    alarmCheckBoxChange(row, value){
            SetItemState({
                "type" : "ALARM",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

    itemCheckBoxChange(row, value){
            SetItemState({
                "type" : "ITEM",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

    potionCheckBoxChange(row, value){
            SetItemState({
                "type" : "POTION",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

    SetAllItemState(type, value){

            if (!this.currentDevice) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            if (value == "A"){
                SetAllState({
                "type" : type,
                "deviceParentCode" : this.currentDevice.brand,
                "state" : value
            }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                      
                       GetLinkInfo({ parentCode: this.currentDevice.brand }).then(res1 => {
                        if (res1.code == 200 && res1.data.Success) {
                            this.tableDataRightAlarm = res1.data.Datas.alarmLink
                            this.tableDataRightItem = res1.data.Datas.itemLink
                            this.tableDataRightPotion = res1.data.Datas.npItemLink

                            this.checkList = res1.data.Datas.configs

                            this.startTime = res1.data.Datas.timeRange[0]
                            this.endTime = res1.data.Datas.timeRange[1]
                           }
                          })

                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            }else{
                this.$confirm(`是否确定取消全部校验`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                SetAllState({
                "type" : type,
                "deviceParentCode" : this.currentDevice.brand,
                "state" : value
            }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                      
                      GetLinkInfo({ parentCode: this.currentDevice.brand }).then(res1 => {
                        if (res1.code == 200 && res1.data.Success) {
                            this.tableDataRightAlarm = res1.data.Datas.alarmLink
                            this.tableDataRightItem = res1.data.Datas.itemLink
                            this.tableDataRightPotion = res1.data.Datas.npItemLink

                            this.checkList = res1.data.Datas.configs

                            this.startTime = res1.data.Datas.timeRange[0]
                            this.endTime = res1.data.Datas.timeRange[1]
                           }
                          })

                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
            }
            
        },

    handleStatusChange() {
      if (this.deviceStatus === 'all') {
        this.devices = this.allDevices
      } else {

        this.devices = this.allDevices.filter(device => device.CSTATUS === this.deviceStatus)
      }
      this.updateStatistics(this.devices)
    },

    updateStatistics(devices) {
      const totalDevices = this.allDevices.length
      const workingDevices = this.allDevices.filter(d => d.CSTATUS === 'WORK').length
      const alarmDevices = devices.filter(d => d.status === 'alarm').length
      const stoppedDevices = this.allDevices.filter(d => d.CSTATUS === 'STOP').length
      const offlineDevices = this.allDevices.filter(d => d.CSTATUS === 'OFFLINE').length

      // 计算开动率：(总数-离线数)/总数
      const activeDevices = totalDevices - offlineDevices

      // 计算平均稼动率，忽略稼动率为null或0的设备
      let validDevices = devices.filter(item => item.operationRate != null && item.operationRate > 0)
      let actualRate = 0
      if (validDevices.length > 0) {
        actualRate = Math.round(validDevices.reduce((sum, item) => sum + item.operationRate, 0) / validDevices.length * 100) / 100
      }

      let yesterDayValidDevices = devices.filter(item => item.yesterDayOperationRate != null && item.yesterDayOperationRate > 0)
      let yesterDayActualRate = 0
      if (yesterDayValidDevices.length > 0) {
        yesterDayActualRate = Math.round(yesterDayValidDevices.reduce((sum, item) => sum + item.yesterDayOperationRate, 0) / yesterDayValidDevices.length * 100) / 100
      }

      this.statistics = {
        actualRate: actualRate,
        yesterDayActualRate: yesterDayActualRate,
        targetRate: 85,
        yesterDaytargetRate: 85,
        startRate: Math.round((activeDevices / totalDevices) * 100 * 100) / 100,
        modelCount: new Set(devices.filter(item => item.modelNo && item.modelNo !== '未知型号').map(item => item.modelNo)).size,
        workingCount: workingDevices,
        alarmCount: alarmDevices,
        stoppedCount: stoppedDevices,
        offlineCount: offlineDevices
      }
    },

    fetchData() {

      console.log("定时器触发")
      this.loading = true
      try {
        GetMachineState().then(res => {
          if (res.data.Datas) {
            // 处理设备数据
            this.allDevices = res.data.Datas.map(item => {


              return {
                id: item.CDEVICE_NAME,
                brand: item.CBRAND,
                CSTATUS: item.CSTATUS,
                status: item.CSTATUS,
                statusText: this.getStatusText(item.CSTATUS),
                CMES_MODEL: item.CMES_MODEL,
                CRUN: item.CRUN,
                modelNo: item.CPRODUCT_NAME || '未知型号',
                CDATETIME_MODIFIED: item.CDATETIME_MODIFIED,
                CIS_BOARD: item.CIS_BOARD
              }
            })

            // 根据当前选择的状态筛选设备
            if (this.deviceStatus === 'all') {
              this.devices = this.allDevices
            } else {
              const statusMap = {
                'work': 'WORK',
                'alarm': 'ALARM',
                'stop': 'STOP',
                'offline': 'OFFLINE'
              }
              const targetStatus = statusMap[this.deviceStatus]
              this.devices = this.allDevices.filter(device => device.CSTATUS === targetStatus)
              console.log(this.devices)
            }

            // 更新统计数据
            this.updateStatistics(this.devices)
          } else {
            this.devices = []
            this.allDevices = []
            this.statistics = {
              actualRate: 0,
              targetRate: 85,
              yesterDaytargetRate: 85,
              startRate: 0,
              modelCount: 0,
              workingCount: 0,
              alarmCount: 0,
              stoppedCount: 0,
              offlineCount: 0
            }
          }
        })

      } catch (error) {
        this.$message.error('获取数据失败')
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    showSetDialog(event, deviceInfo){

      this.currentDevice = deviceInfo

      GetLinkInfo({ parentCode: deviceInfo.brand }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRightAlarm = res.data.Datas.alarmLink
                    this.tableDataRightItem = res.data.Datas.itemLink
                    this.tableDataRightPotion = res.data.Datas.npItemLink

                    this.checkList = res.data.Datas.configs

                    this.startTime = res.data.Datas.timeRange[0]
                    this.endTime = res.data.Datas.timeRange[1]
                }
            })

      this.showSet = true
    },

    showDialog(event, deviceInfo) {

      console.log("###", deviceInfo)
      this.form = {
        deviceNo: deviceInfo.brand + "-放板机",
        deviceMesModel: deviceInfo.CMES_MODEL,
        deviceRun: deviceInfo.CRUN == "运行中" ? "运行" : "停机"
      }

      this.dialogVisible = true
    },

    showBoardLog(event, deviceInfo) {

      console.log("###", deviceInfo.brand)

      //读取读码记录
      GetReadRecord({
        machineName: deviceInfo.brand
      }).then(res => {
          if (res.code == 200 && res.data.Success) {
            this.readTable = res.data.Datas
            this.readLog = true
          } else {
            this.$message.error(res.data.Content)
          }
        })

      
    },

    //提交
    submitData() {
      if (!this.form.deviceNo) {
        this.$message.warning("放板机名称不能为空")
        return
      }

      if (!this.form.deviceMesModel) {
        this.$message.warning("运行模式不能为空")
        return
      }

      if (!this.form.deviceRun) {
        this.$message.warning("运行状态不能为空")
        return
      }

      this.$confirm(`将修改${this.form.deviceNo}的状态，确定提交吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        SetAndGetMachineState({
          machineName: this.form.deviceNo,
          modelValue: this.form.deviceMesModel,
          runValue: this.form.deviceRun
        }).then(res => {
          if (res.code == 200 && res.data.Success) {
            this.allDevices = res.data.Datas.map(item => {
              return {
                id: item.CDEVICE_NAME,
                brand: item.CBRAND,
                CSTATUS: item.CSTATUS,
                status: item.CSTATUS,
                statusText: this.getStatusText(item.CSTATUS),
                CMES_MODEL: item.CMES_MODEL,
                CRUN: item.CRUN,
                modelNo: item.CPRODUCT_NAME || '未知型号',
                CDATETIME_MODIFIED: item.CDATETIME_MODIFIED
              }
            })

            // 根据当前选择的状态筛选设备
            if (this.deviceStatus === 'all') {
              this.devices = this.allDevices
            } else {
              const statusMap = {
                'work': 'WORK',
                'alarm': 'ALARM',
                'stop': 'STOP',
                'offline': 'OFFLINE'
              }
              const targetStatus = statusMap[this.deviceStatus]
              this.devices = this.allDevices.filter(device => device.CSTATUS === targetStatus)
              console.log(this.devices)
            }

            // 更新统计数据
            this.updateStatistics(this.devices)

            this.$message.success(res.data.Content)
            this.dialogVisible = false
          } else {
            this.$message.error(res.data.Content)
          }
        })
      })


    },

    resetQuery() {
      this.deviceStatus = 'all'
      this.fetchData()
    },

    calculateGridHeight() {
      const totalHeight = document.querySelector('.autopull-status').offsetHeight
      const searchHeight = document.querySelector('.search-form').offsetHeight
      const overviewHeight = document.querySelector('.status-overview').offsetHeight
      this.gridHeight = totalHeight - searchHeight - overviewHeight - 45
    },

    getCardClass(device) {
      return {
        'status-working': device.status === 'ONLINE' && device.CRUN === '运行中',
        'status-offline': device.status === 'OFFLINE',
        'status-stopped': device.status === 'ONLINE' && device.CRUN !== '运行中',
      }
    },

    isOverflow(text) {
      // 判断文本是否超出显示范围
      const span = document.createElement('span')
      span.style.cssText = 'position:absolute; visibility:hidden; white-space:nowrap;'
      span.textContent = text
      document.body.appendChild(span)
      const width = span.offsetWidth
      document.body.removeChild(span)
      return width > 120 // 120px为预估的显示宽度，可根据实际情况调整
    }
  },

  mounted() {
    this.fetchData()
    //this.calculateGridHeight()

    this.timer = setInterval(() => this.fetchData(), 60000);    //一分钟
    window.addEventListener('resize', this.calculateGridHeight)


  },

  beforeDestroy() {

    clearInterval(this.timer);

    window.removeEventListener('resize', this.calculateGridHeight)
  }
}
</script>

<style lang="scss" scoped>
.autopull-status {
  height: calc(100vh - 133px);
  padding: 5px;
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: #FFFFFF;

  .search-form {
    text-align: right;
    margin-bottom: 10px;

    .el-form-item {
      margin-bottom: 0;
      margin-right: 15px;

      &:last-child {
        margin-right: 0;
      }

      &__label {
        font-weight: normal;
        padding-right: 8px;
      }
    }
  }

  .status-overview {
    margin-bottom: 5px;
    width: 100%;

    ::v-deep .el-card {
      height: 70px;
      border-radius: 8px;

      .el-card__body {
        padding: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .overview-item {
      text-align: center;
      width: 100%;
      padding: 8px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      position: relative;

      &.rate-item {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding: 5px 15px;

        .label {
          position: absolute;
          top: 5px;
          left: 15px;
          margin: 0;
          color: #606266;
          font-size: 14px;
          font-weight: bold;
        }

        .values {
          margin-top: 15px;
          text-align: left;
          transition: all 0.3s ease;

          &.reached {
            .actual {
              color: #67C23A;
            }

            .target {
              color: #67C23A;
              opacity: 0.8;
            }
          }

          .actual {
            color: #E6A23C;
            font-size: 20px;
            font-weight: bold;
            line-height: 1.2;
          }

          .target {
            color: #67C23A;
            opacity: 0.8;
            font-size: 13px;
          }
        }

        .progress-circle {
          margin-left: 10px;
        }
      }

      &.model-item {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding: 5px 15px;

        .label {
          position: absolute;
          top: 5px;
          left: 15px;
          margin: 0;
          color: #606266;
          font-size: 14px;
          font-weight: bold;
        }

        .model-count {
          margin-top: 15px;
          text-align: left;

          .number {
            color: #303133;
            font-size: 24px;
            font-weight: bold;
          }

          .unit {
            color: #909399;
            font-size: 14px;
            margin-left: 4px;
          }
        }

        .model-icon {
          font-size: 40px;
          color: #409EFF;
          opacity: 0.8;
          margin-left: 15px;
        }
      }

      &.working {
        background-color: #90EE90;
        border: 2px solid #006400;
        border-radius: 4px;

        .value {
          color: #000000;
        }
      }

      &.alarm {
        background-color: #FF0000;
        border: 2px solid #8B0000;
        border-radius: 4px;

        .value {
          color: #000000;
        }
      }

      &.stopped {
        background-color: #FFD700;
        border: 2px solid #B8860B;
        border-radius: 4px;

        .value {
          color: #000000;
        }
      }

      &.offline {
        background-color: #808080;
        border: 2px solid #404040;
        border-radius: 4px;

        .value {
          color: #000000;
        }
      }

      &.total {
        background-color: #409EFF;
        border: 2px solid #404040;
        border-radius: 4px;

        .value {
          color: #000000;
        }
      }
    }
  }

  .device-grid-pull {
    flex: 1;
    overflow-y: auto;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 5px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.1);
    padding: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    .device-card {
      border: 3px solid #000;
      border-radius: 8px;
      overflow: hidden;
      height: 130px;
      display: flex;
      flex-direction: column;
      padding: 5px;

      &.status-working {
        background-color: #90EE90;
        border-color: #006400;
      }

      &.status-alarm {
        background-color: #FF0000;
        border-color: #8B0000;
      }

      &.status-stopped {
        background-color: #FFD700;
        border-color: #B8860B;
      }

      &.status-offline {
        background-color: #808080;
        border-color: #404040;
      }

      .card-header {
        flex: 1;
        display: flex;
        margin-bottom: 2px;

        justify-content: space-between;
        align-items: flex-start;

        .device-id {

          font-size: 16px;
          font-weight: bold;
          color: #000;
        }

        .brand {

          color: #000;
          font-size: 16px;
          font-weight: bold;
          text-align: right;
          flex: 1;
          line-height: 1.3;
        }
      }

      .card-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;

        .status-row,
        .rate-row,
        .model-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          min-height: 20px;
          padding: 1px 0;

          .label {
            color: #000;
            font-size: 14px;
            flex-shrink: 0;
            margin-right: 8px;
            line-height: 1.3;
          }

          .value {
            color: #000;
            font-size: 14px;
            font-weight: bold;
            text-align: right;
            flex: 1;
            line-height: 1.3;

            &.model-value {
              max-width: 140px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: normal;
              word-break: break-all;
              min-height: 36px;
            }
          }
        }

        .progress-bar {
          height: 16px;
          background: #FFFFFF;
          border-radius: 0;
          overflow: hidden;
          margin-top: auto;
          margin-bottom: 4px;
          border: 2px solid #000;

          .progress {
            height: 100%;
            transition: width 0.3s ease;
          }
        }
      }
    }
  }
}
</style>