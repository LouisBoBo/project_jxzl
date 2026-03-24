<template lang="">
  <div class="shipmentReportManage" >   
    <div class="containerLeft">
      <vxe-form :inline="true" :data="formData"
          @submit="onSearch">
          <vxe-form-item span="12" align="left" >
            <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark"  style="margin-left:10px"
                content="新增报告" placement="top">
              <vxe-button  size="small" content="新增" status='success' icon="el-icon-plus" @click="ShowReportEdit('add')"></vxe-button>
            </el-tooltip>
            <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="编辑报告" placement="top">
              <vxe-button  size="small" content="编辑" status='primary' icon="el-icon-edit" @click="ShowReportEdit('edit')"></vxe-button>
            </el-tooltip>
            <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="删除报告" placement="top">
              <vxe-button  size="small" content="删除" status='danger' icon="el-icon-delete" @click="DelReport"></vxe-button>
            </el-tooltip>
          </vxe-form-item>
          <vxe-form-item field='condition' span="12" align="right">
            <template #default="{data}">
              <vxe-input  size="small" clearable v-model="data.condition" placeholder="报告关键字查询" type="search" clearable @search-click="onSearch"></vxe-input>
            </template>
          </vxe-form-item>
      </vxe-form>
      <div style="text-align:center;">
        <vxe-table
          :loading="reportLoading"
          border resizable  
          ref="ReportTable"
          :data="ReportDatas"
          highlight-current-row
          :show-header="false"
          border="none"
          @current-change="ReportSelect"
          :row-config="{useKey: true}" :column-config="{useKey:true}"
          >
          <vxe-column>
            <template #default="{row}">
              <el-card shadow="always" >
                <div style="display:flex;">
                  <el-descriptions :title="row.CCODE" column='1' :colon="false">
                    <el-descriptions-item label="名称">{{row.CNAME}}</el-descriptions-item>
                    <el-descriptions-item label="描述">{{row.CDESC}}</el-descriptions-item>
                    <el-descriptions-item label="类别">{{row.CTYPE_NAME}}</el-descriptions-item>
                  </el-descriptions>
                  <div style="text-align:center;">
                    <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                    content="导出全部文件进行查看" placement="top">
                      <vxe-button :style="{'fontSize':'25px'}" 
                      mode="text" status="success" 
                      @click="PreviewReportAllFile(row)" 
                      icon="el-icon-download"></vxe-button>
                    </el-tooltip>
                    <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                    :content="'已关联'+row.CTEMP_COUNT+'个文件'" placement="top">
                    <el-tag :style="{'fontSize':'15px'}" type="warning">{{row.CTEMP_COUNT}}</el-tag>
                    </el-tooltip>
                  </div>
                </div>
              </el-card>
            </template>
          </vxe-column>
        </vxe-table>
        <el-pagination background
          @size-change="ReportSizeChange"
          @current-change="ReportIndexChange"
          :current-page="formData.PageIndex"
          :page-sizes="[10,50,100, 200, 300, 400,500,1000]"
          :page-size="formData.PageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="formData.TotalCount">
        </el-pagination>
      </div>
    </div>
    <el-divider direction="vertical"></el-divider>
    <div class="containerRight">
      <div class="right_up">
        <vxe-form :inline="true" 
          @submit="onSaveLink">
          <vxe-form-item span="18" align="left">
            <template #default>
              <vxe-button  size="small" status="primary" icon="el-icon-plus" @click="ShowAllTemps">添加文件模板</vxe-button>
              <!-- <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="文件模板的添加、删除、顺序调整都需要点击保存变更才会生效" placement="top">
                <vxe-button  size="small" :loading = "saveLinkLoading" icon="el-icon-check" type="submit" status="success">保存变更</vxe-button>
              </el-tooltip> -->
            </template>
          </vxe-form-item>
          <vxe-form-item span="6" align="right">
            <vxe-input  size="small" v-model="linkCondition" type="search" placeholder="文件模板关键字查询" @keyup="LinksearchEvent"></vxe-input>
          </vxe-form-item>

      </vxe-form>
      <div>
        <vxe-table
          :loading="reportLinkLoading"
          border resizable  
          ref="LinkTable"
          :data="reportLinkDataView"
          :row-config="{useKey: true}" :column-config="{useKey:true}"
          class="linkTable"
          highlight-current-row
          :show-header="true"
          @current-change="ReportLinkSelect"
          border='full'
          >
          <vxe-column type="seq" width="50" title="顺序" align="center"></vxe-column>
          <vxe-column field="CCODE" title="编号" type="html" width="100" align="center"></vxe-column>
          <vxe-column field="CNAME" title="名称" type="html" width="180" align="center"></vxe-column>
          <vxe-column field="CDESC" title="描述" type="html" align="center"></vxe-column>
          <vxe-column width="150" title="操作" align="center">
            <template #default="{ row }">
              <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="导出excel进行查看" placement="top">
                <vxe-button :style="{'fontSize':'20px'}" 
                    mode="text" status="success"  
                    @click="PreviewReportFile(row)" 
                    icon="el-icon-view"></vxe-button>
              </el-tooltip>
              <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="移除文件模板" placement="top">
                <vxe-button :style="{'fontSize':'20px'}" 
                    mode="text" status="danger"  
                    @click="RemoveLinkTemp(row)"
                    icon="el-icon-delete">
                </vxe-button>
              </el-tooltip>
              <!-- <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark"
                content="调整顺序" placement="top">
                <span class="drag-btn">
                  <i class="el-icon-rank"></i>
                </span>
              </el-tooltip> -->
              
            </template>
          </vxe-column>
        </vxe-table>
      </div>
      </div>
      <el-divider direction="horizontal"></el-divider>
      <div class="right_down">
        <vxe-form :inline="true" 
          @submit="onSaveLink">
          <vxe-form-item span="18" align="left">
            <template #default>
              <vxe-button  size="small" status="primary" icon="el-icon-plus" @click="ShowAllItems">选择关联料号</vxe-button>
            </template>
          </vxe-form-item>
          <vxe-form-item span="6" align="right">
            <vxe-input  size="small" v-model="linkItemCondition" type="search" placeholder="关键字查询" @keyup="searchDown"></vxe-input>
          </vxe-form-item>

      </vxe-form>
      <div>
        <vxe-table
          :loading="reportLinkLoading"
          border resizable  
          ref="LinkTable"
          :data="itemTable"
          :row-config="{useKey: true}" :column-config="{useKey:true}"
          class="linkTable"
          highlight-current-row
          :show-header="true"
          @current-change=""
          border='full'
          >
          <vxe-column type="seq" width="50" title="顺序" align="center"></vxe-column>
          <vxe-column field="CITEM_NO" title="编号" type="html" align="center"></vxe-column>
          <vxe-column field="CDATETIME_CREATED" title="关联时间" type="html" align="center"></vxe-column>
          <vxe-column width="150" title="操作" align="center">
            <template #default="{ row }">
              <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="删除关联" placement="top">
                <vxe-button :style="{'fontSize':'20px'}" 
                    mode="text" status="danger"  
                    @click="deleteItemLink(row)"
                    icon="el-icon-delete">
                </vxe-button>
              </el-tooltip>
            </template>
          </vxe-column>
        </vxe-table>
      </div>
      </div>
      
    </div>
    
    

    <vxe-modal v-model="showReportEdit" show-zoom resize width="600" remember>
      <template #title>
        <span>{{reportEditTitle}}</span>
      </template>
      <template #default>
        <vxe-form 
        vertical :loading="reportEditLoading"
        @submit="EditSubmit" 
          :rules="reportEditRules" ref="reportEditForm"
           :data="reportEditData"  >
          <vxe-form-item span="24" title="编号" field="CCODE">
            <template #default="{data}">
            <vxe-input  v-model="data.CCODE"  ></vxe-input>
            </template>
          </vxe-form-item>
          <vxe-form-item span="24" title="名称" field="CNAME">
            <template #default="{data}">
            <vxe-input v-model="data.CNAME"  ></vxe-input>
            </template>
          </vxe-form-item>
          <vxe-form-item span="24" title="类别" field="CTYPE_ID">
            <template #default="{data}">
            <vxe-select v-model="data.CTYPE_ID"  resize="vertical" show-word-count>
              <vxe-option v-for="type in types" :key="type.CTYPE_CODE" :label="type.CTYPE_NAME" :value="type.CID"></vxe-option>
            </vxe-select>
            </template>
          </vxe-form-item>
          <vxe-form-item span="24" title="描述" field="CDESC">
            <template #default="{data}">
            <vxe-textarea v-model="data.CDESC"  resize="vertical" show-word-count></vxe-textarea>
            </template>
          </vxe-form-item>
          <vxe-form-item span="24" align="right">
            <template #default>
              <vxe-button @click="cancelEdit()">取消</vxe-button>
              <vxe-button type="submit" status="success">确定</vxe-button>
            </template>
          </vxe-form-item>
        </vxe-form>
      </template>
    </vxe-modal>


    <vxe-modal v-model="showAllTemp" show-zoom resize width="600" remember>
      <template #title>
        <span>选择文件模板</span>
      </template>
      <template #default>
        <vxe-form :inline="true" :data="allTempFormData"
          @submit="onSearchAllTemp">
          <vxe-form-item field='condition' span="24" align="right">
            <template #default="{data}">
              <vxe-input clearable v-model="data.condition" placeholder="文件模板关键字查询" type="search" 
              clearable @search-click="onSearchAllTemp"></vxe-input>
            </template>
          </vxe-form-item>
      </vxe-form>
        <vxe-table
          :loading="allTempLoading"
          border resizable  
          ref="AllTempTable"
          :data="allTempDatas"
          min-height="500"  
          highlight-current-row
          @checkbox-all="SelectAllTempEvent"
          @checkbox-change="SelectAllTempChangeEvent"
          :row-config="{useKey: true}" :column-config="{useKey:true}"
          >
          <vxe-column type="checkbox" width='40'></vxe-column>
          <vxe-column field="CCODE" title="编号"></vxe-column>
          <vxe-column field="CNAME" title="名称"></vxe-column>
          <vxe-column field="CDESC" title="描述"></vxe-column>
        </vxe-table>
        <el-pagination
          @size-change="AllTempSizeChange"
          @current-change="AllTempIndexChange"
          :current-page="allTempFormData.PageIndex"
          :page-sizes="[10,50,100, 200, 300, 400,500,1000]"
          :page-size="allTempFormData.PageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="allTempFormData.TotalCount">
        </el-pagination>
        <vxe-form @submit="SelTempSubmit" >
          <vxe-form-item span="24" align="right">
            <template #default>
              <el-tooltip open-delay="500" hide-after="5000" class="tooltip" effect="dark" 
                content="添加完成后需保存变更才会生效" placement="top">
                <vxe-button type="submit" icon="el-icon-check" status="success">添加到报告</vxe-button>
              </el-tooltip>
            </template>
          </vxe-form-item>
        </vxe-form>
      </template>
    </vxe-modal>

    <vxe-modal v-model="showItemTemp" width="560" height="610" resize show-footer>
            <template #title>
                <span>选择料号</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #buttons>
                </template>
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="searchItemCondition"
                        placeholder="请输入关键词" @input="GetAllItem" @keyup.enter.native="GetAllItem" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="GetAllItem"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTablePotion" style="width: 100%" height="400px"
                :data="allItemTable">
                <el-table-column type="selection"></el-table-column>
                <el-table-column prop="CITEM_NO" label="产品料号" align="center"></el-table-column>
            </el-table>
            <vxe-pager background align="right" size="mini" style="margin-bottom: -10px;"
                @page-change="pageChange" :current-page.sync="pagObj.currentPage"
                :page-size.sync="pagObj.pageSize" :total="pagObj.totalResult" :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :layouts="[
                    'PrevPage',
                    'JumpNumber',
                    'NextPage',
                    'Sizes',
                    'Total',
                ]">
            </vxe-pager>
            <template #footer>
                <el-button size="small" @click="showItemTemp = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirmAdd">确定</el-button>
            </template>
        </vxe-modal>

    <vxe-modal v-model="exportModal" show-zoom resize width="600" remember>
      <template #title>
        <span>[{{exportModalTitle}}]导出前参数录入</span>
      </template>
      <template #default>
        <vxe-form vertical
             :loading="exportParamLoading">
                <vxe-form-item v-for="(item, index) in exportParams" :key="item.value+index"
                 :title="'('+item.key+')'+item.desc+':'" :field="item.key">
                    <div v-if="item.desc.includes('图片')">
                        <vxe-input style="width:100%" v-model="item.value" 
                            placeholder="请上传图片" :loading="item.uploadPicLoading">
                            <template #suffix>
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                                content="上传图片" placement="top">
                                <vxe-button @click="UploadPic(item,index)" :loading="item.uploadPicLoading"
                                mode="text" icon="vxe-icon-upload"></vxe-button>
                            </el-tooltip>
                            </template>
                        </vxe-input>
                    </div>
                     <div v-else>
                        <vxe-input v-model="item.value" />
                    </div>
                </vxe-form-item>
            </vxe-form>
        <vxe-form @submit="ExportSubmit" >
          <vxe-form-item span="24" align="right">
            <template #default>
              <vxe-button :loading="exportLoading" type="submit" status="success">开始导出</vxe-button>
            </template>
          </vxe-form-item>
        </vxe-form>
      </template>
    </vxe-modal>


  </div>
</template>

<script>

import { VXETable } from 'vxe-table'
import XEUtils from 'xe-utils'
import Sortable from 'sortablejs'
import { GetReports,AddReport,UpdateReport,DeleteReport,GetReportTemp, GetAllReportType
  ,UpdateReportTemp,GetTempList,GetTempDataSource,GetReportDataSource, GetAllItem, SaveLinkItems, GetAllLink, DeleteLink
  ,ExportExcel,UploadPic } from "./Api";
import { saveAs } from 'file-saver';
export default {
  name: "shipmentReportManage",
  components: {
  },
  data() {
    return {
      // 报告列表与编辑状态
      reportLoading:false,//报告查询加载
      showReportEdit:false,//报告新增、编辑弹窗
      reportEditTitle:'',//报告新增、编辑弹窗标题
      reportEditLoading:false,//报告新增、编辑提交加载
      selReportData:null,//选中报告
      reportEditData:{CCODE:'',CNAME:'',CDESC:'', CTYPE_ID:''},//报告新增、编辑弹窗对象
      reportEditRules:{
        CCODE: [
          { required: true, message: '必填校验' }
        ]
      },//报告新增、编辑规则

      // 查询条件
      formData:{
        condition:"",
        PageIndex:1,
        PageSize:10,
        TotalCount:0,
      } ,//报告查询条件

      // 模板查询条件
      allTempFormData:{
        condition:"",
        PageIndex:1,
        PageSize:10,
        TotalCount:0,
      } ,//模板查询条件
      ReportDatas:[],//报告列表
      reportLinkDatas:[],//报告模板关联列表
      reportLinkDataView:[],//报告模板关联列表
      selLinkData:null,//选中关联数据
      reportLinkLoading:false,//关联数据加载
      showAllTemp:false,//添加模板弹窗
      allTempDatas:[],//所有模板数据
      selTempDatas:[],//选中模板数据
      allTempLoading:false,//所有模板数据加载
      saveLinkLoading:false,//保存报告模板关联加载
      linkCondition:'',//关联模板查询关键字
      linkItemCondition:'',//关联料号查询关键字

      // 导出相关
      exportModal:false,//导出时输入参数弹窗
      exportModalTitle:'',//导出时输入参数弹窗标题
      exportParamLoading:false,//导出加载参数时加载
      exportParams:[],
      exportLoading:false,//导出文件loading
      exportLists:[],//当前导出的模板文件列表


      pagObj: {
                currentPage: 1,
                pageSize: 50,
                totalResult: 0,
      },

      //料号表格
      itemTable:[],
      allItemTable:[],
      showItemTemp:false,
      searchItemCondition:'',//关联料号查询关键字

      types:[],//报告类别列表
    }
  },  
  created() {
    // 初始化拖拽排序
    this.rowDrop()
  },
  mounted() {
    // 默认查询一次报告列表
    this.GetReports();
  },
  beforeDestroy () {
    if (this.sortable1) {
      this.sortable1.destroy()
    }
  },
  methods: {
    // 关联模板拖拽排序
    rowDrop () {
        this.$nextTick(() => {
          const Table = this.$refs.LinkTable
          this.sortable1 = Sortable.create(Table.$el.querySelector('.body--wrapper>.vxe-table--body tbody'), {
            handle: '.drag-btn',
            onEnd: ({ newIndex, oldIndex }) => {
              const currRow = this.reportLinkDatas.splice(oldIndex, 1)[0]
              this.reportLinkDatas.splice(newIndex, 0, currRow)
            }
          })
        })
    },
    onSearch(){
      this.formData.PageIndex = 1;
      this.GetReports();
    },
    ReportSelect({row}){
      this.selReportData = row;
      this.GetReportLinkData();
    },
    ReportLinkSelect({row}){
      this.selLinkData = row;
    },
    GetReportLinkData(){
      if(this.selReportData!=null){
        this.reportLinkDatas = [];
        this.reportLinkDataView = [];
        this.selLinkData = null;
        this.reportLinkLoading = true; 
          GetReportTemp(this.selReportData.CID).then(rst=>{
            if(rst.data.Success){
              this.reportLinkDatas = rst.data.Datas;
              this.LinksearchEvent();
            }else{
                this.$message.error(rst.data.msg);
            }
          }).finally(()=>{
            this.reportLinkLoading = false; 
          });

          GetAllLink(this.selReportData.CID, "").then(rs=>{
                if(rs.data.Success){
                  this.itemTable = rs.data.Datas;
                  
                }else{
                  this.$message.error(rs.data.Content);
                }
              });
      }
    },
    ShowAllTemps(){
      if(this.selReportData==null){
        this.$message.warning("请先选择报告！");
        return;
      }
      this.showAllTemp = true;
      this.GetTempList();
    },

    ShowAllItems(){
      if(this.selReportData==null){
        this.$message.warning("请先选择报告！");
        return;
      }
      this.searchItemCondition = ""
      this.showItemTemp = true;
      this.GetAllItem();
    },

    GetAllItem(){
      this.allItemTable = [];
      GetAllItem(this.searchItemCondition, 1, this.pagObj.pageSize).then(rst=>{
        if(rst.data.Success){
          this.allItemTable = rst.data.Datas;
          this.pagObj.totalResult = rst.data.TotalRows;
        }else{
            this.$message.error(rst.data.Content);
        }
      });
    },

    pageChange(){
      GetAllItem(this.searchItemCondition, this.pagObj.currentPage, this.pagObj.pageSize).then(rst=>{
        if(rst.data.Success){
          this.allItemTable = rst.data.Datas;
          this.pagObj.totalResult = rst.data.TotalRows;
        }else{
            this.$message.error(rst.data.Content);
        }
      });
    },

    confirmAdd(){
        
        var selItems = this.$refs.xTablePotion.selection
        if(selItems.length<1){
          this.$message.warning("请先选择要关联的料号！");
          return;
        }
        SaveLinkItems({
            reportId:this.selReportData.CID,
            Ids:selItems.map(x=>x.CID)
        }).then(rst=>{
            if(rst.data.Success){
              this.$message.success(rst.data.Content);
              this.showItemTemp = false;
              GetAllLink(this.selReportData.CID, "").then(rs=>{
                if(rs.data.Success){
                  this.itemTable = rs.data.Datas;
                  
                }else{
                  this.$message.error(rs.data.Content);
                }
              });
            }else{
              this.$message.error(rst.data.Content);
            }
        });
    },

    deleteItemLink(row){
      VXETable.modal.confirm('您确定要删除吗？').then(res=>{
        if(res=="confirm"){
            DeleteLink(row.CID).then(rst=>{
        if(rst.data.Success){
          this.$message.success(rst.data.Content);
          GetAllLink(this.selReportData.CID, "").then(rs=>{
                if(rs.data.Success){
                  this.itemTable = rs.data.Datas;
                }else{
                  this.$message.error(rs.data.Content);
                }
              });
        }else{
          this.$message.error(rst.data.Content);
        }
      });
        }
      }); 
      
    },

    searchDown(){
      if(this.selReportData!=null){
        GetAllLink(this.selReportData.CID, this.linkItemCondition).then(rs=>{
                if(rs.data.Success){
                  this.itemTable = rs.data.Datas;
                  
                }else{
                  this.$message.error(rs.data.Content);
                }
              });
      }
    },

    SelTempSubmit(){
      if(this.selTempDatas.length<1){
        this.$message.warning("请先选择模板！");
        return;
      }
      for (let item of this.selTempDatas) {
        if(this.reportLinkDatas.find(x => x.CID === item.CID)===undefined){
          this.reportLinkDatas.push(item);
        }
      }
      this.showAllTemp = false;
      this.LinksearchEvent();
      this.onSaveLink();
    },
    RemoveLinkTemp(row){
      VXETable.modal.confirm('您确定要删除吗？').then(res=>{
        if(res=="confirm"){
            this.reportLinkDatas.splice(this.reportLinkDatas.indexOf(row),1)
            this.LinksearchEvent();
            this.onSaveLink();
        }
      }); 
      
    },
    onSaveLink(){
      if(this.selReportData==null){
        this.$message.warning("请先选择报告！");
        return;
      }
      this.saveLinkLoading = true;
      var datas = {
        ReportID:this.selReportData.CID,
        TempList:this.reportLinkDatas.map((item,index)=> {
          return ({TempID:item.CID,SEQ:index})
        })
      }
      UpdateReportTemp(datas).then(rst=>{
            if(rst.data.Success){
              this.$message.success(rst.data.msg);
              this.selReportData.CTEMP_COUNT = this.reportLinkDatas.length
              this.GetReportLinkData();
            }else{
              this.$message.error(rst.data.msg);
            }
          }).finally(()=>{
            this.saveLinkLoading = false;
          });
    },
    ReportSizeChange(size){
      this.formData.PageIndex = 1;
      this.formData.PageSize = size;
        this.GetReports();
    },
    ReportIndexChange(index){
      this.formData.PageIndex = index;
      this.GetReports();
    },
    GetReports(){
      this.ReportDatas = [];
      this.reportLinkDatas = [];
      this.reportLinkDataView = [];
      this.selReportData = null;
      this.reportLoading = true; 
      GetReports(this.formData).then(rst=>{
          if(rst.data.Success){
            this.ReportDatas = rst.data.Datas;
            this.formData.TotalCount = Number(rst.data.TotalRows);
          }else{
              this.$message.error(rst.data.msg);
          }
        }).finally(()=>{
          this.reportLoading = false; 
        });
    },
    ShowReportEdit(mode){
      if(mode=="add"){

        GetAllReportType().then(rst=>{
          if(rst.data.Success){
            this.types = rst.data.Datas;
          }
        });


        this.reportEditTitle = "新增报告";
        this.reportEditData = {CCODE:'',CNAME:'',CDESC:''}
        this.showReportEdit = true;
      }
      else{
        GetAllReportType().then(rst=>{
          if(rst.data.Success){
            this.types = rst.data.Datas;
          }
        });

        if(this.selReportData==null){
          this.$message.warning("请先选择报告！");
          return;
        }
        this.reportEditTitle = "编辑报告";
        this.reportEditData = Object.assign({}, this.selReportData);
        this.showReportEdit = true;
      }
    },
    EditSubmit(form){
      this.reportEditLoading = true;
        var datas = form.data;
        if(datas.CID == undefined){
          //新增
          AddReport(datas).then(rst=>{
            if(rst.data.Success){
              this.showReportEdit = false;
              this.$message.success(rst.data.msg);
              this.onSearch();
            }else{
              this.$message.error(rst.data.msg);
            }
          }).finally(()=>{
            this.reportEditLoading = false;
          });
        }
        else{
          //编辑
          UpdateReport(datas).then(rst=>{
            if(rst.data.Success){
              this.showReportEdit = false;
              this.$message.success(rst.data.msg);
              this.onSearch();
            }else{
              this.$message.error(rst.data.msg);
            }
          }).finally(()=>{
            this.reportEditLoading = false;
          });
        }
    },
    cancelEdit(){
      this.showReportEdit = false;
    },
    DelReport(){
      if(this.selReportData==null){
        this.$message.warning("请先选择报告！");
        return;
      }
      VXETable.modal.confirm('您确定要删除吗？').then(res=>{
        if(res=="confirm"){
          DeleteReport(this.selReportData).then(rst=>{
            if(rst.data.Success){
              this.$message.success(rst.data.msg);
              this.onSearch();
            }else{
              this.$message.error(rst.data.msg);
            }
          }).finally(()=>{
          });
        }
      }); 
    },
    AllTempSizeChange(size){
      this.allTempFormData.PageIndex = 1;
      this.allTempFormData.PageSize = size;
        this.GetTempList();
    },
    AllTempIndexChange(index){
      this.allTempFormData.PageIndex = index;
      this.GetTempList();
    },
    onSearchAllTemp(){
      this.allTempFormData.PageIndex = 1;
      this.GetTempList();
    },
    /**
     * 调接口获取所有文件模板信息
     */
    GetTempList(){
      this.allTempDatas = [];
      this.allTempLoading = true; 
      GetTempList(this.allTempFormData).then(rst=>{
          if(rst.data.Success){
            this.allTempDatas = rst.data.Datas;
            this.allTempFormData.TotalCount = Number(rst.data.TotalRows);
          }else{
              this.$message.error(rst.data.msg);
          }
        }).finally(()=>{
          this.allTempLoading = false; 
        });
    },
    /**
     * 选择文件模板的全选事件
     * @param param0 
     */
    SelectAllTempEvent ({ checked }) {
      const records = this.$refs.AllTempTable.getCheckboxRecords()
      this.selTempDatas = records;
      // console.log(checked ? '所有勾选事件' : '所有取消事件', records)
    },
    /**
     * 选择文件模板的单个事件
     * @param param0 
     */
    SelectAllTempChangeEvent ({ checked }) {
      const records = this.$refs.AllTempTable.getCheckboxRecords()
      this.selTempDatas = records;
      // console.log(checked ? '勾选事件' : '取消事件', records)
    },
    /**
     * 模板关联本地搜索
     */
    LinksearchEvent(){
      const filterName = XEUtils.toValueString(this.linkCondition).trim().toLowerCase()
      if (filterName) {
        const filterRE = new RegExp(filterName, 'gi')
        const searchProps = ['CCODE', 'CNAME', 'CDESC']
        const rest = this.reportLinkDatas.filter(item => searchProps.some(key => XEUtils.toValueString(item[key]).toLowerCase().indexOf(filterName) > -1))
        this.reportLinkDataView = rest.map(row => {
          const item = Object.assign({}, row)
          searchProps.forEach(key => {
            item[key] = XEUtils.toValueString(item[key]).replace(filterRE, match => `<span class="keyword-lighten">${match}</span>`)
          })
          return item
        })
      } else {
        this.reportLinkDataView = this.reportLinkDatas
      }
    },
    /**
     * 导出报告关联的全部文件的excel
     * @param row 报告行数据
     */
    PreviewReportAllFile(row){
      this.exportLists=[];
      this.exportParams = [];
      this.exportModalTitle = row.CNAME;
      this.exportModal = true;
      this.exportParamLoading = true;
      this.uploadPicUrl = '';
      GetReportDataSource(row.CID).then(rst=>{
        if(rst.data.Success){
          var params = rst.data.Datas.TotalArgs;
          this.exportLists = rst.data.Datas.TempList;
          this.exportParams = params.map(item=>{
                        return {
                            ...item,
                            uploadPicLoading:false
                        }
          });
        }else{
          this.$message.error(rst.data.msg);
        }
      }).finally(()=>{
        this.exportParamLoading = false;
      });
    },
    /**
     * 导出模板excel
     * @param row 模板行数据
     */
    PreviewReportFile(row){
      this.exportLists = [row];
      this.exportParams = [];
      this.exportModalTitle = row.CNAME;
      this.exportModal = true;
      this.exportParamLoading = true;
      this.uploadPicUrl = '';
      GetTempDataSource(row.CCODE).then(rst=>{
        if(rst.data.Success){
          this.exportParams = rst.data.Datas.TotalArgs;
        }else{
          this.$message.error(rst.data.msg);
        }
      }).finally(()=>{
        this.exportParamLoading = false;
      });
    },
    /**
     * 选择图片
     */
    UploadPic(item,index) {
      VXETable.readFile({
        types: ['png']
      }).then(file=>{
          var datas = new FormData();
          datas.append('file',file.file)
          item.uploadPicLoading = true;
          UploadPic(datas).then(rst=>{
                if(rst.data.Success){
                    item.value = rst.data.Datas;
                }else{
                this.$message.error(rst.data.msg);
                }
            }).finally(()=>{
                item.uploadPicLoading = false;
            })
            }).finally(()=>{
            })
    },

    ExportSubmit(){
      if(this.exportLists.length<1){
        this.$message.error("没有文件可以导出！")
        return
      }
      this.exportLoading = true;
      var param = {}
      this.exportParams.forEach(pitem => {
                  param[pitem.key] = pitem.value;
                  })
      this.exportLists.forEach(item=>{
        // 调用接口获取文件
        var datas = {
          TemplateNo:item.CCODE,
          Parameter:param
        }
        ExportExcel(datas).then(rst=>{
             if(rst.type=="application/json"){
              var jsonrst = ''
              var reader = new FileReader();
              reader.readAsText(rst);
              reader.onload=()=>{
                jsonrst = JSON.parse(reader.result);
                this.$message.error(item.CNAME+"\n"+jsonrst.Content)
              }
             }
             else{
              saveAs(rst,item.CNAME+'.xlsx');
               this.exportModal = false;
             }
        }).finally(()=>{
          this.exportLoading = false;
        });
      })
    },
  },
};
</script>
<style lang="scss">
.shipmentReportManage {
  // padding: 5px;
  background: #fff;
  margin: 0px;
  // height: calc(100vh - 127px);
  height: calc(100vh - 125px);
  display: flex;
  
 
  .dialogContent {
    display: flex;
    height: 28px;
    justify-content: flex-start;
    align-items: center;
  }
   
  .el-divider--vertical {
    height: 100%;  /* 修改高度为 100% */
  }
  .containerLeft{
    width: 40%;
    .vxe-table--body-wrapper {
            height: calc(100vh - 214px);
        }
    .el-card__body, .el-main {
        padding: 10px;
    }
    .el-descriptions__header {
        margin-bottom: 2px;
    }
    .el-descriptions :not(.is-bordered) .el-descriptions-item__cell {
      padding-bottom: 2px;
    }
  }
  .containerRight{
    width: 60%;

    .right_up{
      height: calc(50vh - 90px);
      .vxe-table--body-wrapper {
            height: calc(100vh - 640px);
        }
    }

    .right_down{
      height: calc(50vh - 90px);
      .vxe-table--body-wrapper {
            height: calc(100vh - 640px);
        }
    }

    
  }


    .linkTable .drag-btn {
      cursor: move;
      font-size: 20px;
      padding: 2px 10px;
    }
    .linkTable .vxe-body--row.sortable-ghost,
    .linkTable .vxe-body--row.sortable-chosen {
      background-color: #dfecfb;
    }
  .keyword-lighten {
    color: #000;
    background-color: #FFFF00;
  }
}
</style>
