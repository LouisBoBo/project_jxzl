<template lang="">
  <div>
  <div v-if="viewStatus=='main'" class="shipmentReportGenerate" >   
    <div class="containerLeft">
      <vxe-form :inline="true" :data="queryFormData" style="margin-left:10px" :title-width="85" 
        title-align="right"
          @submit="onSearch">
          <!-- <vxe-form-item field='ShowOldVersion' >
            <template #default="{data}">
              <vxe-switch v-model="data.ShowOldVersion" class="showversion-switch"
                      size="small" open-label="全部版本" close-label="最新版本"></vxe-switch>
            </template>
          </vxe-form-item> -->
          <vxe-form-item title="报告名称" field='ReportID' :span="6">
            <template #default="{data}">
              <el-select v-model="data.ReportID" filterable size="small"
              remote :remote-method="GetReports" :loading="ReportListLoading"  style="width:100%"
              reserve-keyword clearable
              placeholder="选择报告">
                <el-option
                  v-for="(item,index) in ReportList"
                  :key="index"
                  :label="item.CNAME"
                  :value="item.CID">
                </el-option>
              </el-select>
            </template>
          </vxe-form-item>
          <vxe-form-item title="型号" field='ItemNO' :span="6">
            <template #default="{data}">
              <el-select v-model="data.ItemNO" filterable size="small"
              remote :remote-method="GetItems" :loading="itemListLoading" style="width:100%"
              reserve-keyword clearable 
              placeholder="型号选择">
                <el-option
                  v-for="(item,index) in ItemList"
                  :key="index"
                  :label="item.CITEM_NO"
                  :value="item.CITEM_NO">
                </el-option>
              </el-select>
            </template>
          </vxe-form-item>
          <vxe-form-item title="订单号" field='SONO' :span="6">
            <template #default="{data}">
              <el-select v-model="data.SONO" filterable size="small"
              remote :remote-method="GetSos" :loading="soListLoading"  style="width:100%"
              reserve-keyword clearable
              placeholder="订单选择">
                <el-option
                  v-for="(item,index) in SoList"
                  :key="index"
                  :label="item.CSO_NO"
                  :value="item.CSO_NO">
                </el-option>
              </el-select>
            </template>
          </vxe-form-item>
          <vxe-form-item  title="周期"  field='Period' :span="6">
            <template #default="{data}">
              <vxe-input size="small" clearable v-model="data.Period" style="width:100%"
              placeholder="周期查询" type="search" clearable
               @search-click="onSearch"></vxe-input>
            </template>
          </vxe-form-item>
          <vxe-form-item  title="文件编号"  field='FileCode' :span="6">
            <template #default="{data}">
              <vxe-input  size="small" clearable v-model="data.FileCode" style="width:100%"
              placeholder="文件编号查询" type="search" clearable
               @search-click="onSearch"></vxe-input>
            </template>
          </vxe-form-item>
          <vxe-form-item title="状态" field='ReportID' :span="6"  >
            <template #default="{data}">
              <el-select v-model="data.Status" filterable size="small" style="width:100%"
              reserve-keyword clearable
              placeholder="状态筛选">
                <el-option
                  v-for="(item,index) in Enum_AuditStatus"
                  :key="index"
                  :label="item.NAME"
                  :value="item.KEY">
                </el-option>
              </el-select>
            </template>
          </vxe-form-item>
          <vxe-form-item :span="6"></vxe-form-item>
          <vxe-form-item :span="6" title=" ">
            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="查询报告" placement="top">
              <vxe-button  size="small" content="查询" status='primary' icon="el-icon-search" @click="onSearch"></vxe-button>
            </el-tooltip>
            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="重置查询条件" placement="top">
              <vxe-button  size="small" content="重置" icon="el-icon-refresh" @click="onClean"></vxe-button>
            </el-tooltip>
            
            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="生成报告" placement="top">
              <vxe-button  size="small" content="生成" status='success' icon="el-icon-document" @click="GenerateReport"></vxe-button>
            </el-tooltip>
          </vxe-form-item>
      </vxe-form>
      <div style="text-align:right;">
        <vxe-table
        show-overflow
          :loading="GenerateDataLoading"
          border resizable  
          ref="GenerateDataTable"
          :data="GenerateData"
          highlight-current-row
          @current-change="GenerateSelect"
          :row-config="{useKey: true}" :column-config="{useKey:true,height: 40}"
          >
          <vxe-column type="seq" width="50" title="序号" align="center"/>
          <!-- <vxe-column type="expand" width="50" title="序号" align="center">
            <template #default="{ row, rowIndex }">
              <span>{{ rowIndex+1 }}</span>
            </template>
            <template #content="{ row, rowIndex }">
              <div :style="{display:flex}">
                <el-tag
                v-for="(item, index) in row.CFILES_LISTS" :key="index"
                >{{item.TempName}}</el-tag>
              </div>
            </template>
          </vxe-column> -->
          <vxe-column field="CAUDIT_STATUS_ZH" title="审核状态" type="html" width="100" align="center" fixed="right">
            <template #default="{ row }">
              <el-tag v-if="row.CAUDIT_STATUS==1" type="warning" effect="plain">{{ row.CAUDIT_STATUS_ZH }}</el-tag>
              <el-tag v-if="row.CAUDIT_STATUS==2" type="success" effect="plain">{{ row.CAUDIT_STATUS_ZH }}</el-tag>
              <el-tag v-if="row.CAUDIT_STATUS==3" type="danger" effect="plain">{{ row.CAUDIT_STATUS_ZH }}</el-tag>
              <!-- <el-tag v-else type="info" effect="dark">{{ row.CAUDIT_STATUS_ZH }}</el-tag> -->
            </template>
          </vxe-column>
          <vxe-column field="CREPORT_CODE" title="报告编号" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CREPORT_NAME" title="报告名称" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CSO_NO" title="订单号" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CITEM_NO" title="型号" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CPERIOD" title="周期" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CGENERATE_TIME" title="生成时间" type="html" width="200" align="center">
            <template #default="{ row }">
              <span>{{ moment(row.CGENERATE_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
            </template>
          </vxe-column>
          <vxe-column field="CGENERATE_USER_NAME" title="生成用户" type="html"  width="200" align="center"></vxe-column>
          <vxe-column field="CGENERATE_REASON" title="生成原因" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CGENERATE_QTY" title="版本号" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CAUDIT_TIME" title="审核时间" type="html" width="200" align="center">
            <template #default="{ row }">
              <span>{{ row.CAUDIT_TIME==null?'':moment(row.CAUDIT_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
            </template>
          </vxe-column>
          <vxe-column field="CAUDIT_USER_NAME" title="审核人" type="html" width="200" align="center"></vxe-column>
          <vxe-column field="CAUDIT_REMARK" title="审核备注" type="html" width="200" align="center"></vxe-column>
          <vxe-column title="操作" fixed="right" width="200" align="center">
            <template #default="{ row }">
              <div :style="{display:flex}">
                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="预览报告文件" placement="top">
                <vxe-button :loading="row.DownLoading" content="预览" icon="el-icon-view"
                mode="text" status="primary"  @click=ViewReportFile(row)></vxe-button>
                </el-tooltip>
                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="审核报告文件" placement="top">
                <vxe-button :disabled="row.CAUDIT_STATUS != 1" content="审核" icon="el-icon-s-check"
                mode="text" status="warning"  @click=AuditReport(row)></vxe-button>
                </el-tooltip>
                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                content="下载报告文件" placement="top">
                <vxe-button :loading="row.DownLoading" content="下载" icon="el-icon-download"
                mode="text" status="success"  @click=DownloadFile(row)></vxe-button>
                </el-tooltip>
              </div>
            </template>
          </vxe-column>
        </vxe-table>
        <el-pagination background
          @size-change="PageSizeChange"
          @current-change="PageIndexChange"
          :current-page="queryFormData.PageIndex"
          :page-sizes="[10,50,100, 200, 300, 400,500,1000]"
          :page-size="queryFormData.PageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="queryFormData.TotalCount">
        </el-pagination>
      </div>
    </div>
    <vxe-modal v-model="showAuditmodal" show-zoom 
    title="审核" destroy-on-close
    resize width='600px' remember >
      <template #default>
        <div>
          <vxe-form :inline="true"  >
                <vxe-form-item title="结果:" field='ReportID' span="24">
                    <template #default="{ data }">
                      <vxe-switch v-model="auditrst" class="audit-switch"
                      size="small" open-label="通过" close-label="驳回"></vxe-switch>
                    </template>
                </vxe-form-item>
                <vxe-form-item title="备注:" field='ItemNO' span="24">
                    <template #default="{ data }">
                      <vxe-textarea v-model="auditRemark" placeholder="审核备注"></vxe-textarea>
                    </template>
                </vxe-form-item>
                <vxe-form-item span="24" align="right">
                    <template #default="{ data }">
                      <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                            content="提交审核" placement="top">
                        <vxe-button content="提交审核"  :loading="AuditSubmitLoading"
                          status="success"  @click="AuditSubmit"></vxe-button>
                      </el-tooltip>
                    </template>
                </vxe-form-item>
            </vxe-form>
        </div>
      </template>
    </vxe-modal>
    <!-- <vxe-modal v-model="showReportView" show-zoom 
    :title="reportViewTitle" destroy-on-close
    resize width='1000px' fullscreen remember >
      <template #default>
        <div>
          <shipmentReportView :FileLists="ViewFileLists" />
        </div>
      </template>
    </vxe-modal>     -->
  </div>
  <div v-else-if="viewStatus=='view'">
    <shipmentReportView :FileLists="ViewFileLists" :Title="reportViewTitle" :Back="BackMainPage" :AllowUpload="AllowUpload" :ReportInfo="curReport"/>
  </div>
  <div v-else-if="viewStatus=='generate'">
    <GenerateSheetDesign :Reports="ReportList" :Items="ItemList" :Sos="SoList" :QueryInfo="queryFormData" :Back="BackMainPage"/>
  </div>
  </div>
</template>

<script>
import GenerateSheetDesign from '@/views/GenerateSheetDesign/index.vue'
import shipmentReportView from '@/views/shipmentReportView/index.vue'
import { VXETable } from 'vxe-table'
import XEUtils from 'xe-utils'
import moment from 'moment'
import {downloadfile} from '../../util/utils'
import { GetEnum_AuditStatus,
  GetGenerateReports ,GenerateReports,GetAuditReports,AuditReport
  ,GetItemInfo,GetSoInfo
  ,GetReports,GetReportTemp
  ,GetTempDataSource,GetReportDataSource
  ,ExportExcel,UploadPic,UploadExcel } from "./Api";
import { Exception } from 'sass';
import { Loading } from 'element-ui';
import { getCookie, getLocalStorageStore } from '@/util/setStore'
export default {
  name: "shipmentReportGenerate",
  components: {
    // SheetDesign
    GenerateSheetDesign,
    shipmentReportView
  },
  data() {
    return {
      moment,
      restaurants:[],//按钮权限信息
      viewStatus:'main',//显示的页面main（主页）、generate（生成）、view（预览）
      // generateModal:false,
      generateModalTitle:'报告生成',
      queryFormData:{
        PageIndex:1,
        PageSize:100,
        TotalCount:0,
        ReportID:null,
        ItemNO:"",
        SONO:"",
        Period:"",
        FileCode:"",
        Status:null,
        ShowOldVersion:false,
       },
       AllowAudit: true,//是否允许审核:权限码1024
       AllowUpload: true,//是否允许上传文件:权限码256
       Enum_AuditStatus:[],//审核状态
       showAuditmodal:false,//审核弹窗
       auditrst:true,//审核结果
       auditRemark:'',//审核备注
       AuditSubmitLoading:false,
       GenerateData:[],
       GenerateSelected:null,
       GenerateDataLoading:false,
       ReportList:[],
       ReportListLoading:false,
       ItemList:[],
       itemListLoading:false,
       SoList:[],
       soListLoading:false,
       exportParamLoading:false,//导出加载参数时加载
       exportParams:[],
       exportParamItemsDatas:null,//导出传参动态值
       exportParamItems:null,//导出传参动态项目
       exportLists:[],//文件列表
       currFile:null,//当前文件
       currFileKey:null,//当前选中文件的key
       GenerateSubmitLoading:false,//生成报告loading
      //  showReportView:false,
       reportViewTitle:'',
       ViewFileLists:[],
       curReport:null,
    }
    
  }, 
  watch: {
  //监听路由地址的改变
  $route: {
   immediate: true,
   handler() {
   if (this.$route.path) {
  //需要监听的参数
   this.restaurants = getLocalStorageStore('restaurants')
   this.AllowAudit = this.ButtonPermissionCheck(1024);
   this.AllowUpload = this.ButtonPermissionCheck(256);
   }
   },
   deep: true,
   },
  }, 
  created() {
  },
  
  mounted() {
    this.restaurants = getLocalStorageStore('restaurants')
    this.GetAuditStatus();
    this.GetItems('');
    this.GetSos('');
    this.GetReports('');
    this.onSearch();
    
  },
  beforeDestroy () {
    
  },
  methods: {
    onClean(){
      this.queryFormData.PageIndex = 1;
      this.queryFormData.ReportID = null;
      this.queryFormData.ItemNO = "";
      this.queryFormData.SONO = "";
      this.queryFormData.Period = "";
      this.queryFormData.FileCode = "";
      this.queryFormData.Status = null;
      this.onSearch();
    },
    BackMainPage(){
     this.viewStatus='main';
    //  this.generateModal=false;
     this.onSearch();
    },
    ButtonPermissionCheck(permissionnumb){
      var arr = this.restaurants.filter(
    (item) => item.CBEHAVIOR_PATH == window.location.pathname
    );
    var num = 0;
    if (arr && arr.length > 0) {
    num = arr[0].CPERMISSION_RIGHT;
    }
    return (num & permissionnumb) > 0 ? true : false;
    },
    GetAuditStatus(){
      GetEnum_AuditStatus().then(rst=>{
        if(rst.data.Success){
          this.Enum_AuditStatus = rst.data.Datas;
        }
        else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
      })
    },
    AuditReport(row){
      this.showAuditmodal = true;
    },
    AuditSubmit(){
      if(this.auditRemark.length<1){
        this.$message.warning("提交审核请先填写审核备注！");
        return
      }
      // this.showAuditmodal = true;
      var datas = {
        LogID:[this.GenerateSelected.CID],
        Remark:this.auditRemark,
        IsPass:this.auditrst
      }
      this.AuditSubmitLoading = true;
      AuditReport(datas).then(rst=>{
        if(rst.data.Success){
          this.$message.success(rst.data.msg);
          this.showAuditmodal = false;
          this.onSearch();
        }else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
        this.AuditSubmitLoading = false;
      })
      console.log("提交审核");
      console.log(datas);
      
    },
    GenerateSelect({row}){
      this.GenerateSelected = row;
    },
    onSearch(){
      this.QueryGenerateDatas();
    },
    QueryGenerateDatas(){
      this.GenerateData = [];
      this.GenerateDataLoading = true;
      var data = {
        ReportID:this.queryFormData.ReportID,
        ItemNo:this.queryFormData.ItemNO,
        SoNO:this.queryFormData.SONO,
        Period:this.queryFormData.Period,
        FileCode:this.queryFormData.FileCode,
        Status:this.queryFormData.Status,
        psize:this.queryFormData.PageSize,
        pindex:this.queryFormData.PageIndex,
        ShowOldVersion:this.queryFormData.ShowOldVersion,
      }
      GetGenerateReports(data).then(rst=>{
        if(rst.data.Success){
          this.GenerateData = rst.data.Datas.map((item)=>{return {...item,DownLoading:false}})
          this.queryFormData.TotalCount = Number(rst.data.TotalRows);
        }
        else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
        this.GenerateDataLoading = false;
      })
    },
    PageSizeChange(size){
      this.queryFormData.PageIndex = 1;
      this.queryFormData.PageSize = size;
        this.QueryGenerateDatas();
    },
    PageIndexChange(index){
      this.queryFormData.PageIndex = index;
      this.QueryGenerateDatas();
    },
    ItemSelChange(value){

    },
    GetReports(query){
      this.ReportList = [];
      this.ReportListLoading = true;
      GetReports({Condition:query,PageIndex:1,PageSize:100}).then(rst=>{
        if(rst.data.Success){
          this.ReportList = rst.data.Datas
        }
        else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
        this.ReportListLoading = false;
      })
    },
    GetItems(query){
      this.ItemList = [];
      this.itemListLoading = true;
      GetItemInfo({Condition:query}).then(rst=>{
        if(rst.data.Success){
          this.ItemList = rst.data.Datas
        }
        else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
        this.itemListLoading = false;
      })
    },
    GetSos(query){
      this.SoList = [];
      this.soListLoading = true;
      GetSoInfo({Condition:query,ItemNo:this.queryFormData.ItemNO}).then(rst=>{
        if(rst.data.Success){
          this.SoList = rst.data.Datas
        }
        else{
          this.$message.error(rst.data.msg)
        }
      }).finally(()=>{
        this.soListLoading = false;
      })
    },
    GenerateReport(){
      // this.generateModal = true;
      this.viewStatus = 'generate';
    },
    /**
     * 下载文件
     * @param row 
     */
    DownloadFile(row){
      console.log(row);
      var files = row.CFILES_LISTS;
      if(files.length>0){
        //循环下载文件
        row.DownLoading = true;
        try {
          files.forEach(file => {
            try {
              var fname= (row.CREPORT_NAME+'.'+row.CITEM_NO+'.'+row.CSO_NO+'.'+row.CPERIOD+'.'+file.TempName);
              window.open('http://192.168.49.16:9001'+file.FilePath)
              //downloadfile(file.FilePath,fname+((file.FileType==""||file.FileType==null)?'.xlsx':''))
              if(file.BakFilePath.length>0){
                //downloadfile(file.BakFilePath,fname+'_Bak'+'.xlsx')
              }
            } catch (error) {
              
            }
        });
        } catch (error) {
          
        }finally{
          row.DownLoading = false;
        }
        
      }
      else{
        this.$message.error("当前报告尚无文件！");
      }
    },
    ViewReportFile(row){
      this.reportViewTitle = row.CREPORT_NAME+'|'+row.CITEM_NO+'|'+row.CSO_NO+'|'+row.CPERIOD;
      var files = row.CFILES_LISTS;
      this.curReport = row;
       console.log(files);
      if(files.length>0){
        //  弹窗预览excel
        this.ViewFileLists = row.CFILES_LISTS.map((item)=>{return {...item,CFILE:null}});
        console.log("文件列表", this.ViewFileLists);
        
        //this.showReportView = true;
        this.viewStatus = 'view';
        // console.log(this.showReportView);
      }
      else{
        this.$message.error("当前报告尚无文件！");
      }
    },
    
     
  }
};
</script>
<style lang="scss">
.shipmentReportGenerate {
  padding: 0px;
  background: #fff;
  margin: 0px;
  height: calc(100vh - 125px);
  .audit-switch.vxe-switch.is--on .vxe-switch--button {
  background-color: #13ce66;
  }
  .audit-switch.vxe-switch.is--off .vxe-switch--button {
    background-color: #ff4949;
  }
  .showversion-switch.vxe-switch.is--on .vxe-switch--button {
    background-color: gray;
  }
  .showversion-switch.vxe-switch.is--off .vxe-switch--button {
    background-color: #13ce66;
  }
  .vxe-table--body-wrapper {
    height: calc(100vh - 315px);
  }
  .dialogContent {
    display: flex;
    height: 100%;
    .el-divider--vertical {
      height: 100%;  /* 修改高度为 100% */
    }
    .containerLeft{
      width: 20%;
      background-color: white;
    }
    .containerRight{
      width: 80%;
      .el-tabs__content {
          height: 100vh;
          overflow:scroll;
          position: relative;
      }
      .filelistcontainer{
        background-color:white;
        height: 50px;
        overflow-x: auto;
        .el-radio-button__inner, .el-radio-group {
          display: flex;
        }
      }
      .luckeysheetcontainer{
        background-color:white;
        height: calc(100vh - 60px);
        position: relative;
      }
    }
  }
   
}
</style>
