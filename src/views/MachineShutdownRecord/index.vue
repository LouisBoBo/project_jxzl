<template lang="">
    <div class="MachineShutdownRecord">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
            
            </template>
            
            <template #tools>

                <el-checkbox v-model="showSys" @change="onSubmit">显示系统停机日志&emsp;&emsp;</el-checkbox>
                <span style="color: #333; font-size: 14px">设备名称&ensp;</span>
                <el-select v-model="ineDatasValue" placeholder="请选择" size="small" style="width:150px;" @change="onSubmit">
                            <el-option v-for="(item, index) in deviceList" :key="index" :label="item"
                                :value="item">
                            </el-option>
                        </el-select>
            <span style="color: #333; font-size: 14px">&emsp;关键词</span>
            <el-input 
                style="width: 180px; margin: 0 10px" 
                size="small"
                v-model="keywords"  
                placeholder="通过关键字查询"
                @keyup.enter.native="onSubmit"
            />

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
            &nbsp;&nbsp;

            <el-button 
                type="primary" 
                size="small" 
                icon="el-icon-search" 
                @click="onSubmit"
            >查询</el-button>
            <el-button 
                type="info" 
                @click="reset" 
                size="small" 
                icon="el-icon-refresh-right"
            >重置</el-button>
            </template>
        </vxe-toolbar>


        <el-table :data="tableData" style="width: 100%" height="100hv" class="el-table-css-height-fbj-log"
                        ref="tableData">
                        <el-table-column prop="CDEVICE_NAME" label="设备名称" align="center" width="150px"></el-table-column>
                        <el-table-column prop="CDATETIME_CREATED" label="时间" align="center" width="230px"></el-table-column>
                        <el-table-column prop="CDISPLAY_NAME" label="操作人员" align="center" width="150px"></el-table-column>
                        <el-table-column prop="CMSG_TYPE" label="操作类型" align="center" width="230px"></el-table-column>
                        <el-table-column prop="CMSG" label="详细内容" align="center"></el-table-column>
                        

                    </el-table>
        <vxe-pager
            align="right"
            size="small"
            @page-change="pageChange"
            :page-sizes="[
                {label: `10条/页`, value:10},
                {label: `20条/页`, value:20},
                {label: `50条/页`, value:50},
                {label: `100条/页`, value:100},
                {label: `200条/页`, value:200},
                {label: `500条/页`, value:500},
                {label: `1000条/页`, value:1000},
            ]"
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

        <vxe-modal v-model="showModal2" title="返良详情" width="750" height="300">
    <template #default>
        <el-table
                    :data="bindTable"
                    style="width: 100%">
                    <el-table-column
                    width="140"
                            prop="CPRODUCT_CODE"
                        label="产品码">
                        </el-table-column>
                        <el-table-column
                            prop="CLOT_NO"
                        label="返良码">
                        </el-table-column>
                        <el-table-column
                            prop="CQTY"
                        label="返良数量">
                        </el-table-column>
                        <el-table-column
                            prop="CDISPLAY_NAME"
                        label="操作员">
                        </el-table-column>
                        <el-table-column
                        width="180"
                            prop="CBIND_TIME"
                        label="绑卡时间">
                        </el-table-column>
                        </el-table>     
    </template>
</vxe-modal>

        <vxe-modal v-model="showModal1" title="报废详情" width="900" height="300">
    <template #default>
        <el-table
                    :data="scrapTable"
                    style="width: 100%">
                    <el-table-column
                            width="140"
                            prop="CPRODUCT_CODE"
                        label="产品码">
                        </el-table-column>
                        <el-table-column
                        width="140"
                            prop="CNG_NAME"
                        label="不良原因">
                        </el-table-column>
                        <el-table-column
                            width="140"
                            prop="CPOSITION"
                        label="不良位号">
                        </el-table-column>
                        <el-table-column
                            prop="CSCRAP_QTY"
                        label="报废数量">
                        </el-table-column>
                        <el-table-column
                            prop="CDISPLAY_NAME"
                        label="操作员">
                        </el-table-column>
                        <el-table-column
                            width="180"
                            prop="CDATETIME_CREATED"
                        label="报废时间">
                        </el-table-column>
                        <el-table-column
                            prop="CREAMRK"
                        label="备注">
                        </el-table-column>
                        </el-table>     
    </template>
</vxe-modal>
<vxe-modal v-model="showModal" title="测试详情" width="750" height="300">
    <template #default>
        <el-table
                    :data="testTable"
                    style="width: 100%">
                    <el-table-column
                            width="140"
                            prop="CPRODUCT_CODE"
                        label="产品码">
                        </el-table-column>
                        <el-table-column
                            prop="CNG_NAME"
                        label="不良原因">
                        </el-table-column>
                        <el-table-column
                            width="80"
                            prop="CNG_QTY"
                        label="不良数量">
                        </el-table-column>
                        <el-table-column
                            prop="CDISPLAY_NAME"
                        label="操作员">
                        </el-table-column>
                        <el-table-column
                            prop="CPOSITION"
                        label="工位">
                        </el-table-column>
                        <el-table-column
                        width="180"
                            prop="CDATETIME_CREATED"
                        label="测试时间">
                        </el-table-column>
                        </el-table>     
    </template>
</vxe-modal>
<!-- 在第一个表格和分页器之间添加第二个表格 -->
<!-- <vxe-table 
  border 
  ref="xTable2" 
  height="200"
  :data="detailTableData"
  :loading="detailLoading"
  resizable
  show-overflow
  align="center"
>
  <vxe-column field="CSCRAP_REASON" title="不良原因" min-width="150"></vxe-column>
  <vxe-column field="CSCRAP_DESCRIBE" title="不良描述" min-width="160"></vxe-column>
  <vxe-column field="CPCS" title="报废数量" min-width="120"></vxe-column>
  <vxe-column field="CREMARK" title="备注" min-width="120"></vxe-column>
</vxe-table> -->

        <!-- 打印弹窗 -->
<vxe-modal v-model="val1" title="条码打印" width="555" height="190">
    <template #default>
        <div >
            <span>条码数量：</span>
            <vxe-input v-model="printCount" placeholder="条码数量" min=1 type="integer"></vxe-input>
            X
            <span>打印份数：</span>
            <vxe-input v-model="printNumber" placeholder="打印份数" min=1 type="integer"></vxe-input>
        </div>
        <div style="margin-top: 50px;float:right;">
            <vxe-button @click="printBarcode" status="primary" content="提交"></vxe-button>
            <vxe-button @click="() => {val1 = false}" content="取消"></vxe-button>   
        </div>       
    </template>
</vxe-modal>

    </div>
</template>

<script>
import dayjs from "dayjs";
import moment from 'moment'
import {
    GetShutdownList,
    GetDevice,


    GetIctScrapListById,
    getIctTestDatas,
    PrintDatas,
    GetTemplateByCode,
    GetIctScrapPrintDatas,
    UpdateScrapInfo,
    GetTestInfo,
    GetScrapInfo,
    GetBindInfo
 } from './Api'
export default {
    name: 'MachineShutdownRecord',
    data() {
        return {
            ineDatas: [{
                CSTATUS:"未过站",
                value:0
            },{
                CSTATUS:"已过站",
                value:1
            }],//
            ineDatasValue: "全部",//选中的
            startTime: dayjs().startOf("date").subtract(90, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),
            showModal:false,
            showModal1:false,
            showModal2:false,
            loading: false,
            detailLoading:false,
            showModalchange:false,
            val1:false,
            printCount:0,
            printNumber:0,
            testTable:[],
            scrapTable:[],
            bindTable:[],
            template1:{},   //打印模板
            changeFrom:{
                record_id:"",
                CPRODUCT_CODE:"",
                CSCRAP_QTY:"",
                CSCRAP_REASON:"",
                CREMARK:"",
                CDATETIME:"",
            },
            quantityDatas:[],
            detailTableData:[],
            tableData: [],
            keywords: '',
            dataValue: [],
            pageParams: {
                currentPage: 1,
                pageSize: 100,
                totalResult: 0,
            },

            showSys:false,
            deviceList:[],

            pickerOptions: {
                shortcuts: [{
                    text: '最近一周',
                    onClick(picker) {
                        const end = new Date()
                        const start = new Date()
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
                        picker.$emit('pick', [start, end])
                    }
                }, {
                    text: '最近一个月',
                    onClick(picker) {
                        const end = new Date()
                        const start = new Date()
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
                        picker.$emit('pick', [start, end])
                    }
                }, {
                    text: '最近三个月',
                    onClick(picker) {
                        const end = new Date()
                        const start = new Date()
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
                        picker.$emit('pick', [start, end])
                    }
                }]
            }
        }
    },
    computed: {
        timeDate() {
            let timeDate = new Date();
            let H = timeDate.getHours();
            if (H >= 8 && H < 20) {
                return "08:00:00";
            } else {
                return "20:00:00";
            }
        },     
    },
    created() {
        //init()
        this.GetSelectList()
        this.getAll()
        this.setTimeValue()
        
    },
    methods: {

        GetSelectList(){
            GetDevice().then(res => {
                if(res.code == 200 && res.data.Success){
                    this.deviceList = res.data.Datas
                }
            })
        },

        setTimeValue() {
            const now = moment()
            const sevenDaysAgo = moment().subtract(7, 'days')
            
            // 设置开始时间为7天
            this.dataValue[0] = sevenDaysAgo.format('YYYY-MM-DD')
            // 设置结束时间为当前时间
            this.dataValue[1] = now.format('YYYY-MM-DD')
        },
        //打开打印弹窗
        printShow() {
            this.val1 = true
        },
        handleUpload() {

            const params = {
                isShowSystemShut: this.showSys,
                deviceName: this.ineDatasValue,
                condition: this.keywords,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.totalResult,
            }
            
            GetShutdownList(params).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.$refs.xTable.exportData({
                        columnFilterMethod: function (column, $columnIndex) {
                        return !(column.$columnIndex === 12);
                            // 13是操作列 不导出
                        },
                        filename: "ICT过站记录",
                        type: "xlsx",
                    isHeader: true,
                    isFooter: true,
                    data: res.data.Datas,
                    })
                }
            })

      
  
  },
        ChangeRecord (row){
            this.changeFrom = {
                record_id:row.CID,
                CPRODUCT_CODE:row.CPRODUCT_CODE,
                CSCRAP_QTY:row.CSCRAP_QTY,
                CSCRAP_REASON: row.CSCRAP_REASON,
                CREMARK: row.CREMARK,
                CDATETIME:row.CDATETIME_CREATED
            }
            this.showModalchange = true
        },

        footerMethod({ columns, data }) {
      // 返回合计行数据（二维数组）
      return [
        columns.map((column, columnIndex) => {
          if (columnIndex === 0) {
            return '合计'
          }
        //   if (column.field === 'CQTY') {
        //     return data.reduce((sum, row) => sum + row.CQTY, 0)
        //   }
          if (column.field === 'CREAL_QTY') {
            return data.reduce((sum, row) => sum + row.CREAL_QTY, 0)
          }
          if (column.field === 'CSPARE_QTY') {
            return data.reduce((sum, row) => sum + row.CSPARE_QTY, 0)
          }
          if (column.field === 'CNG_QTY') {
            return data.reduce((sum, row) => sum + row.CNG_QTY, 0)
          }
          if (column.field === 'CSCRAP_QTY') {
            return data.reduce((sum, row) => sum + row.CSCRAP_QTY, 0)
          }
          if (column.field === 'CENCORE_QTY') {
            return data.reduce((sum, row) => sum + row.CENCORE_QTY, 0)
          }
          // if (column.field === 'quantity') {
          //   return data.reduce((sum, row) => sum + row.quantity, 0)
          // }
          return ''
        })
      ]
    },

        UpdateInfo(){
            const { CCYCLE , CQTY} = this.changeFrom;
            console.log(this.changeFrom.CDATETIME)
            if (CQTY == 0) {
                this.$message.error("报废数量不能修改为0");
                return
            }

            this.$confirm("您确定修改吗?", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning",
                }).then(() => {
                    UpdateScrapInfo({
                        cid:this.changeFrom.record_id,
                        productCode:this.changeFrom.CPRODUCT_CODE,
                        scrapQty: this.changeFrom.CSCRAP_QTY,
                        scrapReason: this.changeFrom.CSCRAP_REASON,
                        remark: this.changeFrom.CREMARK,
                        date:this.changeFrom.CDATETIME
                    }).then(res => {
                        if (res.code == 200 && res.data.Success){
                            this.$message.success(res.data.Content);
                            this.getAll()
                            this.showModalchange = false
                    }else{
                        this.$message.error(res.data.Content);
                   }
                    })
                })
        },

        //获取打印模板
        GetTemplateByCode1() {
            let param = {
                code: 'ICT_SCRAP_PRINT_SP'
            }
            GetTemplateByCode(param).then(res => {
                if (res.code === 200 && res?.data?.Success) {

                    let data = {}
                    try {
                        data = JSON.parse(res.data.Datas.CCONTENT)
                    } catch (error) {
                        console.log(error);
                    }
                    if (data.panels[0]?.printElements.length > 0) {
                        data.panels[0].printElements.map(item => {
                            if (item.options?.field) {
                                item.options.field = item.options.field.replace(/%/g, '')
                            }
                            return item
                        })
                    }
                    this.template1 = data
                } else {
                    this.$message({
                        message: res.data.Content,
                        type: "error",
                    });
                }
            })
        },
        //打印
        printBarcode() {
            let records=this.$refs.xTable.getCheckboxRecords()

            let pi_no = records[0].CPI_NO
            if(records.some(a => a.CPI_NO != pi_no)){
                this.$message.error("请选择报废单相同的记录")
                return
            }

            if (records.length > 0){
                const record_cids = records.map(row => Number(row.CID));
                
                GetIctScrapPrintDatas(record_cids).then((res)=>{
                    if (res.code === 200 && res.data.Success){
                        const printData = {
                            table : res.data.Datas,
                            ...res.data.Datas[0]
                        }
                        this.GetTemplateByCodeBatch(printData)
                        //console.log("打印数据：", printData1);
                        //console.log("打印模板：", this.template1);
                        //printData(null, printData1, this.template1, this);
                        //print(printData1, this.template1, this)
                    }else{
                        this.$message.error(res.data.Content);
                   }
                })
            }else{
                this.$message.error("请选择需要打印的记录");
            }          
        },

        GetTemplateByCodeBatch(records){
                let param ={
                    code: 'ICT_SCRAP_PRINT_SP'
                }
                GetTemplateByCode(param).then(res => {
                    if(res?.data?.Success){
                        let data = JSON.parse(res.data.Datas.CCONTENT.replace(/%/g, ""))
                        if(data.panels[0].printElements.length > 0){
                            data.panels[0].printElements.map(item => {
                                if(item.options?.field){
                                    item.options.field = item.options.field.replace(/%/g,'')
                                }
                                return item
                            })
                        }
                        console.log(data,'data');
                        // 创建模板对象 详见 "模板" 文档
                        let hiprintTemplate = new hiprint.PrintTemplate({ template: data });
                        hiprint.print({
                            templates: [
                                { template: hiprintTemplate, data: records },
                            ],
                    
                        });
                    } else {
                        this.$message({
                            message: res.data.Content,
                            type: "error",
                        });
                    }
                })
            },   

        showTest(row){
            this.testTable = []
            GetTestInfo({lot: row.CID}).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.testTable = res.data.Datas
                }
            })
            this.showModal = true
        },
        showScrap(row){
            this.scrapTable = []
            GetScrapInfo({lot: row.CID}).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.scrapTable = res.data.Datas
                }
            })
            this.showModal1 = true
        },
        showBind(row){
            this.bindTable = []
            GetBindInfo({lot: row.CID}).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.bindTable = res.data.Datas
                }
            })
            this.showModal2 = true
        },

        //获取全部数据
        getAll(){
            const params = {
                isShowSystemShut: this.showSys,
                deviceName: this.ineDatasValue,
                condition: this.keywords,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
            }
            
            GetShutdownList(params).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows
                    this.loading = false
                    //this.keywords = ""
                }
            })
        },

        //选择主表获取详细信息
        handleRowClick({ row }){
            console.log(row)
            //this.detailLoading=true
            this.detailTableData = []
            let params={
                scrapId:row.CID
            }
            GetIctScrapListById(params).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.detailTableData = res.data.Datas
                    this.detailLoading = false
                }
                this.detailLoading = false
            })
        },

        onSubmit() {
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 100 
            this.getAll()
        },

        reset() {
            this.keywords = "";
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 100 
            this.getAll()
        },

        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage
            this.pageParams.pageSize = val.pageSize
            this.getAll();
        },
    }
}
</script>

<style lang="scss">
.MachineShutdownRecord {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);
    .vxe-table--body-wrapper {
        height: calc(100vh - 315px);
    }

    .el-table-css-height-fbj-log{
        height: calc(100vh - 235px);
    }
}
</style>