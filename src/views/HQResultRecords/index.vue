<template lang="">
    <div class="HQResultRecords">

        <el-tabs v-model="activeTab" @tab-click="handleClick">
    <el-tab-pane label="压合生产记录" name="first">
         <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #buttons>        
            <!-- 工单编号 -->
            
          </template>
<template #tools>
            <div style="display:flex;align-items:center;">
            <span>机台编号&ensp;</span>
            <el-select style="width: 140px;" size="small" v-model="selectResult"
                                @change="screenBtn">
                                <el-option v-for="item in results" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>

            <span>&emsp;A/B&ensp;</span>
            <el-select style="width: 80px;" size="small" v-model="selectABResult"
                                @change="screenBtn">
                                <el-option v-for="item in ABresults" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>

            <el-input 
                style="width: 180px; margin: 0 10px 0 10px" 
                size="small"
                v-model="checkResult"  
                placeholder="输入关键字查询料号"
                clearable
                @keyup.enter.native="screenBtn"
            />
                  </div>
                  <!-- 时间 -->
                  <div style="display:flex;align-items:center; margin:0 10px 0 0px">
                      <vxe-input
                        v-model="startTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>
                      &nbsp;-&nbsp;
                      <vxe-input
                        v-model="endTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>

                  </div>
            

              <div style="display:flex;align-items:center;">
                      <!-- 测试项目 -->   

                  <div style="display:flex;align-items:center;">
                      <el-button
                          size="small"
                          type="primary"
                          icon="el-icon-search" 
                          @click="screenBtn"
                        >查询</el-button>
                      <el-button 
                          type="info" 
                          @click="reset" 
                          size="small"  
                          icon="el-icon-refresh-right"
                          >重置</el-button>
                      <!-- <el-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                      >导出</el-button> -->
                  </div>  
            </div>        
          </template>
</vxe-toolbar>

<el-table border ref="xTable2"  :data="tableData1" :header-cell-style="{'font-weight': 'bold'}" v-loading="loading"
class="el-table-css-height-hs" highlight-current-row style="width:100%" height="100hv">
    
<el-table-column prop="CDEVICE_NO" label="设备编号" width="100px" fixed="left"/>
<el-table-column prop="CSUB_DEVICE_NO" label="A/B机"/>
<el-table-column prop="Time_Stamp" label="时间" :formatter="formatDate" width="160px"/>
<el-table-column prop="Lot_No" label="工单" width="250px"/>
<el-table-column prop="Recipe_Name" label="配方名称" />
<el-table-column prop="TEMP_AVG" label="平均温度" />
<el-table-column prop="TEMP_SV" label="温度设定值" width="100px"/>
<el-table-column prop="Mat_Press_PV" label="材料压力当前值" width="130px"/>
<el-table-column prop="Mat_Press_SV" label="材料压力设定值" width="130px"/>
<el-table-column prop="System_Press" label="系统压力" />
<el-table-column prop="Now_Vacuum" label="当前真空度" width="100px"/>
<el-table-column prop="Mat_Size_L" label="材料长度" />
<el-table-column prop="Mat_Size_W" label="材料宽度" />
<el-table-column prop="Mat_Pcs" label="材料片数" />
<el-table-column prop="Job_No" label="产品料号" width="130px" fixed="left"/>

<el-table-column prop="PRESS_TPDIS_MAT01" label="材料温度#01" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT02" label="材料温度#02" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT03" label="材料温度#03" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT04" label="材料温度#04" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT05" label="材料温度#05" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT06" label="材料温度#06" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT07" label="材料温度#07" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT08" label="材料温度#08" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT09" label="材料温度#09" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT10" label="材料温度#10" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT11" label="材料温度#11" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT12" label="材料温度#12" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR01" label="热板温度#01" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR02" label="热板温度#02" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR03" label="热板温度#03" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR04" label="热板温度#04" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR05" label="热板温度#05" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR06" label="热板温度#06" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR07" label="热板温度#07" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR08" label="热板温度#08" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR09" label="热板温度#09" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR10" label="热板温度#10" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR11" label="热板温度#11" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR12" label="热板温度#12" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR13" label="热板温度#13" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR14" label="热板温度#14" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR15" label="热板温度#15" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR16" label="热板温度#16" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR17" label="热板温度#17" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR18" label="热板温度#18" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR19" label="热板温度#19" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR20" label="热板温度#20" width="120px"/>

</el-table>
<!-- 分页 -->
<vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
    :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :page-sizes="[
                {label: `10条/页`, value:10},
                {label: `20条/页`, value:20},
                {label: `50条/页`, value:50},
                {label: `100条/页`, value:100},
                {label: `200条/页`, value:200},
                {label: `500条/页`, value:500},
                {label: `1000条/页`, value:1000},
            ]" :layouts="[
            'PrevJump',
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'NextJump',
            'Sizes',
            'FullJump',
            'Total',
          ]">
</vxe-pager>

    </el-tab-pane>
    <el-tab-pane label="机器数据" name="second">
         <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #buttons>        
            <!-- 工单编号 -->
            
          </template>
<template #tools>
            <div style="display:flex;align-items:center;">
            <span>机台编号&ensp;</span>
            <el-select style="width: 140px;" size="small" v-model="selectResult"
                                @change="screenBtn">
                                <el-option v-for="item in results" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>

            <span>&emsp;A/B&ensp;</span>
            <el-select style="width: 80px;" size="small" v-model="selectABResult"
                                @change="screenBtn">
                                <el-option v-for="item in ABresults" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>

            <el-input 
                style="width: 180px; margin: 0 10px 0 10px" 
                size="small"
                v-model="checkResult"  
                placeholder="输入关键字查询料号"
                clearable
                @keyup.enter.native="screenBtn"
            />
                  </div>
                  <!-- 时间 -->
                  <div style="display:flex;align-items:center; margin:0 10px 0 0px">
                      <vxe-input
                        v-model="startTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>
                      &nbsp;-&nbsp;
                      <vxe-input
                        v-model="endTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>

                  </div>
            

              <div style="display:flex;align-items:center;">
                      <!-- 测试项目 -->   

                  <div style="display:flex;align-items:center;">
                      <el-button
                          size="small"
                          type="primary"
                          icon="el-icon-search" 
                          @click="screenBtn"
                        >查询</el-button>
                      <el-button 
                          type="info" 
                          @click="reset" 
                          size="small"  
                          icon="el-icon-refresh-right"
                          >重置</el-button>
                      <!-- <el-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                      >导出</el-button> -->
                  </div>  
            </div>        
          </template>
</vxe-toolbar>

<el-table border ref="xTable1"  :data="tableData" :header-cell-style="{'font-weight': 'bold'}" v-loading="loading"
class="el-table-css-height-hs" highlight-current-row style="width:100%" height="100hv">
    
<el-table-column prop="CDEVICE_NO" label="设备编号" width="100px" fixed="left"/>
<el-table-column prop="CSUB_DEVICE_NO" label="A/B机" fixed="left"/>
<el-table-column prop="Time_Stamp" label="时间" :formatter="formatDate" width="160px" fixed="left"/>
<el-table-column prop="Recipe_Name" label="配方名称" />
<el-table-column prop="TEMP_AVG" label="平均温度" />
<el-table-column prop="TEMP_SV" label="温度设定值" width="100px"/>
<el-table-column prop="Mat_Press_PV" label="材料压力当前值" width="130px"/>
<el-table-column prop="Mat_Press_SV" label="材料压力设定值" width="130px"/>
<el-table-column prop="System_Press" label="系统压力" />
<el-table-column prop="Now_Vacuum" label="当前真空度" width="100px"/>
<el-table-column prop="Mat_Size_L" label="材料长度" />
<el-table-column prop="Mat_Size_W" label="材料宽度" />
<el-table-column prop="Mat_Pcs" label="材料片数" />
<!-- <el-table-column prop="Job_No" label="产品料号" width="130px"/>
<el-table-column prop="Lot_No" label="工单" width="250px"/> -->
<el-table-column prop="PRESS_TPDIS_MAT01" label="材料温度#01" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT02" label="材料温度#02" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT03" label="材料温度#03" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT04" label="材料温度#04" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT05" label="材料温度#05" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT06" label="材料温度#06" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT07" label="材料温度#07" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT08" label="材料温度#08" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT09" label="材料温度#09" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT10" label="材料温度#10" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT11" label="材料温度#11" width="120px"/>
<el-table-column prop="PRESS_TPDIS_MAT12" label="材料温度#12" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR01" label="热板温度#01" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR02" label="热板温度#02" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR03" label="热板温度#03" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR04" label="热板温度#04" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR05" label="热板温度#05" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR06" label="热板温度#06" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR07" label="热板温度#07" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR08" label="热板温度#08" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR09" label="热板温度#09" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR10" label="热板温度#10" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR11" label="热板温度#11" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR12" label="热板温度#12" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR13" label="热板温度#13" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR14" label="热板温度#14" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR15" label="热板温度#15" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR16" label="热板温度#16" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR17" label="热板温度#17" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR18" label="热板温度#18" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR19" label="热板温度#19" width="120px"/>
<el-table-column prop="PRESS_TPDIS_LYR20" label="热板温度#20" width="120px"/>

</el-table>
<!-- 分页 -->
<vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
    :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :page-sizes="[
                {label: `10条/页`, value:10},
                {label: `20条/页`, value:20},
                {label: `50条/页`, value:50},
                {label: `100条/页`, value:100},
                {label: `200条/页`, value:200},
                {label: `500条/页`, value:500},
                {label: `1000条/页`, value:1000},
            ]" :layouts="[
            'PrevJump',
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'NextJump',
            'Sizes',
            'FullJump',
            'Total',
          ]">
</vxe-pager>

    </el-tab-pane>
  </el-tabs>

        <!-- 表头 -->  
       





<!-- 文件预览 -->
<vxe-modal v-model="showViewFile" v-if="showViewFile" width="1100" height="900">
    <template #title>
              <span>文件预览</span>
          </template>
    <template #default>
                <iframe :src="rowFile" style="width:100%;height:800px"></iframe> 
          </template>
</vxe-modal>


</div>
</template>
<script>
import {
    GetRecords, 
    GetRecordsWithWo,
    GetWarehouseList
} from "./Api";
import debounce from 'lodash/debounce';
import dayjs from "dayjs";
import { getCookie } from "@/util/setStore";
import * as XLSX from 'xlsx';
import moment from "moment";
export default {
    name: "HQResultRecords",
    components: {},
    data() {
        return {
            moment,
            dataValue: [],
            formworkOption: [],
            showModal: false, //弹窗

            IQCTemplates: [],

            itemNo: "",
            checkNo: "",
            checkTemp: "",
            checkResult: "",

            tableData: [], //表单数据
            testC: '',
            statusValue: '',
            listP: "",//流程卡号
            customerCode: '', //客户代码
            workCmo: [],//流程卡号
            classes: '', //班次
            status: '-1',
            statusOptions: [{
                label: '全部',
                value: -1
            },
            {
                label: '待接收',
                value: 0
            }, {
                label: '待检验',
                value: 1
            }, {
                label: '已检验',
                value: 2
            }],
            product: [
                {
                    CID: 1,
                    CSHIFT: "白班"
                }, {
                    CID: 2,
                    CSHIFT: "晚班"
                },], //班次
            pageParams: {
                currentPage: 1,
                pageSize: 50,
                totalResult: 0,
            }, //分页
            typeId: [{
                lable: 1,
                value: '首件'
            }, {
                lable: 2,
                value: '巡检'
            }], //检验类型
            id: 0, //post提交
            title: "",
            explain: "", //文本域
            loading: false,
            loading1: false,
            Records: [], //复选框
            result: '-1',
            showViewFile: false,
            rowFile: '',

            showEdit: false,
            tableData1: [],
            imgData: [],

            //showViewFile:false,
            //rowFile:"",

            startTime: dayjs().startOf("date").subtract(7, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

            type:"",
            types:[{
                label:"全部",
                value:""
            },{
                label:"出库",
                value:"出"
            },{
                label:"入库",
                value:"入"
            }],

            results:["全部", "ZLA-YH-01", "ZLA-YH-02"],
            ABresults:["全部", "A", "B"],
            selectResult:"全部",
            selectABResult:"全部",
            activeTab:"first",
        };
    },
    computed: {
        isCilent() {
            return getCookie("client") ? true : false;
        },
        timeDate() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            //   console.log(H, M, D);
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
        if (this.activeTab == "first"){
                this.GetRecordsWithWos()
            }else{
                this.GetRecords()
            }
        //this.GetAllTemplateFn()
        this.GetWarehouseListFn()
        this.status = this.statusOptions[0].value
    },
    mounted() {
    },
    methods: {

        handleClick(){
            if (this.activeTab == "first"){
                this.GetRecordsWithWos()
            }else{
                this.GetRecords()
            }
        },

        GetWarehouseListFn() {
            GetWarehouseList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.IQCTemplates = res.data.Datas
                }
            })
        },

        // 获取图片
        GetStandardImg(row) {
            GetStandardImg({ Id: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.imgData = res.data.Datas
                }
            })
        },

        formatDateTime(datetime) {
            return datetime ? dayjs(datetime).format('YYYY-MM-DD') : '';
        },

        downloadImage(row) {
            fetch(row.CIMAGE_PATH)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.blob();
                })
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = row.CIMAGE_NAME;
                    a.style.display = 'none';
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                })
                .catch(error => {
                    console.error('Error downloading image:', error);
                });
        },

        // 文件预览
        viewFileBtn(row) {
            this.showViewFile = true
            this.rowFile = row.CIMAGE_PATH
        },


        isExcelFile(row) {
            const fileName = row.CIMAGE_NAME || '';
            return fileName.endsWith('.xlsx') || fileName.endsWith('.docx') || fileName.endsWith('.xls');
        },
        // 详情
        detailBtn(row) {

        },


        sumNum(list, field) {
            let count = 0
            list.forEach(item => {
                count += Number(item[field])
            })
            return count
        },
        footerMethod({ columns, data }) {
            const sums = []
            columns.forEach((column, columnIndex) => {
                if (columnIndex === 0) {
                    sums.push('和值')
                } else {
                    let sumCell = null
                    switch (column.property) {
                        case 'CSUBMIT_QTY':
                            sumCell = this.sumNum(data, column.property)
                            break
                    }
                    sums.push(sumCell)
                }
            })
            // 返回一个二维数组的表尾合计
            return [sums]
        },

        // 工序下拉
        getForwork: debounce(function (val) {
            GetProcessList({ condition: val }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.formworkOption = res.data.Datas
                }
            })
        }, 300),

        exportAllDataEvent() {
            let params = {
                condition: this.checkResult,
                device: this.selectResult,
                AorB: this.selectABResult,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: 1,
                pageSize: this.pageParams.totalResult,
            };

            GetRecords(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    // const data = [['序号', '机台', '产品', '批次', '上传时间', '涨缩X', '涨缩Y', '坐标X', '坐标Y','标准坐标X','标准坐标Y','判定结果']]; // 表头

                    // let count = 1
                    // res.data.Datas.forEach(row => {
                    //     data.push([count++, row.CMACHINE_CODE, row.CITEM_NO, row.CLOT_NO, row.CDATETIME_CREATED, row.DISTANCE_X, row.DISTANCE_Y, row.CCORDINATE_X, row.CCORDINATE_Y, row.CSTAN_X, row.CSTAN_Y, row.CRESULT]);
                    // });

                    // //console.log(data)

                    // const ws = XLSX.utils.aoa_to_sheet(data);
                    // const wb = XLSX.utils.book_new();

                    // XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

                    // // 4. 生成文件并保存
                    // const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
                    // saveAs(new Blob([wbout], { type: 'application/octet-stream' }), '浩硕打靶机生产记录数据导出.xlsx');
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            this.loading = false
        },
        getTime(date) {
            if (date == null) {
                return;
            }
            var dateString = new Date(date); // 注意js里面的getMonth是从0开始的
            let H =
                dateString.getHours() < 10
                    ? "0" + dateString.getHours()
                    : dateString.getHours();
            let M =
                dateString.getMinutes() < 10
                    ? "0" + dateString.getMinutes()
                    : dateString.getMinutes();
            let S =
                dateString.getSeconds() < 10
                    ? "0" + dateString.getSeconds()
                    : dateString.getSeconds();
            let FormattedDateTime =
                dateString.getFullYear() +
                "-" +
                (dateString.getMonth() + 1) +
                "-" +
                dateString.getDate() +
                " " +
                H +
                ":" +
                M +
                ":" +
                S;
            return FormattedDateTime;
        },
        setTimeValue() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            M = M < 10 ? "0" + M : M;
            D = D < 10 ? "0" + D : D;
            if (this.timeDate === "08:00:00") {
                // this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
                // this.dataValue[1] = `${Y}-${M}-${D} ${
                //   this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
                // }`;

                this.startTime = dayjs().startOf("date").set('hour', 8).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
                this.endTime = dayjs().startOf("date").set('hour', 20).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
            } else {
                // this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
                // this.dataValue[1] = moment(`${Y}-${M}-${D}`).add(+1,'day').format(`YYYY-MM-DD ${this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"}`)
                this.startTime = dayjs().startOf("date").set('hour', 20).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
                this.endTime = dayjs().startOf("date").subtract(-1, 'days').set('hour', 8).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
            }
        },

        GetAllTemplateFn() {
            GetAllTemplate().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.allTempalte = res.data.Datas
                }
            })
        },

        showDetail(row) {
            let dictionary = [{
                checkTemplate: "板料检验分组",
                xlsxNo: "zl0014"
            }, {
                checkTemplate: "油墨纸箱检验分组",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "PP检验分组",
                xlsxNo: "zl0015"
            }, {
                checkTemplate: "喷锡",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "物料通用检验分组",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "铜箔检验分组",
                xlsxNo: "zl0013"
            }]

            let target = dictionary.find(a => a.checkTemplate == row.CCHECK_TEMPLATE)
            let CCODE = ""    //默认模板
            if (target) {
                CCODE = target.xlsxNo
            } else {
                this.$message.warning("未设置默认模板，预览失败");
                return
            }


            const params = {
                Parameter: {
                    "inspectNo": row.CCHECK_NO,
                },
                TemplateNo: CCODE
            };
            ExportPdf(params).then(res => {
                var blob = new Blob([res], { type: "application/pdf" }); // 确保类型为PDF
                var url = URL.createObjectURL(blob);
                this.showViewFile = true
                this.rowFile = url
            }).catch(error => {
                this.$message.error(error);
            });
        },

        GetRecordsWithWos() {
            let params = {
                condition: this.checkResult,
                device: this.selectResult,
                AorB: this.selectABResult,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
            };
            GetRecordsWithWo(params)
                .then((res) => {
                    console.log(res);
                    if (res.code === 200 && res.data.Success) {
                        this.tableData1 = res.data.Datas;
                        this.pageParams.totalResult = res.data.TotalRows;
                        this.loading = false
                    } else {
                        this.$message(res.message.msg);
                    }
                    this.loading = false
                })
                .catch((err) => {
                    console.log(err);
                });
        },

        // 获取送检记录数据 
        GetRecords() {
            let params = {
                condition: this.checkResult,
                device: this.selectResult,
                AorB: this.selectABResult,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
            };
            GetRecords(params)
                .then((res) => {
                    console.log(res);
                    if (res.code === 200 && res.data.Success) {
                        this.tableData = res.data.Datas;
                        this.pageParams.totalResult = res.data.TotalRows;
                        this.loading = false
                    } else {
                        this.$message(res.message.msg);
                    }
                    this.loading = false
                })
                .catch((err) => {
                    console.log(err);
                });
        },


        // 重置
        reset() {
            this.orderValue = '' // 工单编号
            this.listP = '' //流程卡号
            this.classes = '' //班次
            this.result = '-1'
            this.testC = '' //测试项目
            this.typeValue = '' //型号
            this.setTimeValue()
            this.$set(this.dataValue)

            this.startTime = dayjs().subtract(7, 'days').format("YYYY-MM-DD")
            this.endTime = dayjs().format("YYYY-MM-DD")

            this.GetRecords()
        },

        // 筛选
        screenBtn() {
            this.loading = true
            this.pageParams.currentPage = 1
            if (this.activeTab == "first"){
                this.GetRecordsWithWos()
            }else{
                this.GetRecords()
            }
            
        },
        //分页
        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage;
            this.pageParams.pageSize = val.pageSize;
            if (this.activeTab == "first"){
                this.GetRecordsWithWos()
            }else{
                this.GetRecords()
            }
        },
    },
};
</script>
<style lang="scss">
.HQResultRecords {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 127px);

    .el-table-css-height-hs {
        height: calc(100vh - 280px);
    }
}
</style>