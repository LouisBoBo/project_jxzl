<template lang="">
    <div class="IqcCheckRecord">
        <!-- 表头 -->  
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #buttons>        
            <!-- 工单编号 -->
            <div style="display:flex">
                

                  <!-- 时间 -->
                  <div style="display:flex;align-items:center;">
                      <span style="color: #333; font-size: 14px; margin:0 10px 0 0px">检验时间</span>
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
                      <span style="color: #333; font-size: 14px; margin:0 0 0 20px">物料</span>
            <el-input 
                style="width: 180px; margin: 0 0 0 10px" 
                size="small"
                v-model="itemNo"  
                placeholder="通过关键字查询"
                @keyup.enter.native="screenBtn"
            />
            <span style="color: #333; font-size: 14px; margin:0 0 0 20px">检验单号</span>
            <el-input 
                style="width: 180px; margin: 0 0 0 10px" 
                size="small"
                v-model="checkNo"  
                placeholder="通过关键字查询"
                @keyup.enter.native="screenBtn"
            />
            <span style="color: #333; font-size: 14px; margin:0 0 0 20px">检验模板</span>

            <el-select
                style="width: 180px; margin: 0 0 0 10px" 
                size="small"
                v-model="checkTemp"  
                placeholder="选择模板"
                clearable
                @change="screenBtn"
            >
                  <el-option v-for="item in IQCTemplates" :value="item" :label="item"></el-option>
            </el-select>

            <!-- <el-input 
                style="width: 180px; margin: 0 0 0 10px" 
                size="small"
                v-model="checkTemp"  
                placeholder="通过关键字查询"
                @keyup.enter.native="screenBtn"
            /> -->
            <span style="color: #333; font-size: 14px; margin:0 0 0 20px">检验结果</span>
            <el-input 
                style="width: 180px; margin: 0 0 0 10px" 
                size="small"
                v-model="checkResult"  
                placeholder="通过关键字查询"
                @keyup.enter.native="screenBtn"
            />
                      <!-- <el-date-picker
                        style="width: 85%"
                        size="mini"
                        v-model="dataValue"
                        value-format="yyyy-MM-dd HH:mm:ss"
                        type="datetimerange"
                        align="right"
                        :default-time="[
                          timeDate,
                          timeDate === '20:00:00' ? '08:00:00' : '20:00:00',
                        ]"
                      >
                      </el-date-picker> -->
                  </div>
            </div>
          </template>
          <template #tools>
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
                      <el-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                      >导出</el-button>
                  </div>  
            </div>        
          </template>
        </vxe-toolbar>

        <vxe-table 
            border 
            ref="xTable1" 
            show-overflow
            :data="tableData" 
            :export-config="{}"
            :loading="loading"
            resizable
            :row-config="{isHover: true, isCurrent:true}"
           >
          <vxe-column sortable  type="seq" field="CSEQ" title="序号"  width="8%" fixed="left"></vxe-column>
          <vxe-column sortable field="CCHECK_TIME" title="检验时间"  width="10%" fixed="left"></vxe-column>
          <vxe-column sortable field="CCHECK_USER" title="检验人"  width="8%" ></vxe-column>
          <!-- <vxe-column sortable field="CCHECK_ITEM_NAME" title="检验项目"  width="10%" ></vxe-column> -->
          <vxe-column sortable field="CCHECK_TEMPLATE" title="检验模板"  width="10%" ></vxe-column>
          <vxe-column sortable field="CITEM_NO" title="物料代码"   >
          </vxe-column>
          <vxe-column sortable field="CITEM_NAME" title="物料名称"  >
          </vxe-column>
          <vxe-column sortable field="CCHECK_NO" title="检验单号"  width="7%" ></vxe-column>
          <vxe-column sortable  field="CSQE_RESULT" title="检验结果"  width="7%">
          </vxe-column>
             
          <vxe-column title="操作"  width="7%" fixed="right" align="center">
            <template #default="{ row }">
              <el-button  type="text"  @click="showDetail(row)">查看详情</el-button>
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
          :page-sizes="[
                {label: `10条/页`, value:10},
                {label: `20条/页`, value:20},
                {label: `50条/页`, value:50},
                {label: `100条/页`, value:100},
                {label: `200条/页`, value:200},
                {label: `500条/页`, value:500},
                {label: `1000条/页`, value:1000},
            ]"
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

    



      <!-- 文件预览 -->
      <vxe-modal 
        v-model="showViewFile" 
        v-if="showViewFile" 
        width="1100"  
        height="900" 
    
      >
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
   GetIQCRecords,GetProcessList,GetInspectItem,
   ExportPdf,
   GetStandardImg,
   GetTemplateList
  } from "./Api";
  import debounce from 'lodash/debounce';
  import dayjs from "dayjs";
  import { getCookie } from "@/util/setStore";
  import moment from "moment";
  export default {
    name: "IqcCheckRecord",
    components: {},
    data() {
      return {
        moment,
        dataValue:[],
        formworkOption:[],
        showModal: false, //弹窗
        
        IQCTemplates:[],

        itemNo:"",
        checkNo:"",
        checkTemp:"",
        checkResult:"",

        tableData: [], //表单数据
        testC:'',
        statusValue:'',
        listP:"",//流程卡号
        customerCode:'', //客户代码
        workCmo:[],//流程卡号
        classes:'', //班次
        status:'-1',
        statusOptions:[{
          label:'全部',
          value:-1
        },
        {
          label:'待接收',
          value:0
        },{
          label:'待检验',
          value:1
        },{
          label:'已检验',
          value:2
        }],
        product: [
        {
          CID:1,
          CSHIFT:"白班"
        },{
          CID:2,
          CSHIFT:"晚班"
        },], //班次
        pageParams: {
          currentPage: 1,
          pageSize: 50,
          totalResult: 0,
        }, //分页
        typeId: [{
          lable:1,
          value:'首件'
        },{
          lable:2,
          value:'巡检'
        }], //检验类型
        id: 0, //post提交
        title: "",
        explain: "", //文本域
        loading:false,
        loading1: false,
        Records: [], //复选框
        result:'-1',
        showViewFile:false,
        rowFile:'',

        showEdit:false,
        tableData1:[],
        imgData:[],

        //showViewFile:false,
        //rowFile:"",

        startTime: dayjs().startOf("date").subtract(7, 'days').format("YYYY-MM-DD HH:mm:ss"),
        endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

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
      this.GetIQCRecords()
      //this.GetAllTemplateFn()
      this.GetTemplateListFn()
      this.status = this.statusOptions[0].value
    },
    mounted() {
    },
    methods: {

      GetTemplateListFn(){
        GetTemplateList().then(res => {
          if(res.code == 200 && res.data.Success){
              this.IQCTemplates = res.data.Datas
          }
        })
      },

      // 获取图片
      GetStandardImg(row){
        GetStandardImg({Id:row.CID}).then(res=>{
          if(res.code == 200 && res.data.Success){
              this.imgData = res.data.Datas
          }
        })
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
        viewFileBtn(row){
          this.showViewFile = true
          this.rowFile = row.CIMAGE_PATH
        },


        isExcelFile(row) {
          const fileName = row.CIMAGE_NAME || '';
          return fileName.endsWith('.xlsx') || fileName.endsWith('.docx') || fileName.endsWith('.xls');
        },
          // 详情
          detailBtn(row){
              
          },

      
      sumNum (list, field) {
        let count = 0
        list.forEach(item => {
          count += Number(item[field])
        })
        return count
      },
      footerMethod ({ columns, data }) {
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
          return  [sums]
      },

      // 工序下拉
      getForwork: debounce(function(val) {
        GetProcessList({condition:val}).then(res=>{
          if(res.code == 200 && res.data.Success){
            this.formworkOption = res.data.Datas
          }
        })
      }, 300),

      exportAllDataEvent(){
        this.loading = true       
         let params = {
            itemNo: this.itemNo,
            checkNo: this.checkNo,
            checkTemplate: this.checkTemp,
            checkResult: this.checkResult,
            startTime:this.startTime,
            endTime:this.endTime,
            pageIndex: 1,
            pageSize: this.pageParams.totalResult,
            };
       
        GetIQCRecords(params).then(res=>{
            if(res.code == 200 && res.data.Success){
                   res.data.Datas.forEach(item =>
                   {   
                    if( item.CSUBMIT_TIME ==null){
                      item.CSUBMIT_TIME = ''
                    }else {
                      item.CSUBMIT_TIME = this.getTime(item.CSUBMIT_TIME)
                    }   
                    if(item.CINSPECT_TYPE == '1'){
                      item.CINSPECT_TYPE = '首件'
                    }else if(item.CINSPECT_TYPE == '2'){
                      item.CINSPECT_TYPE = '复测'
                    }else if(item.CINSPECT_TYPE == '3'){
                      item.CINSPECT_TYPE = '批量'
                    }else if(item.CINSPECT_TYPE == '4'){
                      item.CINSPECT_TYPE = '工艺试验'
                    }else if(item.CINSPECT_TYPE == '5'){
                      item.CINSPECT_TYPE = '类型分析'
                    }else {
                      item.CINSPECT_TYPE = ''
                    }

                    if(item.CRESULT == '1'){
                      item.CRESULT = '合格'
                    }else if(item.CRESULT == '2'){
                      item.CRESULT = '不合格'
                    }else {
                      item.CRESULT = ''
                    }
                    
                    // 检验时间
                    if( item.CINSPECT_TIME ==null){
                      item.CINSPECT_TIME = ''
                    }else {
                      item.CINSPECT_TIME = this.getTime(item.CINSPECT_TIME)
                    }  

                    // 状态
                    if(item.CSTATUS  == '0'){
                        item.CSTATUS = '待接收'
                    } else if (item.CSTATUS == '1'){
                        item.CSTATUS = '待检验'
                    } else if(item.CSTATUS == '2'){
                        item.CSTATUS = '已检验'
                    }
                   })                   
              this.$refs.xTable1.exportData({
                   filename: '检验项目查询',
                   type: 'xlsx',
                   isHeader: true,
                   isFooter: true,
                   data: res.data.Datas})
                   this.loading = false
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
          this.endTime = dayjs().startOf("date").subtract(-1,'days').set('hour', 8).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
        }
      },

GetAllTemplateFn(){
        GetAllTemplate().then(res=>{
          if (res.code == 200 && res.data.Success) {
             this.allTempalte = res.data.Datas
          }
        })
      },

      showDetail(row) {
        let dictionary = [{
          checkTemplate:"板料检验分组",
          xlsxNo:"zl0014"
        },{
          checkTemplate:"油墨纸箱检验分组",
          xlsxNo:"zl0016"
        },{
          checkTemplate:"PP检验分组",
          xlsxNo:"zl0015"
        },{
          checkTemplate:"喷锡",
          xlsxNo:"zl0016"
        },{
          checkTemplate:"物料通用检验分组",
          xlsxNo:"zl0016"
        },{
          checkTemplate:"铜箔检验分组",
          xlsxNo:"zl0013"
        }]

        let target = dictionary.find(a => a.checkTemplate == row.CCHECK_TEMPLATE)
        let CCODE = ""    //默认模板
        if (target){
          CCODE = target.xlsxNo
        }else{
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

      // 获取送检记录数据 
      GetIQCRecords() {
        let params = {
            itemNo: this.itemNo,
            checkNo: this.checkNo,
            checkTemplate: this.checkTemp,
            checkResult: this.checkResult,

            startTime:this.startTime,
            endTime:this.endTime,
            pageIndex: this.pageParams.currentPage,
            pageSize: this.pageParams.pageSize,
            };
        GetIQCRecords(params)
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
      reset(){
        this.orderValue = '' // 工单编号
        this.listP = '' //流程卡号
        this.classes = '' //班次
         this.result = '-1'
        this.testC ='' //测试项目
        this.typeValue = '' //型号
        this.setTimeValue()
        this.$set(this.dataValue)

        this.startTime = dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss")
        this.endTime = dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss")

        this.GetIQCRecords()
      },
    
      // 筛选
      screenBtn() {
        this.loading = true
        this.GetIQCRecords()
      },
      //分页
      pageChange(val) {
        this.loading = true;
        this.pageParams.currentPage = val.currentPage;
        this.pageParams.pageSize = val.pageSize;
        this.GetIQCRecords()
      },
    },
  };
  </script>
  <style lang="scss">
  .IqcCheckRecord { 
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 127px);
    .vxe-table--body-wrapper {
    height: calc(100vh - 359px);
  }
  }

 
  </style>
  