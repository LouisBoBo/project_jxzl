<template>
  <div  class="graphics">
    <vxe-toolbar>
      <template #buttons>
        <el-button
          icon="el-icon-download"
          type="primary"
          size="small"
          @click="addProject"
        >
          上传文件
        </el-button>
      </template>
      <template #tools>

        <span style="color: #333; font-size: 12px">关键词：</span>
        <el-input
          class="searchInput"
          size="mini"
          style="width: 180px; "
          v-model="formData.condition"
          @keyup.enter.native="onSubmit"
          placeholder="请输入关键词"
        ></el-input>
        <span >日期时间 ：</span>
        <el-date-picker style="width:350px;margin-right: 10px;" size="small" v-model="dataValue" value-format="yyyy-MM-dd HH:mm:ss"
          type="datetimerange" start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false" align="right"
          >
        </el-date-picker>
        <el-button
        type="primary"
          title="查询"
          size="mini"
          icon="el-icon-search"
          @click="onSubmit"
          >查询</el-button>
        <el-button
        type="primary"
          title="重置"
          size="mini"
          icon="el-icon-refresh-right"
          @click="reset"
        >重置</el-button>
        <el-button     
            size="mini"
            icon="el-icon-upload"
            @click="exportAllDataEvent"
        >导出</el-button>
      </template>
    </vxe-toolbar>

    <vxe-table
      ref="xTable"
      border
      align="center"
      show-overflow
      keep-source
      :loading="loading"
      :column-config="{ resizable: true }"
      :row-config="{ isHover: true }"
      :data="tableData"
    >
      <vxe-column type="seq" width="55" title="序号"></vxe-column>
      <vxe-column
        field="CFILE_NAME"
        min-width="180"
        sortable
        title="文件名称"
      ></vxe-column>
      <vxe-column
        field="CCUSTOMER_NO"
        min-width="150"
        sortable
        title="客户编码"
      ></vxe-column>
      <vxe-column
        field="CITEM_NO"
        min-width="120"
        sortable
        title="生产编号"
      ></vxe-column>
      <vxe-column
        field="CCOPPER_HOLE"
        min-width="80"
        sortable
        title="铜孔"
      ></vxe-column>
      <vxe-column
        field="CRESULT_MIN"
        min-width="80"
        sortable
        title="最小值"
      ></vxe-column>
      <vxe-column
        field="CRESULT"
        min-width="80"
        sortable
        title="结果"
      ></vxe-column>
      <vxe-column
        field="CPROCESS_NAME"
        min-width="80"
        sortable
        title="工序"
      ></vxe-column>
      <vxe-column
        field="CREMARK"
        min-width="80"
        sortable
        title="备注"
      ></vxe-column>
      
      <vxe-column title="操作" width="150" fixed="right">
        <template #default="{row}">
            <el-button type="text" @click="details(row)">查看详情</el-button>
        </template>
      </vxe-column>
    </vxe-table>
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
    <vxe-modal v-model="showEdit" width="600" height="400" @close="close('form')" showFooter>
      <template #title>
        <span>{{ title }}</span>
      </template>
      <template #default>
        <el-form
          size="small"
          class="el_form"
          :rules="rules"
          ref="form"
          :model="form"
          label-width="120px"
        >
          <el-form-item label="选择文件" prop="CFILE_BASE64">
            <el-upload
              class="upload-demo"
              ref="upload"
              action=""
              :file-list="fileList"
              accept=".xlsx"
              :on-change="onChange"
              :on-remove="onRemove"
              :auto-upload="false">
              <el-button slot="trigger" size="mini" type="primary">选取文件</el-button>
            </el-upload>
          </el-form-item>
          <el-form-item label="日期" prop="CDAY">
            <el-date-picker
              v-model="form.CDAY"
              type="date"
              placeholder="选择日期">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="班次" prop="CSHIFFT">
            <el-select v-model="form.CSHIFFT" placeholder="请选择班次">
              <el-option
                label="白班"
                value="白班">
              </el-option>
              <el-option
                label="晚班"
                value="晚班">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="工序" prop="CPROCESS">
            <el-select v-model="form.CPROCESS" placeholder="请选择工序">
              <el-option
                v-for=" item in pros"
                :value="item.CID"
                :label="item.CPROCESS_NAME"
                >
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item style="text-align: right">
           
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <div style="text-align: right;">
          <el-button size="mini" @click="cancel('form')">取消</el-button>
          <el-button size="mini" type="primary" @click="submitForm('form')">确定</el-button>
        </div>
      </template>
    </vxe-modal>
      <!-- 新增或编辑弹窗关闭 -->
      <vxe-modal v-model="showModal1" width="1000"  height="600" class="overflow-hidden"  v-if="showModal1" @close="close1" show-zoom fullscreen>
              <template #title>
                <span>查看详情</span>
              </template>
              <template #default>
                <div style="width: 100%;height:100%;">
                            <vxe-table show-overflow ref="xTable1" height="90%"  :data="tableData1" align="center" border resizable
                                :row-config="{ isHover: true, isCurrent: true }">
                                <vxe-column  field="CFILE_NAME"  min-width="120" title="文件名称"></vxe-column>
                                <vxe-column  field="CCUSTOMER_NO"  min-width="120" title="客户编码"></vxe-column>
                                <vxe-column  field="CITEM_NO"  min-width="120" title="生产编号"></vxe-column>
                                <vxe-column  field="CCOPPER_HOLE"  min-width="120" title="铜孔"></vxe-column>
                                <vxe-column  field="CRESULT_MIN"  min-width="120" title="最小值"></vxe-column>
                                <vxe-column  field="CRESULT"  min-width="120" title="返回结果"></vxe-column>
                                <vxe-column  field="CRESULT_DATA_1" min-width="120"  title="参数1"></vxe-column>
                                <vxe-column  field="CRESULT_DATA_2" min-width="120"  title="参数2"></vxe-column>
                                <vxe-column  field="CRESULT_DATA_3" min-width="120"  title="参数3"></vxe-column>
                                <vxe-column  field="CRESULT_DATA_4" min-width="120"  title="参数4"></vxe-column>
                                <vxe-column  field="CRESULT_DATA_5" min-width="120"  title="参数5"></vxe-column>
                            </vxe-table>
                            <!-- 分页 -->
                          <vxe-pager
                              align="right"
                              size="small"
                              @page-change="pageChange1"
                              :current-page.sync="pageParams1.currentPage"
                              :page-size.sync="pageParams1.pageSize"
                              :total="pageParams1.totalResult"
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
                        </div>
              </template>
         </vxe-modal>
  </div>
</template>

<script>
import { GetPlatData,AnalysisPatternPlatFile,GetPlatItemData } from "./Api";
import { VXETable } from 'vxe-table'
import { getCookie } from '@/util/setStore'
export default {
  name: "graphics",

  data() {
    return {
      loading: true,
      tableData1:[],
      dataValue:[],
      form: {
        "CFILE_BASE64": "",
        "CFILE_NAME": "",
        "CDAY": "",
	      "CSHIFFT": "",
        "CPROCESS":""
      },
     
      formData: {
        condition: "",
        startTime: "",
        endTime: "",
      },
      rules: {
        CFILE_BASE64: [{ required: true, message: "请选择文件", trigger: "blur" }],
      },
      Objrow:{},
      title: "",
      showModal1: false,
      showEdit: false,
      tableData: [],
      fileList: [],
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
      },
      pageParams1: {
            currentPage: 1,
            pageSize: 10,
            totalResult: 10,
        },


      pros:[{
        CID:4707430190000099,
        CPROCESS_NAME:"图形电镀"
      },{
        CID:4707430190000065,
        CPROCESS_NAME:"板电"
      },{
        CID:4707430190000134,
        CPROCESS_NAME:"整板电镀"
      }]
    };
  },
  created() {
    this.$nextTick(() => {
      // 手动将表格和工具栏进行关联
      //   this.$refs.xTable.connect(this.$refs.xToolbar1);
    });
  },
  methods: {
   
    getTime(date) {
      if (date == null) {
        return;
      }
      var dateString = new Date(date); // 注意js里面的getMonth是从0开始的
      let FormattedDateTime =
        dateString.getFullYear() +
        "-" +
        (dateString.getMonth() + 1) +
        "-" +
        dateString.getDate() 
      return FormattedDateTime;
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage=val.currentPage
      this.pageParams.pageSize=val.pageSize
      this.GetPlatData();
    },
    pageChange1(val) {
      this.pageParams1.currentPage = val.currentPage;
      this.pageParams1.pageSize = val.pageSize; 
      this.GetPlatItemData()    
    },
    //请求app权限
    GetPlatData() {
      GetPlatData({
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        condition: this.formData.condition,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      })
        .then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.tableData = res.data.Datas;
            this.pageParams.totalResult = res.data.TotalRows;
          } else {
            this.$message({
              message: res.message.msg || res.data.Content,
              type: "error",
            });
          }
          this.loading = false;
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    exportAllDataEvent(){
      if(this.pageParams.totalResult == 0){
        this.$message.error('没有数据导出')
        this.loading = false
        return
      }
      this.loading = true       
      let params = {
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        condition: this.formData.condition,
        pageIndex: 1,
        pageSize: this.pageParams.totalResult,
      }
      GetPlatData(params).then(res=>{
            if(res.code == 200 && res.data.Success){
              
              this.$refs.xTable.exportData({
                  filename: '图电报表',
                  type: 'xlsx',
                  isHeader: true,
                  isFooter: true,
                  data: res.data.Datas,
                  columnFilterMethod: (row,) => {
                    if (row.$columnIndex == 0||row.$columnIndex == 8) {
                      return false
                    }
                    return true
                  }})
                this.loading = false
            } else {
              this.$message.error(res.data.Content)
            }
        })            
        this.loading = false
    },
    //请求app权限
    GetPlatItemData() {
      GetPlatItemData({
        platId: this.Objrow.CID,
        pageIndex: this.pageParams1.currentPage,
        pageSize: this.pageParams1.pageSize,
      })
        .then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.tableData1 = res.data.Datas;
            this.pageParams1.totalResult = res.data.TotalRows;
          } else {
            this.$message({
              message: res.message.msg || res.data.Content,
              type: "error",
            });
          }

        })
        .catch((err) => {

        });
    },
  
    // 查看详情
    details(row) {
      this.Objrow = row;
      this.GetPlatItemData()
      this.showModal1 = true;
    },
    close1(formName) {
     this.$refs[formName].resetFields();
      this.showModal1 = false;
    },

    onSubmit() {
      this.loading = true;
      this.GetPlatData();
    },
    onRemove(){
      this.form.CFILE_NAME=''
      this.form.CFILE_BASE64=''
    },
    onChange(file) {
      console.log(file);
      // this.$refs.upload.clearFiles()\
      this.form.CFILE_NAME=file.name
      this.fileList=[file]
      this.readFileAndConvertToBase64(file.raw)
      .then(base64String => {
        this.form.CFILE_BASE64=base64String
      })
      .catch(error => {
        this.$message({
          message: '上传文件失败，请重新选择文件',
          type: "error",
        });
      });
    },
    async  readFileAndConvertToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
          // e.target.result 将包含文件的Base64编码
          const base64Data = e.target.result;
          resolve(base64Data);
        };
        
        reader.onerror = function(error) {
          reject(error);
        };
        
        // 读取文件为DataURL，也就是Base64编码
        reader.readAsDataURL(file);
      });
    },
    //重置
    reset() {
      this.formData.condition = "";
      this.pageParams.currentPage = 1,
      this.dataValue=[this.getTime(new Date())+' 08:00:00',this.getTime(new Date())+' 20:00:00']
      this.GetPlatData();
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.showEdit = false;
    },
    close(formName) {
     this.$refs[formName].resetFields();
      this.showEdit = false;
    },
     // 新建项目
     addProject() {
        this.form= {
          "CFILE_BASE64": "",
          "CFILE_NAME": "",
          "CDAY": this.getTime(new Date()),
          "CSHIFFT": "白班"
        },
      this.fileList=[]
      this.title = "上传图电文件";
      this.showEdit = true;
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.form.CDAY=this.getTime(this.form.CDAY)
          AnalysisPatternPlatFile(this.form).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              this.pageParams.currentPage = 1,
              this.GetPlatData();
              
            } else {
              this.$message({
                message: res.message.msg||res.data.Content,
                type: "error",
              });
            }
          });
        } else {
          return false;
        }
      });
    },
 
  },
  mounted() {
    this.dataValue=[this.getTime(new Date())+' 08:00:00',this.getTime(new Date())+' 20:00:00']
    this.GetPlatData();
  },
};
</script>
<style lang="scss">
.graphics {
    .el-form-item__error{
        line-height: 5px;
    }
  padding: 5px 10px 0px 10px;
  background: #fff;
  .vxe-table--body-wrapper {
    height: calc(100vh - 268px);
  }
  .vxe-table--render-default .vxe-body--column > .vxe-cell {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 3;
  }
  .dialogContent {
    display: flex;
    height: 28px;
    justify-content: flex-start;
    align-items: center;
  }
}
.graphics1{
  .vxe-table--body-wrapper {
    height: calc(100vh - 165px);
  }
}
</style>
