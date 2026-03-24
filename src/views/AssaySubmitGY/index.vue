<template lang="">
  <div :class="isCilent ? 'AssaySubmitGY AssaySubmitGY1' : 'AssaySubmitGY'">
      <!-- 表头 -->
      <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #tools>
              <div style="display: flex">
                  <div style="display:flex;align-items:center;">
                        <span>工作中心：</span>
                        <el-select
                          :filter-method="remoteGetWcLikeData" 
                          @focus="remoteGetWcLikeData('')"
                          @change="getMedicine"
                          placeholder="请选择工作中心"
                          filterable
                          style="width: 60%"
                          v-model="workCenter"
                          size="mini"
                        >
                          <el-option
                            v-for="item in workCenterTemp"
                            :key="item.Code"
                            :label="item.CWC_NAME"
                            :value="item.CID"
                          >
                          </el-option>
                        </el-select>
                  </div>
                  <div style="display:flex;align-items:center;">
                      <span>药水缸：</span>
                      <el-select
                        clearable
                        :filter-method="getMedicineByValue"
                        @focus="GetMtLikeDataByWc"
                        filterable
                        style="width: 70%"
                        size="mini"
                        v-model="medicine"
                        >
                        <el-option
                          v-for="item in allMedicine"
                          :key="item.CID"
                          :label="item.CMEDICINE_TANK_NAME"
                          :value="item.CID"
                        >
                        </el-option>
                      </el-select>
                  </div>
                  <div style="display:flex;align-items:center;">
                      <span>化验模板：</span>
                      <el-input
                          style="width: 70%"
                          size="small"
                          placeholder="请输入化验模板"
                          v-model="templateInput"
                          clearable>
                      </el-input>
                  </div>
            
                  <div style="display:flex;align-items:center;margin-left: 20px; width: 40%">
                    <span>时间：</span>
                    <el-date-picker
                      style="width:84%;"
                      size="mini"
                      value-format="yyyy-MM-dd HH:mm:ss"
                      v-model="dataValue"
                      type="datetimerange"
                      align="right"
                      :default-time="[timeDate, timeDate === '20:00:00' ? '08:00:00' : '20:00:00',
                      ]">
                    </el-date-picker>
                  </div>
                  <div style="margin-right: 20px; display: flex">
                    <vxe-button
                      size="mini"
                      status="primary"
                      content="查询"
                      @click="queryButton"
                      icon="el-icon-search"
                    ></vxe-button>
                    <vxe-button
                      status="info"
                      content="重置"
                      @click="reset"
                      icon="el-icon-refresh-right"
                      size="mini"
                    ></vxe-button>
                  </div>
              </div>
          </template>
      </vxe-toolbar>
      <!-- 表单 -->
      <vxe-table border ref="xTable1" 
        :loading="loading"
        :data="tableData" 
        @cell-dblclick="handleTableRow"
        resizable
        :row-config="{isHover: true, isCurrent:true}"
        show-overflow
       >
        <vxe-column sortable title="工作中心编码" field="CWC_NO" sortable> </vxe-column>
        <vxe-column sortable field="CWC_NAME" title="工作中心名称" sortable> </vxe-column>
        <vxe-column sortable field="CMEDICINE_TANK_NO" title="药水缸编码" sortable></vxe-column>
        <vxe-column sortable field="CMEDICINE_TANK_NAME" title="药水缸名称" sortable></vxe-column>
        <vxe-column sortable field="CTEMPLATE_NAME" title="化验模板" sortable></vxe-column>
        <vxe-column sortable field="CTASK_TAG" title="任务" width="150" sortable></vxe-column>
        <vxe-column sortable title="任务有效期" sortable>
          <template #default="{row}">   
              <span>{{moment(row.CTASK_STAND_TIME_S).format('YYYY-MM-DD HH:mm:ss')}}~{{moment(row.CTASK_STAND_TIME_E).format('YYYY-MM-DD HH:mm:ss')}}</span>       
          </template>
        </vxe-column>

        <vxe-column sortable title="操作" width="6%">
          <template #default="{row}">
              <el-button type="text" @click.stop="testBtn(row)" v-if="row.CTASK_STATUS === 0" :disabled="disableTime < new Date(row.CTASK_STAND_TIME_S).getTime()">化验</el-button>
          </template>
        </vxe-column>     
      </vxe-table>     
              <!-- 分页 -->
      <vxe-pager
          align="right"
          size="small"
          @page-change="pageChange"
          :current-page.sync="pageParams.currentPage"
          :page-size.sync="pageParams.pageSize"
          :total="pageParams.totalResult"
          :layouts="[
              'PrevJump',
              'PrevPage',
              'JumpNumber',
              'NextPage',
              'NextJump',
              'Sizes',
              'FullJump',
              'Total',
          ]"
          >
      </vxe-pager> 

           <!-- 编辑弹窗 -->
    <vxe-modal fullscreen v-model="showEdit" v-if="showEdit" width="1270" @close="close('form')" >
        <template #title>
          <span>化验录入</span>
        </template>
        <template #default>
            <div style="display:flex;margin-bottom:20px;justify-content:space-around">
                <div style="display:flex; width:240px;align-items:center">
                 <span style="width:80px">药水缸：</span>
                 <el-input  
                    size="mini"
                    v-model="editForm.CMEDICINE_TANK_NAME" 
                    disabled/>
                </div>
                <div style="display:flex;width:240px;align-items:center">
                 <span style="width:100px">化验模板：</span>
                 <el-input  
                    size="mini"
                    v-model="editForm.CTEMPLATE_NAME" 
                    disabled/>
                </div>
                <div style="display:flex;width:200px;align-items:center">
                 <span style="width:110px">开线前分析：</span>
                 <el-checkbox v-model="checked"></el-checkbox>
                </div>
                <div style="display:flex; width:240px;align-items:center">
                  <span style="width:30%">备注：</span>
                  <el-input size='mini' v-model="editForm.CREMARK"/>
              </div>            
            </div>     
            <vxe-table
                ref="xTable2"
                border
                align="center"
                :row-style="rowStyle"
                show-overflow
                keep-source
                :loading="loading1"
                :column-config="{ resizable: true }"
                :row-config="{ isHover: true}"
                :data="tableData1"
                :edit-config="{
                  trigger: 'click',
                  mode: 'cell',
                  // showStatus: true,
                  // activeMethod: activeRowMethod,
                }"
                >
                <vxe-column sortable
                  align="left"
                  width="80"
                  field="CSEQ"
                  title="序号"
                  fixed="left"
                >
                </vxe-column>
                <vxe-column sortable
                  align="left"
                  width="120"
                  field="CTEMPLATE_ITEM_NAME"
                  title="项目名称"
                  fixed="left"
                >
                </vxe-column>
                <vxe-column sortable
                  align="left"
                  width="100"
                  field="CTEMPLATE_ITEM_DESC"
                  title="项目描述"
                  fixed="left"
                > 
                </vxe-column>
                <vxe-column sortable
                  align="left"
                  width="90"
                  field="CUNIT"
                  title="单位"
                >
                </vxe-column> 
                <vxe-column sortable
                  align="left"
                  width="120"
                  field="CINPUT_TYPE"                  
                  title="始值"
                >   
                <template #default="{row}">
                  <!-- :disabled="row.CINPUT_FORMULA===null ? true : false" -->

                  <el-input 
                      :disabled="row.CINPUT_TYPE !== 1 ? true : (row.CINPUT_FORMULA===null ? true : false)"
                      @change='changestatus(row)' 
                      v-model="row.CSTART_VALUE" 
                   ></el-input>       
                </template>   
                </vxe-column>    
                <vxe-column sortable
                  align="left"
                  width="120"
                  title="终值"
                >   
                <template #default="{row}">
                  <el-input
                    @change='changestatus(row)' 
                    v-model="row.CEND_VALUE" 
                    :disabled="row.CINPUT_TYPE !== 1 ? true : (row.CINPUT_FORMULA===null ? true : false)"
                   ></el-input>       
                  </template>   
                </vxe-column>

                <vxe-column sortable
                  align="left"
                  width="120"
                  title="滴定值"
                >   
                <template #default="{row}">
                  <el-input 
                      @change='gettitration(row)' 
                      v-model="row.CTITRATION_VALUE" 
                      :disabled="row.CINPUT_TYPE !== 1 ? true : (row.CINPUT_FORMULA!=null&&row.CINPUT_FORMULA.indexOf('C')>-1 ? false : true)"
                  ></el-input>       
                  </template>   
                </vxe-column>


                <vxe-column sortable
                  align="left"
                  width="120"
                  field='CINPUT_VALUE'
                  title="化验值"    
                >   
                    <template #default="{row}">
                        <!-- 数字框 -->
                        <el-input 
                              v-model="row.CINPUT_VALUE" 
                              @change='changevalue(row)'
                              v-if="row.CINPUT_TYPE == 1"/>
                          <!-- 文本框 -->
                          <el-input  
                              type="textarea"
                              :autosize="{ minRows: 2, maxRows: 4}"
                              v-model="row.CINPUT_VALUE" 
                              v-else-if="row.CINPUT_TYPE == 0"/>
                          <!-- 下拉框 -->
                          <el-select 
                              v-model="row.CINPUT_VALUE" 
                              placeholder="请选择"  
                              v-else-if="row.CINPUT_TYPE == 4">
                              <el-option

                              v-for="(item,index) in row.CLIST_SOURCE?.split(';')"
                              :key="index"
                              :label='item'
                              :value="item">
                              </el-option>
                          </el-select>

                          <!-- 可新增下拉框 -->
                          <el-select
                       
                              v-else-if="row.CINPUT_TYPE == 5"
                              v-model="row.CINPUT_VALUE"
                              multiple
                              filterable
                              allow-create
                              default-first-option
                              placeholder="请选择">
                          <el-option
                                  v-for="(item,index) in row.CLIST_SOURCE?.split(';')"
                                  :key="index"
                                  :label="item"
                                  :value="item">
                              </el-option>
                          </el-select>

                          <!-- 下拉框 -->
                          <el-select 
                              v-model="row.CINPUT_VALUE" 
                              multiple 
                              placeholder="请选择" 
                              v-else-if="row.CINPUT_TYPE==6">
                              <el-option
                                  v-for="(item,index) in  row.CLIST_SOURCE?.split(';')"
                                  :key="index"
                                  :label="item"
                                  :value="item">
                              </el-option>
                          </el-select>

                          <!-- 单选框 -->
                          <div  
                              style="width:100%;word-wrap: break-word;white-space: pre-wrap;"
                              v-else-if="row.CINPUT_TYPE == 8" >
                              <el-radio-group 
                                  v-model="row.CINPUT_VALUE">
                              <el-radio 
                                  v-for="(item,index) in row.CLIST_SOURCE?.split(';')" 
                                  :label="item" 
                                  :id="index"></el-radio>
                              </el-radio-group>
                          </div>

                          <!-- 日期框 -->
                          <el-date-picker
                              style="width:100%"
                              v-else-if="row.CINPUT_TYPE == 2"
                              v-model="row.CINPUT_VALUE"
                              type="date"
                              format="dd/MM/yyyy"
                              value-format="dd/MM/yyyy"
                              placeholder="选择日期">
                          </el-date-picker>

                      <!-- <vxe-input 
                          v-model="row.CINPUT_VALUE" 
                          type="Number"
                          @change='changevalue(row)'
                       ></vxe-input>                      -->
                    </template>                  
                </vxe-column>
                <vxe-column sortable
                  align="left"
                  width="110"
                  title="补加量"
                  :edit-render="{}"
                >   
                <template #default="{row}">
                   <span>{{ row.CINPUT_VALUE * 1 > row.CALARM_MAX_VALUE ? '调整' : row.CREPLENISHMENT }}</span>
                </template>  
                <template #edit="{row}">
                  <vxe-input v-model="row.CREPLENISHMENT" type="Number" ></vxe-input>      
                </template>
                </vxe-column> 


                <vxe-column sortable
                  align="left"
                  width="110"
                  title="备注"
                  :edit-render="{}"
                >   
                <template #default="{row}">
                
                
                   <span>{{ row.CREMARK}}</span>
                </template>  
                <template #edit="{row}">
                  <vxe-input v-model="row.CREMARK" type="text" ></vxe-input>      
                </template>
                </vxe-column> 


                <vxe-column sortable
                  align="left"
                  width="100"             
                  title="工艺范围"
                >
                <template #default="{row}">
                <span>
                  {{row.CSTANDARD_MIN_VALUE}}-{{row.CSTANDARD_MAX_VALUE}}</span>

              </template>
                </vxe-column>
                <vxe-column sortable
                  align="left"
                  width="120"           
                  title="管控范围"
                >
                <template #default="{row}">

                  <span>{{row.CALARM_MIN_VALUE}} - {{row.CALARM_MAX_VALUE}}</span>

               </template>
                </vxe-column>         
                <vxe-column sortable
                  align="left"
                  width="100"
                  field="CIS_MUST"
                  title="是否必填"
                >
                <template #default="{row}">
                <span>{{row.CIS_MUST == 'Y' ? '是' : '否'}}</span>
              </template>
                </vxe-column>
      
              </vxe-table>
              <div style="display:flex;margin-bottom:20px;justify-content:end;margin-top:20px;">          
                    <div style="display:flex;align-items:center;">
                        <el-button type="primary" @click="SaveBtn" :disabled="isDisabled">提交</el-button>
                        <el-button @click="close">取消</el-button>
                    </div>            
              </div>
          </template>
      </vxe-modal>
     
  </div>
  </div>
</template>
<script>

import {
GetWaitAssayData,
GetWcLikeData,
GetMtLikeDataByWc,
GetTaskTempItems,
Save
} from "./Api";
import { getCookie } from "@/util/setStore";
import VXETable from "vxe-table";
import moment from "moment";
export default {
name: "AssaySubmitGY",
components: {},
data() {
  return {
    moment,
    timer: "", //计时器
    timer1: "", //计时器
    isDisabled: false,
    workCenter: "", // 打码方式
    medicine: "",
    result: "",
    allMedicine: [],
    dataValue: [],
    tableData: [],
    tableData1: [],
    editForm: {},
    loading: false,
    loading1: false,
    checked: false,
    templateInput: '',
    pageParams: {
      currentPage: 1,
      pageSize: 10,
      totalResult: 0,
    }, //分页
    workCenterTemp: [], //工作中心      
    showEdit: false, //弹窗  
    disableTime: new Date().getTime()
  };
},

computed: {
  isCilent() {
    return getCookie("client") ? true : false;
  },
  timeDate() {
    let timeDate = new Date();
    let H = timeDate.getHours();
    let M = timeDate.getMonth() + 1;
    let D = timeDate.getDate();
    M = M < 10 ? "0" + M : M;
    D = D < 10 ? "0" + D : D;
    if (H >= 8 && H < 20) {
      return "08:00:00";
    } else {
      return "20:00:00";
    }
  },

},

created() {
  this.setTimeValue()
  this.GetWaitAssayData()
  this.GetWcLikeData() // 工作中心       
},

beforeDestroy() {
  clearInterval(this.timer1)
},
mounted() {
  this.changeDisableTime()
},
methods: {
  changevalue(row) {

    this.tableData1.forEach(item => {
        if(row.CID==item.CID&&item.CIS_CHECK_RESULT=='Y'){
          let inputValue = Number(item.CINPUT_VALUE);
            let standardMin = Number(item.CSTANDARD_MIN_VALUE);
            let standardMax = Number(item.CSTANDARD_MAX_VALUE);
            // 判断条件并设置 CRESULT 的值
            if ((inputValue < standardMin || inputValue > standardMax)) {
                item.CRESULT = "0";
            } else {
                item.CRESULT = "1";
            }
        }
           
        });
    this.getCREPLENISHMENT(row)
  },
  changestatus(row) {
    this.getCFORMULA(row)
    this.getCREPLENISHMENT(row)
  },
  gettitration(row) {

    if (row.CFORMULA !== null) {
      row.CFORMULA = row.CFORMULA.trim().replace(/（/g, '(') || row.CFORMULA.trim().replace(/）/g, ')')
    }
    let text = 0
    let C = row.CTITRATION_VALUE

    if (C != null && C != '') {
      text = eval(row.CINPUT_FORMULA)

      row.CINPUT_VALUE = Number(text).toFixed(3)
    } else {
      text = 0
    }

    if (row.CINPUT_VALUE *1 >= row.CALARM_MIN_VALUE && row.CINPUT_VALUE * 1 <= row.CALARM_MAX_VALUE) {
      this.$set(row,'CREPLENISHMENT',0)

    }


    this.getCREPLENISHMENT(row)
  },
  changeDisableTime() {
    this.timer1 = setInterval(() => {

      this.disableTime = new Date().getTime()
    }, 300000);
  },


  // 获得补加量
  getCREPLENISHMENT(row) {

    if (row.CFORMULA !== null) {
      row.CFORMULA = row.CFORMULA.trim().replace(/（/g, '(') || row.CFORMULA.trim().replace(/）/g, ')')
    }

    let getText = 0
    let X = row.CINPUT_VALUE
    let num = null

    if (row.CFORMULA == "" || row.CFORMULA == " " || row.CFORMULA == null) {
      row.CREPLENISHMENT = 0
      // return
    } else if (X != 0 && X != null && X != '') {
      getText = eval(row.CFORMULA)
      
      row.CREPLENISHMENT = Number(getText).toFixed(3)
    } else {
      getText = 0
      row.CREPLENISHMENT = 0
    }

    if (row.CINPUT_VALUE *1 >= row.CALARM_MIN_VALUE && row.CINPUT_VALUE * 1 <= row.CALARM_MAX_VALUE) {
      this.$set(row,'CREPLENISHMENT',0)

    }
    console.log(row.CINPUT_VALUE * 1 > row.CALARM_MAX_VALUE);
    // else if(row.CINPUT_VALUE * 1 > row.CALARM_MAX_VALUE){
    //   row.CREPLENISHMENT = '调整'
    // }


 

  },
  //获得化验
  getCFORMULA(row) {
    if (row.CINPUT_FORMULA !== null) {
      row.CINPUT_FORMULA = row.CINPUT_FORMULA.trim().replace(/（/g, '(') || row.CINPUT_FORMULA.trim().replace(/）/g, ')')
    }
    let text = 0
    let A = row.CSTART_VALUE * 1
    let B = row.CEND_VALUE * 1
    
    if (A != null && B != null && A != '' && B != '') {
      text = eval(row.CINPUT_FORMULA)

      row.CINPUT_VALUE = Number(text).toFixed(3)
    } else {
      text = 0
    }

    if (row.CINPUT_VALUE *1 >= row.CALARM_MIN_VALUE && row.CINPUT_VALUE * 1 <= row.CALARM_MAX_VALUE) {
      this.$set(row,'CREPLENISHMENT',0)
    }
    console.log(row.CINPUT_VALUE * 1 > row.CALARM_MAX_VALUE);
  },
  // 提交
  SaveBtn() {
    let data =  this.tableData1.filter((item,index)=>{
      return item.CIS_MUST=== 'Y' && !item.CINPUT_VALUE
    })
    if(data.length > 0){
      this.$message.error('请填写必填项的化验值')
      return
    }
    let filterInput = this.tableData1.filter((item, index) => {
      return item.CINPUT_VALUE === null || item.CINPUT_VALUE === ''
    })
    if (filterInput.length >= 1) {
     
      this.$confirm('未填化验结果，是否继续提交?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          // 循环遍历每个对象 
          this.tableData1.forEach(item => {
              let inputValue = Number(item.CINPUT_VALUE);
              let standardMin = Number(item.CSTANDARD_MIN_VALUE);
              let standardMax = Number(item.CSTANDARD_MAX_VALUE);
           

              // 判断条件并设置 CRESULT 的值
              if ( inputValue && (inputValue < standardMin || inputValue > standardMax)) {
                  item.CRESULT = "0";
              } else {
                  item.CRESULT = "1";
              }
          });

          let filterRes = this.tableData1.filter(item=>{
              let inputValue = Number(item.CINPUT_VALUE);
              let standardMin = Number(item.CSTANDARD_MIN_VALUE);
              let standardMax = Number(item.CSTANDARD_MAX_VALUE);
           

            return (inputValue < standardMin || inputValue > standardMax)
          })
    

              if (filterRes.length > 0) {
              this.$confirm('当前化验值不在范围内, 是否提交?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }).then(() => {
                this.Save()
              }).catch(() => {
                this.$message({
                  type: 'info',
                  message: '已取消提交'
                });
              });
              } else {
              this.Save()
              }

        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消提交'
          });
        });
     
    } else {
        // 循环遍历每个对象
        this.tableData1.forEach(item => {
            let inputValue = Number(item.CINPUT_VALUE);
            let standardMin = Number(item.CSTANDARD_MIN_VALUE);
            let standardMax = Number(item.CSTANDARD_MAX_VALUE);
           

            // 判断条件并设置 CRESULT 的值
            if (  inputValue && (inputValue < standardMin || inputValue > standardMax)) {
                item.CRESULT = "0";
            } else {
                item.CRESULT = "1";
            }
        });
 
        let filterRes = this.tableData1.filter(item=>{
              let inputValue = Number(item.CINPUT_VALUE);
              let standardMin = Number(item.CSTANDARD_MIN_VALUE);
              let standardMax = Number(item.CSTANDARD_MAX_VALUE);
             

            return (inputValue < standardMin || inputValue > standardMax)
          })
    
          console.log(filterRes);
      if (filterRes.length > 0) {
        this.$confirm('当前化验值不在范围内, 是否提交?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {

          this.Save()
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消提交'
          });
        });
      } else {
        this.Save()
      }

    }
  },
  Save() {
    this.isDisabled = true

    let data = [{
      log: {
        ...this.editForm,
        CASSAY_USER: 'PC',
        CIS_OPEN_LINE: this.checked ? 'Y' : 'N'
      },
      logItems: this.tableData1
    }]
    Save(data).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.$message.success(res.data.Content)
        this.showEdit = false
        this.GetWaitAssayData()
      } else {
        this.$message.error(res.data.Content)
      }
      this.isDisabled = false
    })
  },
  close() {
    this.showEdit = false
  },
  // 点击一整行显示弹窗
  handleTableRow({ row }) {
    if (this.disableTime < new Date(row.CTASK_STAND_TIME_S).getTime()) {

    } else {
      this.testBtn(row)
    }

  },
  // 化验按钮
  testBtn(row) {
    console.log(row);
    this.editForm = Object.assign({}, row)
    this.showEdit = true
    GetTaskTempItems({ taskIds: row.CID }).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.tableData1 = res.data.Datas
        this.tableData1.forEach(element => {
            if(element.CINPUT_FORMULA.indexOf('A')>-1){
              element.CSTART_VALUE=0
            }
          });
      } else {
        this.$message.error(res.data.Content)
      }
    })
  },
  close() {
    this.showEdit = false
  },
  getMedicine(val) {
    // this.getMedicineByValue(val)
  },
  // 模糊搜索药水缸下拉框 
  getMedicineByValue(val) {
    let params = {
      wcId: this.workCenter === '' ? '0' : this.workCenter,
      condition: val,
      number: 80
    }
    GetMtLikeDataByWc(params).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.allMedicine = res.data.Datas
      } else {
        this.$message.error(res.data.Content)
      }
    })
  },

  // 药水缸下拉框
  GetMtLikeDataByWc() {
    let params = {
      wcId: this.workCenter === '' ? '0' : this.workCenter,
      condition: this.medicine,
      number: 20
    }
    GetMtLikeDataByWc(params).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.allMedicine = res.data.Datas
      } else {
        this.$message.error(res.data.Content)
      }
    })
  },
  // 模糊搜索工作中心
  remoteGetWcLikeData(val) {
    this.workCenter = val
    clearTimeout(this.timer);
    setTimeout(() => {
      let params = {
        condition: val,
        number: 20
      }
      GetWcLikeData(params).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.workCenterTemp = res.data.Datas
        } else {
          this.$message.error(res.data.Content)
        }
      })
    }, 300);
  },

  // 工作中心数据获取
  GetWcLikeData() {
    let params = {
      condition: this.workCenter,
      number: 20
    }
    GetWcLikeData(params).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.workCenterTemp = res.data.Datas
      } else {
        this.$message.error(res.data.Content)
      }
    })
  },
  // 获取列表数据 
  GetWaitAssayData() {
    let params = {
      wcId: this.workCenter == '' ? 0 : this.workCenter,
      mtId: this.medicine == '' ? 0 : this.medicine,
      template: this.templateInput,
      startDt: this.dataValue[0],
      endDt: this.dataValue[1],
      pageIndex: this.pageParams.currentPage,
      pageSize: this.pageParams.pageSize
    }
    GetWaitAssayData(params).then(res => {
      if (res.code == 200 && res.data.Success) {
        this.tableData = res.data.Datas
        this.pageParams.totalResult = res.data.TotalRows
        this.loading = false
      } else {
        this.$message.error(res.data.Content)
      }
      this.loading = false
    })
  },

  setTimeValue() {
    let timeDate = new Date();
    let Y = timeDate.getFullYear();
    let H = timeDate.getHours();
    let M = timeDate.getMonth() + 1;
    let D = timeDate.getDate();
    M = M < 10 ? "0" + M : M;
    D = D < 10 ? "0" + D : D;
    if (this.timeDate == '08:00:00') {
      this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`
      this.dataValue[1] = `${Y}-${M}-${D} ${this.timeDate === '20:00:00' ? '08:00:00' : '20:00:00'}`
    } else {
      this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`
      this.dataValue[1] = moment(`${Y}-${M}-${D}`).add(+1, 'day').format(`YYYY-MM-DD ${this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"}`)
    }
  },

  reset() {
    this.workCenter = ''
    this.medicine = ''
    this.result = ''
    this.templateInput = ''
    this.setTimeValue()
    this.$set(this.dataValue)
    this.GetWaitAssayData()
  },
  rowStyle ({ row }) {
      if (row.CRESULT=='0') {
        return {
         
          color: 'red'
        }
      }
    },
  // 查询按钮
  queryButton() {
    this.loading = true
    this.pageParams.currentPage = 1
    this.GetWaitAssayData()
  },

  //  分页
  pageChange(val) {
    this.loading = true;
    this.pageParams.currentPage = val.currentPage;
    this.pageParams.pageSize = val.pageSize;
    this.GetWaitAssayData();
  },

},
};
</script>
<style lang="scss">
.AssaySubmitGY {
margin-top: 10px;
padding: 5px 10px 0px 10px;
background: #fff;
height: calc(100vh - 129px);

.vxe-table--body-wrapper {
  height: calc(100vh - 257px);
}

.vxe-table--render-default .vxe-body--column>.vxe-cell {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 3;
}

.vxe-body--column {
  cursor: move;
  font-size: 12px;
}
}

.AssaySubmitGY1 {
height: calc(100vh - 29px);

//用表格高度去撑起
.vxe-table--body-wrapper {
  height: calc(100vh - 245px);
}
}
</style>
