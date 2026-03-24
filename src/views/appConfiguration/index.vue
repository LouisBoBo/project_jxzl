<template>
  <div  :class="isCilent?'appConfiguration appConfiguration1':'appConfiguration'">
    <vxe-toolbar>
      <template #buttons>
        <el-button
          icon="el-icon-plus"
          type="primary"
          size="mini"
          @click="addProject"
          >新增</el-button
        >
      </template>
      <template #tools>
        <span style="color: #333; font-size: 12px">关键词</span>
        <el-input
          class="searchInput"
          size="mini"
          style="width: 180px; margin-top: 4px"
          v-model="formData.name"
          @keyup.enter.native="onSubmit"
          placeholder="请输入简称或全称"
        ></el-input>
        <el-button
        type="primary"
          title="查询"
          size="mini"
          icon="el-icon-search"
          @click="onSubmit"
          >{{
        }}</el-button>
        <el-button
        type="primary"
          title="重置"
          size="mini"
          icon="el-icon-refresh-right"
          @click="reset"
        ></el-button>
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
        field="CSERVER_NAME"
        width="180"
        title="服务名称"
      ></vxe-column>
      <vxe-column
        field="CMIDDLEWARE"
        align="left"
        width="250"
        title="中间件地址"
      ></vxe-column>
      <vxe-column
        field="CWEB_URL"
        align="left"
        width="250"
        title="WEB地址"
      ></vxe-column>
      <vxe-column field="CDESC" align="left" title="描述"></vxe-column>
      <vxe-column
        field="CMSG_SEND_SERVER"
        align="left"
        width="250"
        title="消息发送服务器"
      ></vxe-column>
      <vxe-column
        field="CMSG_ACCEPT_SERVER"
        align="left"
        width="250"
        title="消息接受服务器"
      ></vxe-column>
      <vxe-column field="CSTATE" width="105" title="状态">
        <template #default="{ row }">
          <el-switch
            v-model="row.CSTATE"
            active-value="A"
            inactive-value="D"
            @change="switchChange(row)"
          />
        </template>
      </vxe-column>
      <vxe-column field="address" fixed="right" width="105" title="操作">
        <template #default="{ row }">
          <el-button type="text" @click="edit(row)"> 编辑 </el-button>
          <el-button style="color:#F56C6C" type="text" @click="deletes(row)">删除</el-button>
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

    <el-dialog
      class="dialogclass"
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
    >
      <span class="dialogContent">
        <i
          class="el-icon-error"
          style="color: #f56c6c; width: 28px; height: 28px; font-size: 28px"
        ></i
        >&nbsp;
        <span>你确定删除当前信息吗？</span>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="dialogVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="onok">确 定</el-button>
      </span>
    </el-dialog>
    <vxe-modal v-model="showEdit" width="600" @close="close('form')">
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
          <el-form-item label="服务名称" prop="CSERVER_NAME">
            <el-input
              v-model="form.CSERVER_NAME"
              placeholder="请输入服务名称"
            ></el-input>
          </el-form-item>
          <el-form-item label="中间件地址" prop="CMIDDLEWARE">
            <el-input
              v-model="form.CMIDDLEWARE"
              placeholder="请输入中间件地址"
            ></el-input>
          </el-form-item>
          <el-form-item label="WEB地址">
            <el-input
              v-model="form.CWEB_URL"
              placeholder="请输入WEB地址"
            ></el-input>
          </el-form-item>
          <el-form-item label="消息发送服务器">
            <el-input
              v-model="form.CMSG_SEND_SERVER"
              placeholder="请输入消息发送服务器"
            ></el-input>
          </el-form-item>
          <el-form-item label="消息接受服务器">
            <el-input
              v-model="form.CMSG_ACCEPT_SERVER"
              placeholder="请输入消息接受服务器"
            ></el-input>
          </el-form-item>
          <el-form-item label="描述">
         
            <el-input
            type="textarea"
            :rows="4"
            placeholder="请输入描述"
            v-model="form.CDESC" 
          />
          </el-form-item>
          <el-form-item label="状态">
            <el-switch
              v-model="form.CSTATE"
              active-value="A"
              inactive-value="D"
            />
          </el-form-item>

          <el-form-item style="text-align: right">
            <el-button @click="cancel('form')">取消</el-button>
            <el-button type="primary" @click="submitForm('form')"
              >确定</el-button
            >
          </el-form-item>
        </el-form>
      </template>
    </vxe-modal>
  </div>
</template>

<script>
import { AppGetAll,addApp,UpdateApp,DeleteApp } from "./Api";
import { getCookie } from '@/util/setStore'
export default {
  name: "appConfiguration",

  data() {
    return {
      showEdit: false,
      title: "",
      dialogVisible: false,
      loading: true,
      form: {
        CMIDDLEWARE: "",
        CSERVER_NAME: "",
        CDESC: "",
        CMSG_SEND_SERVER: "",
        CMSG_ACCEPT_SERVER: "",
        CSTATE: "A",
        CWEB_URL: "",
      },
      rules: {
        CSERVER_NAME: [{ required: true, message: "请输入", trigger: "blur" }],
        CMIDDLEWARE: [{ required: true, message: "请输入", trigger: "blur" }],
      },
      formData: {
        name: "",
      },
      title: "",
      showEdit: false,
      tableData: [],
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 10,
      },
      objRow: {},
      edits:false
    };
  },
  computed:{
     isCilent(){
      return getCookie('client')?true:false
     }
  },
  created() {
    this.$nextTick(() => {
      // 手动将表格和工具栏进行关联
      //   this.$refs.xTable.connect(this.$refs.xToolbar1);
    });
  },
  methods: {
    // 表格状态编辑
    switchChange(row) {
        UpdateApp(row).then((res) => {
        if (res.code == 200 && res.data.Success) {
            this.$message({
                  message: "保存成功",
                  type: "success",
                });
        } else {
          this.$message({
            message: res.data.Content,
            type: "error",
          });
        }
      });
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage=val.currentPage
      this.pageParams.pageSize=val.pageSize
      this.getBusinessList();
    },
    //请求app权限
    getBusinessList() {
      AppGetAll({
        condition: this.formData.name,
        start: this.pageParams.currentPage,
        length: this.pageParams.pageSize,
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
  
    // 新建项目
    addProject() {
        this.edits=false
        this.form= {
        CMIDDLEWARE: "",
        CSERVER_NAME: "",
        CDESC: "",
        CMSG_SEND_SERVER: "",
        CMSG_ACCEPT_SERVER: "",
        CSTATE: "A",
        CWEB_URL: "",
      },
      this.showEdit = true;
      this.title = "新增APP服务中间件配置";
    },
    //编辑项目
    edit(row) {
          
        this.edits=true
        this.title = "编辑APP服务中间件配置";
        this.showEdit = true;
        this.form=JSON.parse(JSON.stringify(row)) 
        
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.showEdit = false;
    },
    close(formName) {
     this.$refs[formName].resetFields();
      this.showEdit = false;
    },
    //删除

    deletes(row) {
      this.objRow = row;
      this.dialogVisible = true;
    },
    onok() {
        DeleteApp({CID:this.objRow.CID}).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.$message({
            message: "删除成功",
            type: "success",
          });
         
          this.getBusinessList();
          this.dialogVisible = false;
        } else {
          this.$message({
            message: res.message.msg,
            type: "error",
          });
          this.dialogVisible = false;
        }
      });
    },

    onSubmit() {
      this.loading = true;
      this.getBusinessList();
    },
    //重置
    reset() {
      this.formData.name = "";
      this.pageParams.currentPage = 1,
       
        this.getBusinessList();
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.edits) {
           
            UpdateApp(this.form).then((res) => {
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
                  message: res.message.msg,
                  type: "error",
                });
              }
            });
          } else {
           
          
            addApp(this.form).then((res) => {
             
              
              if (res.code == 200 && res.data.Success) {
                this.$message({
                  message: "保存成功",
                  type: "success",
                });
                this.showEdit = false;
                this.pageParams.currentPage = 1,
                this.getBusinessList();
              } else {
                this.$message({
                  message: res.message.msg,
                  type: "error",
                });
              }
            });
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
 
  },
  mounted() {
    this.getBusinessList();
  },
};
</script>
<style lang="scss">
.appConfiguration {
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
.appConfiguration1{
  .vxe-table--body-wrapper {
    height: calc(100vh - 165px);
  }
}
</style>
