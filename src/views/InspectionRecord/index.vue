<template lang="">
    <div :class="isCilent ? 'InspectionRecord InspectionRecord1' : 'InspectionRecord'">
      <!-- 表头 -->
      <vxe-form size="mini">
        <vxe-form-item title="工单编号" :item-render="{}" :span="4">
          <template #default="{ data }">
            <el-input
                size="mini"
                v-model="orderValue"
                @keyup.enter.native="screenBtn"
                placeholder="工单编号"
              />
          </template>
        </vxe-form-item>
        <vxe-form-item title="流程卡号" :item-render="{}" :span="4">
          <template #default="{ data }">
           <el-input
                size="mini"
                v-model="listP"
                @keyup.enter.native="screenBtn"
                placeholder="流程卡号"
            />
          </template>
        </vxe-form-item>
        <vxe-form-item title="班次" :item-render="{}" :span="4">
            <template #default="{ data }">
              <el-select
                    filterable
                    size="mini"
                    v-model="classes"
                  >
                  <el-option
                      v-for="item in product"
                      :key="item.CID"
                      :label="item.CSHIFT"
                      :value="item.CSHIFT"
                    >
                  </el-option>
                </el-select>
            </template>
        </vxe-form-item>

         <vxe-form-item title="检验模版" :item-render="{}" :span="4">
            <template #default="{ data }">
             <el-input
                  size="mini"
                  v-model="templateName"
                  @keyup.enter.native="screenBtn"
                  placeholder="检验模版"
                />
            </template>
        </vxe-form-item>

        <vxe-form-item title="产品型号" :item-render="{}" :span="4">
            <template #default="{ data }">
             <el-input
                  size="mini"
                  v-model="typeValue"
                  @keyup.enter.native="screenBtn"
                  placeholder="产品编码/型号"
              />
            </template>
        </vxe-form-item>

          <vxe-form-item title="时间" :item-render="{}" :span="4">
            <template #default="{ data }">
             <el-date-picker
                  size="mini"
                  v-model="dataValue"
                  style="width:250px"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  type="datetimerange"
                  align="right"
                  :default-time="[
                    timeDate,
                    timeDate === '20:00:00' ? '08:00:00' : '20:00:00',
                  ]"
                >
              </el-date-picker>
            </template>
        </vxe-form-item>



        <vxe-form-item title="客户代码" :item-render="{}" :span="4">
          <template #default="{ data }">
          <el-input
              size="mini"
              v-model="customerCode"
              @keyup.enter.native="screenBtn"
              placeholder="客户代码"
            />
          </template>
      </vxe-form-item>

        <vxe-form-item title="状态" :item-render="{}" :span="4">
            <template #default="{ data }">
            <el-select
                  filterable
                  size="mini"
                  v-model="status"
                >
                  <el-option
                    v-for="(item,index) in statusOptions"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
              </el-select>
            </template>
        </vxe-form-item>

          <vxe-form-item title="工序" :item-render="{}" :span="4">
            <template #default="{ data }">
            <el-select
                clearable 
                filterable
                v-model="processes"
                size="mini"
                :filter-method="prodCode"
                @focus="prodCode('')"
                >
                  <el-option
                    v-for="item in procedure"
                    :key="item.CPROCESS_ID"
                    :label="item.CPROCESS_NAME"
                    :value="item.CPROCESS_ID"
                    >
                  </el-option>
              </el-select>
            </template>
        </vxe-form-item>

          <vxe-form-item title="检验结果" :item-render="{}" :span="4">
            <template #default="{ data }">
              <el-select
                    filterable
                    size="mini"
                    v-model="result"
                  >
                    <el-option label="全部" value="-1"></el-option>
                    <el-option label="合格" value="1"></el-option>
                    <el-option label="不合格" value="2"></el-option>
                </el-select>
            </template>
        </vxe-form-item>

        <vxe-form-item  :span="4">
            <template #default="{ data }">
                  <div style="display:flex;align-items:center;">
                      <vxe-button
                          size="mini"
                          status="primary"
                          content="查询"
                          icon="el-icon-search" 
                          @click="screenBtn"
                      ></vxe-button>
                      <vxe-button 
                          status="info" 
                          content="重置" 
                          @click="reset" 
                          size="mini"  
                          icon="el-icon-refresh-right"
                      ></vxe-button>
                      <vxe-button     
                          size="mini"
                          icon="el-icon-upload"
                          @click="exportAllDataEvent"
                      >导出</vxe-button>
                  </div>  
            </template>
        </vxe-form-item>
      </vxe-form>
        
   
      <vxe-table 
          border 
          ref="xTable1" 
          show-overflow
          :data="tableData" 
          :export-config="{}"
          :footer-method="footerMethod"
          :loading="loading"
          resizable
          @cell-dblclick="handleTableRow"
          :row-config="{isHover: true, isCurrent:true}"
          show-footer
         >

          <vxe-column sortable field="CINSPECT_TYPE" title="检验类型"  width="7%" fixed="left">
            <template #default="{row}">
              <span  :style="{color:row.CRESULT == '2' ? 'red' :''}">{{ row.CINSPECT_TYPE == '1' ? '首件' : (row.CINSPECT_TYPE == '2' ? '复测' : (row.CINSPECT_TYPE == '3' ? '批量' : (row.CINSPECT_TYPE == '4' ? '工艺试验' : '类型分析')))}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CPROCESS_NAME" title="工序"  width="7%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CPROCESS_NAME}}</span>
            </template>
          </vxe-column>
            <vxe-column sortable field="CTEMPLATE_NAME" title="检验模板" width="10%">
              <template #default="{row}">
                <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CTEMPLATE_NAME}}</span>
              </template>
          </vxe-column>       
          <!-- <vxe-column sortable field="CWC_NAME" title="设备"  width="8%" ></vxe-column> -->
          <!-- <vxe-column sortable field="CITEM_NAME" title="测试项目"  width="8%" ></vxe-column> -->
          <vxe-column sortable field="CSCAN_BARCODE" title="工单编号"  width="10%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CSCAN_BARCODE}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CMO_LOT" title="流程卡号"  width="10%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CMO_LOT}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CITEM_NO" title="产品型号"  width="10%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CITEM_NO}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CUSTOMER_CODE" title="客户代码"  width="10%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CUSTOMER_CODE}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CSUBMIT_QTY" title="送检数量"  width="7%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CSUBMIT_QTY}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CUNIT" title="单位"  width="7%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CUNIT}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CSTATUS" title="状态"  width="7%" >
            <template #default="{row}">
            <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CSTATUS == 0 ? '待接收' :(row.CSTATUS == 1 ? '待检验' :'已检验')}}</span>
          </template>
          </vxe-column>
          <vxe-column sortable field="CSUBMIT_TIME" title="送检时间"  width="10%" >
              <template #default="{ row }">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{ getTime(row.CSUBMIT_TIME) }}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CSUBMIT_USER_NAME" title="送检人"  width="7%" >
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CSUBMIT_USER_NAME}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CSUBMIT_REMARK" title="送检备注"  width="7%">
            <template #default="{row}">
              <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CSUBMIT_REMARK}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CINSPECT_TIME" title="检验时间"  width="7%">
            <template #default="{row}">
            <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{getTime(row.CINSPECT_TIME)}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CINSPECT_USER_NAME" title="检验人"  width="7%">
            <template #default="{row}">
            <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CINSPECT_USER_NAME}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable  title="检验结果"  width="7%">
            <template #default="{row}">
            <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CRESULT == '1' ? '合格' : (row.CRESULT == '2' ? '不合格' : '')}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable field="CINSPECT_REMARK" title="检验备注"  width="7%">
            <template #default="{row}">
            <span :style="{color:row.CRESULT == '2' ? 'red' :''}">{{row.CINSPECT_REMARK}}</span>
            </template>
          </vxe-column>
          <vxe-column sortable title="操作"  width="150" fixed="right">
            <template #default="{row}">
              <el-button type="text" @click="detailBtn(row)">项目详情</el-button>
              <el-button type="text" @click="daochu(row)"> 导出 </el-button>
              <el-button type="text" @click="yulan(row)"> 预览 </el-button>

              <!-- <el-button type="text" @click="delBtn(row)" :disabled="row.CSTATUS !==0 && row.CSTATUS !== 1">删除</el-button> -->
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

      <!-- 详情弹窗 -->
      <vxe-modal :maskClosable='true'  show-zoom resize 
          v-model="showEdit"
          v-if="showEdit"
          width="1100"
          @close="close('form')" >
          <template #title>
            <span>项目详情</span>
          </template>
          <template #default>
              <vxe-table
                  ref="xTable2"
                  border
                  align="center"
                  height="600"
                  show-overflow
                  keep-source
                  :loading="loading1"
                  :column-config="{ resizable: true }"
                  :row-config="{ isHover: true}"
                  :data="tableData1"
                  >
                   <vxe-column sortable
                      align="left"
                      width="70"
                      field="CSEQ"
                      title="排序"
                      fixed="left"
                    >
                        <template #default ="{row}">
                          <span>{{row.CSEQ}}</span>
                        </template> 
                    </vxe-column>
                    <vxe-column sortable
                      align="left"
                      width="120"
                      field="CTEMPLATE_ITEM_NAME"
                      title="项目名称"
                      fixed="left"
                    >
                        <template #default ="{row}">
                          <span>{{row.CTEMPLATE_ITEM_NAME}}</span>
                        </template>
                    </vxe-column>
                    <!-- <vxe-column sortable
                      align="left"
                      field="CTEMPLATE_ITEM_DESC"
                      title="项目描述"
                      fixed="left"
                    > 
                        <template #default ="{row}">
                          <span>{{row.CTEMPLATE_ITEM_DESC}}</span>
                        </template>
                    </vxe-column> -->

                    <vxe-column sortable
                      align="left"
                      field="CPOSITION"
                      width="120"
                      title="取样位置"
                      fixed="left"
                    > 
                        <template #default ="{row}">
                          <span>{{row.CPOSITION}}</span>
                        </template>
                    </vxe-column>

                    <vxe-column sortable
                      align="left"
                      field="CSUBMIT_REQUEST"
                      title="送检要求"
                      fixed="left"
                    > 
                       <template #default="{ row }">
                        {{ row.CSUBMIT_REQUEST && row.CSUBMIT_REQUEST.startsWith('$SP') ? '' : row.CSUBMIT_REQUEST }}
                       </template>
                    </vxe-column>
      
                    <vxe-column sortable
                      align="left"
                      width="120"
                      field="CINPUT_VALUE"
                      title="录入值"
                    >  
                        <template #default ="{row}">
                          <span>{{row.CINPUT_VALUE}}</span>
                        </template>      
                    </vxe-column>
                    <vxe-column sortable
                      align="left"
                      width="120"
                      field="CRESULT"
                      title="判断结果"
                    >      
                      <template #default="{ row }">
                        <span :style="{color:row.CRESULT === 1 ? 'green' : (row.CRESULT === 2 ? 'red' : '')}">{{row.CRESULT === 2 ? '不合格' : (row.CRESULT === 1 ? '合格' : '')}}</span>
                      </template>
                    </vxe-column>

                    <vxe-column sortable
                      align="left"
                      width="120"
                      field="CIMAGE"
                      title="下载"
                    >  
                        <template #default ="{row}">

                          <el-popover
                            placement="right"
                            width="400"
                            trigger="click">
                            <div v-for="item in imgData" :key="item.CID">
                             <!-- <a href="#"  @click="downloadImage(item)">{{item.CIMAGE_NAME}}</a> -->
                              <el-button 
                               type="text" 
                               @click="downloadImage(item)">{{item.CIMAGE_NAME}}</el-button>
                                 &nbsp; &nbsp; &nbsp;  &nbsp; &nbsp; &nbsp;
                               <el-button 
                               v-if="!isExcelFile(item)" 
                               type="text" 
                               @click="viewFileBtn(item)">预览</el-button>
                            </div>
                           
                            <el-button  type="text" slot="reference" @click="GetStandardImg(row)">附件</el-button>
                          </el-popover>
                        </template>      
                    </vxe-column>
              </vxe-table>
          </template>
      </vxe-modal>


            <!-- 图片弹窗 -->
            <vxe-modal :maskClosable='true'  show-zoom resize 
                  title="查看图片详情"
                  v-model="showImgeModal"
                  width="600" 
                  height="350">
                  <template #default>
                    <div style="display:flex;">
                      <el-image
                        style="width: 250px;margin-right:10px;height:200px;"
                        v-for="item in imageValue"
                        :src="item.CIMAGE_CONTENT"
                        :preview-src-list="imageValue.map(item => item.CIMAGE_CONTENT)"
                        >
                      </el-image>
                    </div>   
                  </template>
            </vxe-modal>


          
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

       

       <vxe-modal show-footer v-model="showEdit2" width="400" height="300">
            <template #title>
                <span>导出</span>
            </template>
            <div>
              <div>
                  <span>导出类型</span>&nbsp;
                  <el-radio-group v-model="radioType">
                    <el-radio label="Excel">Excel</el-radio>
                    <el-radio label="PDF">PDF</el-radio>
                  </el-radio-group>
              </div>
               
            </div>
            <template #footer>
              <el-button 
                @click="quxiao()"
                style="line-height: 6px; margin: 5px; margin-bottom: 8px;margin-right: 15px;"
                >取消</el-button>
              <el-button 
                type="primary" 
                @click="queding()"
                style="line-height: 6px; margin: 5px; margin-bottom: 8px;margin-right: 15px;"
                >确定</el-button>
            </template>

        </vxe-modal>

    </div>
  </template>
  <script>
  import {
    workCmo,
    GetInspectionRecord,
    GetInspectItem,
    DeleteData,
    GetProcessList,
    GetImages,
    GetStandardImg,
    GetParameters,
    ExportExcel,
    ExportPdf,
    GetAllTemplate
  } from "./Api";
  import moment from "moment";
  import { getCookie } from "@/util/setStore";
  import debounce from 'lodash/debounce';

  import * as XLSX from 'xlsx';
  export default {
      name: "InspectionRecord",
      components: {},
      data() {
          return {
              moment,
              working:'', //工序
              dataValue:[],
              showViewFile:false,
              customerCode:'', //客户代码
              formworkOption:[],
              showModal: false, //弹窗
              valueMI: "", //检验类型
              formwork: "", //工序
              orderValue: "", //工单号
              typeValue: "", //产品型号
              keyword: "", //关键词搜索
              tableData: [], //表单数据
              showEdit: false, //弹窗
              testC:'',
              statusValue:'',
              listP:"",//流程卡号
              workCmo:[],//流程卡号
              classes:'', //班次
              status:'-1',
              result:'-1',
              processes:'',
              statusOptions:[
                  {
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
                    CID:0,
                    CSHIFT:'全部'
                  },
                  {
                    CID:1,
                    CSHIFT:"白班"
                  },{
                    CID:2,
                    CSHIFT:"晚班"
                  }
                ], //班次
              pageParams: {
                  currentPage: 1,
                  pageSize: 10,
                  totalResult: 10,
              }, //分页
              typeId: [
                  {
                    lable:1,
                    value:'首件'
                  },{
                    lable:2,
                    value:'巡检'
                  }
              ], //检验类型
              id: 0, //post提交
              title: "",
              explain: "", //文本域
              loading:false,
              loading1: false,
              tableData1: [],
              Records: [], //复选框
              showEdit:false,
              procedure:[],
              imageValue:[],
              showImgeModal:false,
              imgData:[],
              rowFile:'',
              showEdit2: false,
              radioType: 'Excel',
              allTempalte:[],
              previewUrl:'',
              templateName:'',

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
        this.GetInspectionRecord()
        this.GetAllTemplateFn()
        this.status = this.statusOptions[0].value
    },
    mounted() {

    },
    methods: {

      GetAllTemplateFn(){
        GetAllTemplate().then(res=>{
          if (res.code == 200 && res.data.Success) {
             this.allTempalte = res.data.Datas
          }
        })
      },
      daochu(row) {
        this.rowobj = row
        // GetParameters({ id: row.CID }).then(res => {
        //   if (res.code == 200 && res.data.Success) {
        //     this.filterData = res.data.Datas
        //   } else {
        //     this.$message.error(res.data.Content)
        //   }
        // })
        this.showEdit2 = true
      },


    queding() {
        let CCODE = this.allTempalte.filter(item=>item.CNAME === this.rowobj.CTEMPLATE_NAME)[0]?.CCODE
        const params = {
          Parameter: {
            "id":this.rowobj.CID,
          },
          TemplateNo:CCODE
        }
        // {"Parameter":"TemplateNo":"AMB"}
        if(this.radioType=='Excel'){

          
          ExportExcel(params).then(res => {
            let result = res;
            console.log(res);
            let blob = new Blob([result], { type: "application/vnd.ms-excel" });
            let url = window.URL.createObjectURL(blob);
            let link = document.createElement('a');
            link.download = this.rowobj.CTEMPLATE_NAME ? this.rowobj.CTEMPLATE_NAME : '物理实验室报告' + ".xls";
            link.href = url;
            link.click();
            this.$message.success('成功')
            this.showEdit2 = false
        
        }).catch(error => {
          this.$message.error(error)
        })
      }else{
        ExportPdf(params).then(res => {
          var blob = new Blob([res], { type: "application/vnd.ms-excel" });
          var url = URL.createObjectURL(blob);
          
          // 创建一个临时的<a>标签用于下载
          const downloadLink = document.createElement('a');
          downloadLink.href = url;
          downloadLink.download = 'downloaded-pdf.pdf'; // 指定下载文件的名称
          
          // 添加链接到文档并模拟点击
          document.body.appendChild(downloadLink);
          downloadLink.click();
          
          // 清理并移除元素
          document.body.removeChild(downloadLink);
          URL.revokeObjectURL(url);
          this.$message.success('成功')
          this.showEdit2 = false 
      }).catch(error => {
        this.$message.error(error)
      })
      }
    },


    quxiao() {
        this.showEdit2 = false
        this.filterData = []
    },

    // 预览
    yulan(row) {
        let CCODE = this.allTempalte.filter(item => item.CNAME === row.CTEMPLATE_NAME)[0]?.CCODE;
        const params = {
            Parameter: {
                "id": row.CID,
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


          // 文件预览
        viewFileBtn(row){
          this.showViewFile = true
          this.rowFile = row.CIMAGE_PATH
        },


        isExcelFile(row) {
          const fileName = row.CIMAGE_NAME || '';
          return fileName.endsWith('.xlsx') || fileName.endsWith('.docx') || fileName.endsWith('.xls');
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





      // 获取图片
      GetStandardImg(row){
        GetStandardImg({Id:row.CID}).then(res=>{
          if(res.code == 200 && res.data.Success){
              this.imgData = res.data.Datas
          }
        })
      },
      //  查看图片
      viewImage(row){
        this.showImgeModal = true
        GetImages({logItemId:row.CID}).then(res=>{
            if(res.code == 200 && res.data.Success){
              this.imageValue = res.data.Datas.map(item => ({...item, isBase64:true}))             
            }
        })
      },

        prodCode: debounce(function(val) {
          GetProcessList({
                condition:val,
              }).then((res) => {
                if (res.code == 200 && res.data.Success) {
                  this.procedure = res.data.Datas;
                } else {
                  this.$message.error(res.message.msg);
                }
            });
          }, 300),

          
          // 删除
          delBtn(row){
              if(row.CSTATUS == '0' || row.CSTATUS == '1'){
                    this.$confirm('是否删除该数据?', '提示', {
                      confirmButtonText: '确定',
                      cancelButtonText: '取消',
                      type: 'warning'
                    }).then(() => {
                      DeleteData({CID:row.CID}).then(res=>{
                          if(res.code == 200 && res.data.Success){
                            this.$message.success(res.data.Content || res.message.msg)
                            this.GetInspectionRecord()
                          }else {
                            this.$message.success(res.data.Content || res.message.msg)
                          }
                      })
                  }).catch(() => {
                      this.$message({
                          type: 'info',
                          message: '已取消删除'
                      });          
                  });
              }else {
                this.$message.error('已检验的数据不能删除')
                return
              }
          },
       
          // 点击一整行显示弹窗
          handleTableRow({row}){
             this.detailBtn(row)
          },

          // 详情
          detailBtn(row){
              this.showEdit = true
              GetInspectItem({inspectId:row.CID}).then(res=>{
                  if(res.code == 200 && res.data.Success){

                      this.tableData1 = res.data.Datas
                  } else {
                      this.$message.error(res.data.Content)
                  }
              })
          },

          // 关闭弹窗
          close(){
              this.showEdit = false
          },

          sumNum (list, field) {
              let count = 0
              list.forEach(item => {
                count += Number(item[field])
              })
              return count
          },

          // 表尾求和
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

            // 导出
            exportAllDataEvent(){
                this.loading = true       
                let params = {
                    orderCode:this.orderValue,
                    testItem:this.testC,
                    templateName:this.templateName,
                    cresult:this.result,
                    cmoLot:this.listP,
                    customerCode:this.customerCode,
                    cstatus:this.status,
                    cshift:this.classes == '全部' ? '' : this.classes,
                    itemNo:this.typeValue, 
                    processId:this.processes,
                    startDt:this.dataValue[0],
                    endDt:this.dataValue[1],
                    pageIndex: 1,
                    pageSize: this.pageParams.totalResult,
                  };
              GetInspectionRecord(params).then(res=>{
                  if(res.code == 200 && res.data.Success){
                        res.data.Datas.forEach(item =>
                        {   
                          if( item.CSUBMIT_TIME ==null){
                            item.CSUBMIT_TIME = ''
                          }else {
                            item.CSUBMIT_TIME = this.getTime(item.CSUBMIT_TIME)
                          }                                                 
                        }
                        )                   
                    this.$refs.xTable1.exportData({
                        filename: '送检记录',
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


          // 时间格式化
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


          // 默认时间显示
          setTimeValue() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            M = M < 10 ? "0" + M : M;
            D = D < 10 ? "0" + D : D;
            if (this.timeDate === "08:00:00") {
              this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
              this.dataValue[1] = `${Y}-${M}-${D} ${
                this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
              }`;
            } else {
              this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
              this.dataValue[1] =  moment(`${Y}-${M}-${D}`).add(+1,'day').format(`YYYY-MM-DD ${this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"}`)
            }
          },


          // 获取送检记录数据 
          GetInspectionRecord() {
              let params = {
                  orderCode:this.orderValue,
                  testItem:this.testC,
                   templateName:this.templateName,
                  cmoLot:this.listP,
                  cresult:this.result,
                  cstatus:this.status,
                  customerCode:this.customerCode,
                  cshift:this.classes == '全部' ? '' : this.classes,
                  itemNo:this.typeValue, 
                  processId:this.processes,
                  startDt:this.dataValue[0],
                  endDt:this.dataValue[1],
                  pageIndex: this.pageParams.currentPage,
                  pageSize: this.pageParams.pageSize,
              };
              GetInspectionRecord(params)
                .then((res) => {
                  console.log(res);
                  if (res.code === 200 && res.data.Success) {
                    this.tableData = res.data.Datas;
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                  } else {
                    this.$message(res.message.msg);
                  }
                  this.loading = false
                }).catch((err) => {
                  console.log(err);
                });
           },


          //获取流程卡号
          getWorkCmo(val){
            workCmo({
              condition: val,
              number: 20,
            }).then((res) => {
              if (res.code == 200 && res.data.Success) {
                this.workCmo = res.data.Datas;
              } else {
                this.$message.error(res.message.msg);
              }
            })
          },


          // 重置
          reset(){
            this.orderValue = '' // 工单编号
            this.listP = '' //流程卡号
            this.result = '-1'
            this.templateName = ''
            this.classes = '' //班次
            this.testC ='' //测试项目
            this.typeValue = '' //型号
            this.setTimeValue()
            this.$set(this.dataValue)
            this.GetInspectionRecord()
          },
    

          // 筛选
          screenBtn() {
            this.loading = true
            this.GetInspectionRecord()
          },

          //分页
          pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage;
            this.pageParams.pageSize = val.pageSize;
            this.GetInspectionRecord()
          },
    },
  };
  </script>
  <style lang="scss">
    .InspectionRecord { 
        padding: 5px 10px 0px 10px;
        background: #fff;
        height: calc(100vh - 115px);
        .vxe-table--body-wrapper {
        height: calc(100vh - 359px);
      }
      .vxe-table--render-default .vxe-body--column > .vxe-cell {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          line-height: 3;
        }
    }

    .InspectionRecord1{
      height: calc(100vh - 29px);
          //用表格高度去撑起
     .vxe-table--body-wrapper {
      height: calc(100vh - 245px);
    }
   }
  </style>
  