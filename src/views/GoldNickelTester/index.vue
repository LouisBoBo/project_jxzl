<template>
  <div class="GoldNickelTester">

<el-tabs v-model="activeName" @tab-click="handleClick">
    <el-tab-pane label="沉金测试数据" name="first">
      
      <vxe-toolbar>
      <template #buttons>

        <el-button icon="el-icon-upload" type="primary" size="small" @click="addProject">
          上传文件
        </el-button>
      </template>

      <template #tools>
        <el-form :inline="true" :model="formData" class="demo-form-inline">
          <el-form-item label="关键字">
            <el-input size="mini" v-model="formData.condition" @keyup.enter.native="onSubmit"
              placeholder="请输入关键字"></el-input>
          </el-form-item>
          <el-form-item label="日期时间">
            <vxe-input v-model="startTime" placeholder="日期和时间选择" type="datetime" size="mini" transfer></vxe-input>
            &nbsp;-&nbsp;
            <vxe-input v-model="endTime" placeholder="日期和时间选择" type="datetime" size="mini" transfer></vxe-input>
            &nbsp;&nbsp;
          </el-form-item>
          <el-form-item>
            <el-button type="primary" title="查询" size="mini" icon="el-icon-search" @click="onSubmit">查询</el-button>
            <el-button type="primary" title="重置" size="mini" icon="el-icon-refresh-right" @click="reset">重置</el-button>
            <el-button size="mini" icon="el-icon-upload" @click="exportAllDataEvent">导出</el-button>
          </el-form-item>
        </el-form>
      </template>
    </vxe-toolbar>

    <vxe-table ref="xTable" border align="center" show-overflow keep-source :loading="loading"
      :column-config="{ resizable: true }" :row-config="{ isHover: true }" :data="tableData">
      <vxe-column type="seq" width="55" title="序号" fixed="left"></vxe-column>
      <vxe-column field="CFILE_NAME" width="240" title="文件名称" fixed="left"></vxe-column>
      <vxe-column field="CITEM" width="90" title="项目"></vxe-column>

      <vxe-column field="CMACHINE_TIME" width="160" sortable title="测试时间">
        <template #default="{ row }">{{ row.CMACHINE_TIME }}</template>
      </vxe-column>
      <vxe-column field="CSAMPLE_NAME" width="120" title="样本名称"></vxe-column>
      <vxe-column field="CSAMPLE_NO" width="140" title="样本编号"></vxe-column>

      <vxe-column field="CPROGRAM_NAME" width="120" title="程序名称"></vxe-column>
      <vxe-column field="CPROCESS_NAME" width="100" title="工序名称"></vxe-column>


      <vxe-column field="CAU_AVG" width="120" sortable title="平均值(金)"></vxe-column>
      <vxe-column field="CAU_DEVIATION" width="120" sortable title="标准偏差(金)"></vxe-column>
      <vxe-column field="CAU_CV" width="100" sortable title="CV%(金)"></vxe-column>
      <vxe-column field="CAU_MIN_VALUE" width="120" sortable title="最小值(金)"></vxe-column>
      <vxe-column field="CAU_MAX_VALUE" width="120" sortable title="最大值(金)"></vxe-column>

      <vxe-column field="CNI_AVG" width="120" sortable title="平均值(镍)"></vxe-column>
      <vxe-column field="CNI_DEVIATION" width="120" sortable title="标准偏差(镍)"></vxe-column>
      <vxe-column field="CNI_CV" width="100" sortable title="CV%(镍)"></vxe-column>
      <vxe-column field="CNI_MIN_VALUE" width="120" sortable title="最小值(镍)"></vxe-column>
      <vxe-column field="CNI_MAX_VALUE" width="120" sortable title="最大值(镍)"></vxe-column>


      <vxe-column title="操作" width="120" fixed="right">
        <template #default="{ row }">
          <el-button type="text" @click="details(row)">查看详情</el-button>
        </template>
      </vxe-column>
    </vxe-table>
    <vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
      :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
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
    <el-tab-pane label="沉锡测试数据" name="second">
      
      <vxe-toolbar>
      <template #buttons>

        <el-button icon="el-icon-upload" type="primary" size="small" @click="addProject">
          上传文件
        </el-button>
      </template>

      <template #tools>
        <el-form :inline="true" :model="formData" class="demo-form-inline">
          <el-form-item label="关键字">
            <el-input size="mini" v-model="formData.condition" @keyup.enter.native="onSubmit"
              placeholder="请输入关键字"></el-input>
          </el-form-item>
          <el-form-item label="日期时间">
            <vxe-input v-model="startTime" placeholder="日期和时间选择" type="datetime" size="mini" transfer></vxe-input>
            &nbsp;-&nbsp;
            <vxe-input v-model="endTime" placeholder="日期和时间选择" type="datetime" size="mini" transfer></vxe-input>
            &nbsp;&nbsp;
          </el-form-item>
          <el-form-item>
            <el-button type="primary" title="查询" size="mini" icon="el-icon-search" @click="onSubmit">查询</el-button>
            <el-button type="primary" title="重置" size="mini" icon="el-icon-refresh-right" @click="reset">重置</el-button>
            <el-button size="mini" icon="el-icon-upload" @click="exportAllDataEvent">导出</el-button>
          </el-form-item>
        </el-form>
      </template>
    </vxe-toolbar>

    <vxe-table ref="xTableSn" border align="center" show-overflow keep-source :loading="loading"
      :column-config="{ resizable: true }" :row-config="{ isHover: true }" :data="tableData1">
      <vxe-column type="seq" width="55" title="序号" fixed="left"></vxe-column>
      <vxe-column field="CFILE_NAME" width="240" title="文件名称" fixed="left"></vxe-column>
      <vxe-column field="CITEM" width="90" title="项目"></vxe-column>

      <vxe-column field="CMACHINE_TIME" width="160" sortable title="测试时间">
        <template #default="{ row }">{{ row.CMACHINE_TIME }}</template>
      </vxe-column>
      <vxe-column field="CSAMPLE_NAME" width="120" title="样本名称"></vxe-column>
      <vxe-column field="CSAMPLE_NO" width="140" title="样本编号"></vxe-column>

      <vxe-column field="CPROGRAM_NAME" width="120" title="程序名称"></vxe-column>
      <vxe-column field="CPROCESS_NAME" width="100" title="工序名称"></vxe-column>


      <vxe-column field="CSN_AVG" width="120" sortable title="平均值(锡)"></vxe-column>
      <vxe-column field="CSN_DEVIATION" width="120" sortable title="标准偏差(锡)"></vxe-column>
      <vxe-column field="CSN_CV" width="100" sortable title="CV%(锡)"></vxe-column>
      <vxe-column field="CSN_MIN_VALUE" width="120" sortable title="最小值(锡)"></vxe-column>
      <vxe-column field="CSN_MAX_VALUE" width="120" sortable title="最大值(锡)"></vxe-column>


      <vxe-column title="操作" width="120" fixed="right">
        <template #default="{ row }">
          <el-button type="text" @click="detailsSN(row)">查看详情</el-button>
        </template>
      </vxe-column>
    </vxe-table>
    <vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
      :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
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


    



    <vxe-modal v-model="showEdit" width="400" height="260" @close="close('form')" showFooter>
      <template #title>
        <span>{{ title }}</span>
      </template>
      <template #default>
        <el-form size="small" class="el_form" :rules="rules" ref="form" :model="form" label-width="120px">
          <el-form-item label="选择文件" prop="CFILE_BASE64" style="margin-bottom: 15px;">
            <el-upload class="upload-demo" ref="upload" action="" :file-list="fileList" accept=".xlsx, .xls"
              :on-change="onChange" :on-remove="onRemove" :auto-upload="false">
              <el-button slot="trigger" size="mini" type="primary">选取文件</el-button>
            </el-upload>
          </el-form-item>

          <el-form-item label="文件类型" prop="sampleName" style="margin-bottom: 15px;">
            <el-select v-model="form.sampleName" placeholder="请选择" clearble>
              <el-option v-for="item in sampleList" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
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
    <vxe-modal v-model="showModal1" width="500" height="600" class="overflow-hidden" v-if="showModal1" @close="close1"
      show-zoom>
      <template #title>
        <span>查看详情</span>
      </template>
      <template #default>
        <div style="width: 100%;height:100%;">
          <vxe-table show-overflow ref="xTable11" height="90%" :data="tableData2" align="center" border resizable
            :row-config="{ isHover: true, isCurrent: true }">

            <vxe-column field="CSEQ" min-width="120" title="序号"></vxe-column>
            <vxe-column field="CAU_VALUE" min-width="120" title="测试值(金)"></vxe-column>
            <vxe-column field="CNI_VALUE" min-width="120" title="测试值(镍)"></vxe-column>
          </vxe-table>
          <!-- 分页 -->
          <vxe-pager align="right" size="small" @page-change="pageChange1" :current-page.sync="pageParams1.currentPage"
            :page-size.sync="pageParams1.pageSize" :total="pageParams1.totalResult" :layouts="[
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
        </div>
      </template>
    </vxe-modal>

    <vxe-modal v-model="showModal11" width="500" height="600" class="overflow-hidden" v-if="showModal11" @close="close1"
      show-zoom>
      <template #title>
        <span>查看详情</span>
      </template>
      <template #default>
        <div style="width: 100%;height:100%;">
          <vxe-table show-overflow ref="xTable13" height="90%" :data="tableData3" align="center" border resizable
            :row-config="{ isHover: true, isCurrent: true }">

            <vxe-column field="CSEQ" min-width="120" title="序号"></vxe-column>
            <vxe-column field="CSN_VALUE" min-width="120" title="测试值(锡)"></vxe-column>
          </vxe-table>
          <!-- 分页 -->
          <vxe-pager align="right" size="small" @page-change="pageChange1" :current-page.sync="pageParams1.currentPage"
            :page-size.sync="pageParams1.pageSize" :total="pageParams1.totalResult" :layouts="[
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
        </div>
      </template>
    </vxe-modal>

  </div>
</template>

<script>
import dayjs from "dayjs";
import { GetThreeDData, SaveGoldNickelTesterData, 
  SaveGoldNickelTesterSNData,
  GetAuNicktelTesterFileSN,
  GetAuNicktelTesterFileDetailSN,
  GetAuNicktelTesterFileDetail } from "./Api";
import { VXETable } from 'vxe-table'
import { getCookie } from '@/util/setStore'
export default {
  name: "GoldNickelTester",

  data() {
    return {

      startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

      showEdit: false,
      loading: true,
      fileList: [],
      tableData2: [],
      tableData3: [],
      dataValue: [],
      formData: {
        condition: "",
        startTime: "",
        endTime: "",
      },
      form: {
        "CFILE_BASE64": "",
        "CFILE_NAME": "",
        "CDAY": "",
        "CSHIFFT": "白班",
        "CPROCESS_ID": "",
        "sampleName":"",
      },
      rules: {
        CFILE_BASE64: [{ required: true, message: "请选择文件", trigger: "blur" }],
        sampleName: [{ required: true, message: "请选择类型", trigger: "blur" }],
      },

      title: "",
      showEdit: false,
      showModal1: false,
      showModal11: false,
      tableData: [],
      tableData1: [],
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
      Objrow: {},


      sampleName: "沉金",
      sampleList: ["沉金", "沉锡"],

      activeName:"first"

    };
  },
  created() {
    this.$nextTick(() => {
      // 手动将表格和工具栏进行关联
      //   this.$refs.xTable.connect(this.$refs.xToolbar1);
    });
  },
  methods: {
    pageChange1(val) {
      this.pageParams1.currentPage = val.currentPage;
      this.pageParams1.pageSize = val.pageSize;
      this.GetAuNicktelTesterFileDetail()
    },
    GetAuNicktelTesterFileDetail() {
      GetAuNicktelTesterFileDetail({
        id: this.Objrow.CID,
        pageIndex: this.pageParams1.currentPage,
        pageSize: this.pageParams1.pageSize,
      }).then(res => {
        if (res.code == 200 && res.success) {
          this.tableData2 = res.data.Datas
          this.pageParams1.totalResult = res.data.TotalRows
        } else {
          this.$message.error(res.data.msg)
        }
      })
    },

    GetAuNicktelTesterFileDetailSN() {
      GetAuNicktelTesterFileDetailSN({
        id: this.Objrow.CID,
        pageIndex: this.pageParams1.currentPage,
        pageSize: this.pageParams1.pageSize,
      }).then(res => {
        if (res.code == 200 && res.success) {
          this.tableData3 = res.data.Datas
          this.pageParams1.totalResult = res.data.TotalRows
        } else {
          this.$message.error(res.data.msg)
        }
      })
    },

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
      this.pageParams.currentPage = val.currentPage
      this.pageParams.pageSize = val.pageSize
      if (this.activeName == "first"){
        this.getBusinessList();
      }else{
        this.getSnData()
      }
      
    },

    handleClick(){
      if (this.activeName == "first"){
        this.getBusinessList();
      }else{
        this.getSnData()
      }
    },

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
    // 查看详情
    details(row) {
      this.Objrow = row;
      this.GetAuNicktelTesterFileDetail()
      this.showModal1 = true;
    },

    detailsSN(row) {
      this.Objrow = row;
      this.GetAuNicktelTesterFileDetailSN()
      this.showModal11 = true;
    },

    close1(formName) {
      this.$refs[formName].resetFields();
      this.showModal1 = false;
    },

    getSnData() {
      GetAuNicktelTesterFileSN({
        condition: this.formData.condition,
        startTime: this.startTime,
        endTime: this.endTime,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      })
        .then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.tableData1 = res.data.Datas;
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

    //请求app权限
    getBusinessList() {
      GetThreeDData({
        condition: this.formData.condition,
        startTime: this.startTime,
        endTime: this.endTime,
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
    exportAllDataEvent() {
      if (this.pageParams.totalResult == 0) {
        this.$message.error('没有数据导出')
        this.loading = false
        return
      }
      this.loading = true
      let params = {
        startTime: this.startTime,
        endTime: this.endTime,
        condition: this.formData.condition,
        pageIndex: 1,
        pageSize: this.pageParams.totalResult,
      }

      if (this.activeName == "first"){
        GetThreeDData(params).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$refs.xTable.exportData({
            filename: '金镍测试仪-沉金记录',
            type: 'xlsx',
            isHeader: true,
            isFooter: true,
            data: res.data.Datas,
            columnFilterMethod: (row,) => {
              if (row.$columnIndex == 0 || row.$columnIndex == 6) {
                return false
              }
              return true
            }
          })
          this.loading = false
        } else {
          this.$message.error(res.data.Content)
        }
      })
      }else{
        GetAuNicktelTesterFileSN(params).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$refs.xTableSn.exportData({
            filename: '金镍测试仪-沉锡记录',
            type: 'xlsx',
            isHeader: true,
            isFooter: true,
            data: res.data.Datas,
            columnFilterMethod: (row,) => {
              if (row.$columnIndex == 0 || row.$columnIndex == 6) {
                return false
              }
              return true
            }
          })
          this.loading = false
        } else {
          this.$message.error(res.data.Content)
        }
      })
      }

      
      this.loading = false
    },

    // 新建项目
    addProject() {
      this.form = {
        "CFILE_BASE64": "",
        "CFILE_NAME": "",
        "sampleName":"",
      },
        this.fileList = []
      this.title = "上传并解析金镍测试仪文件";
      this.showEdit = true;
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.showEdit = false;
    },
    close(formName) {
      this.$refs[formName].resetFields();
      this.showEdit = false;
    },

    onSubmit() {
      this.loading = true;
      if (this.activeName == "first"){
        this.getBusinessList();
      }else{
        this.getSnData()
      }
    },
    onRemove() {
      this.form.CFILE_NAME = ''
      this.form.CFILE_BASE64 = ''
    },
    onChange(file) {
      console.log(file);
      // this.$refs.upload.clearFiles()
      this.fileList = [file]
      this.form.CFILE_NAME = file.name
      this.readFileAndConvertToBase64(file.raw)
        .then(base64String => {
          this.form.CFILE_BASE64 = base64String
        })
        .catch(error => {
          this.fileList = []
          this.$message({
            message: '上传文件失败，请重新选择文件',
            type: "error",
          });
        });
    },
    async readFileAndConvertToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function (e) {
          // e.target.result 将包含文件的Base64编码
          const base64Data = e.target.result;
          resolve(base64Data);
        };

        reader.onerror = function (error) {
          reject(error);
        };

        // 读取文件为DataURL，也就是Base64编码
        reader.readAsDataURL(file);
      });
    },
    //重置
    reset() {
      this.formData.name = "";
      this.pageParams.currentPage = 1,
        this.dataValue = [this.getTime(new Date()) + ' 08:00:00', this.getTime(new Date()) + ' 20:00:00']
      // this.dataValue=[this.getTime(new Date()),this.getTime(new Date())]
      if (this.activeName == "first"){
        this.getBusinessList();
      }else{
        this.getSnData()
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {

          if (this.form.sampleName == "沉金"){

            if (!this.form.CFILE_NAME.includes("沉金")){
              this.$message.error("类型选择有误")
              return
            }

            SaveGoldNickelTesterData(this.form).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              this.pageParams.currentPage = 1,
                this.getBusinessList();
              this.showEdit = false;

            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
            }
          });
          }else if (this.form.sampleName == "沉锡"){

            if (!this.form.CFILE_NAME.includes("沉锡")){
              this.$message.error("类型选择有误")
              return
            }

            SaveGoldNickelTesterSNData(this.form).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              this.pageParams.currentPage = 1,
                this.getSnData();
              this.showEdit = false;

            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
            }
          });
          }

          
        } else {
          return false;
        }
      });
    },

  },
  mounted() {
    this.dataValue = [this.getTime(new Date()) + ' 08:00:00', this.getTime(new Date()) + ' 20:00:00']
    if (this.activeName == "first"){
        this.getBusinessList();
      }else{
        this.getSnData()
      }
  },
};
</script>
<style lang="scss">
.GoldNickelTester {
  .el-form-item__error {
    line-height: 5px;
  }

  .el-form-item {
    margin-bottom: 0px;
  }

  padding: 5px 10px 0px 10px;
  background: #fff;

  .vxe-table--body-wrapper {
    height: calc(100vh - 335px);
  }

  .vxe-table--render-default .vxe-body--column>.vxe-cell {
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

.GoldNickelTester1 {
  .vxe-table--body-wrapper {
    height: calc(100vh - 165px);
  }
}
</style>
