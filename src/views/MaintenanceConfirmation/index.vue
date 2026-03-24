<template>
  <div
    class="MaintenanceConfirmation"
  >
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
      <template #tools>
        <div style="display:flex;align-items:center">
          <span>日期范围：</span>
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            size="mini"
            style="width: 240px; margin-right: 10px"
            value-format="yyyy-MM-dd"
          ></el-date-picker>
          <span>状态：</span>
          <el-select v-model="status" placeholder="请选择状态" size="mini" style="width: 120px; margin-right: 10px">
            <el-option label="全部" :value="0"></el-option>
            <el-option label="待确认" :value="1"></el-option>
            <el-option label="已确认" :value="2"></el-option>
          </el-select>
          <span>关键字：</span>
          <el-input
            clearable
            style="width: 200px; margin: 0 5px"
            size="mini"
            v-model="keywords"
            placeholder="输入关键字查询"
            @keyup.enter.native="screenBtn"
          />
        </div>
        <div style="display: flex; align-items: center">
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
            status="success"
            content="确认"
            @click="handleConfirm"
          ></vxe-button>
        </div>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      ref="xTable1"
      :data="tableData"
      show-overflow
      resizable
      :row-config="{ isHover: true, isCurrent: true }"
      :export-config="{}"
      :loading="loading"
      @checkbox-change="handleCheckboxChange"
      @checkbox-all="handleCheckboxChangeAll"
    >
      <vxe-column type="checkbox" width="60" fixed="left"></vxe-column>
      <vxe-column field="CREASON" title="跟进原因" min-width="120" fixed="left">
      </vxe-column>
      <vxe-column field="CROWREMARK" title="确认结果" min-width="120" fixed="left">
      </vxe-column>
      <vxe-column field="CITEM_NO" title="料号" min-width="120"></vxe-column>
      <vxe-column field="CITEM_NAME" title="料号名称" min-width="120"></vxe-column>
      <vxe-column field="CPROCESS_FIRST_NAME" title="目前停留工序" min-width="120"></vxe-column>
      <vxe-column field="CPROCESS_NAME" title="工序" min-width="120"></vxe-column>
      <vxe-column field="CPROCESS_NO" title="工序编号" min-width="120"></vxe-column>
      <vxe-column field="CNOTES" title="资料难点和注意事项" min-width="200"></vxe-column>
      <vxe-column field="CGROUP_NAME" title="需确认组" min-width="120"></vxe-column>
      <vxe-column field="CGROUP_NO" title="确认组编号" min-width="120"></vxe-column>
      <vxe-column field="CDATETIME_CREATED" title="新建时间" min-width="160">
        <template #default="{ row }">
          {{ row.CDATETIME_CREATED ? moment(row.CDATETIME_CREATED).format('YYYY-MM-DD HH:mm:ss') : '' }}
        </template>
      </vxe-column>
      <vxe-column field="CUSER_CREATED" title="新建人" min-width="100"></vxe-column>
      <vxe-column field="CSTATUS" title="确认状态" min-width="100">
        <template #default="{ row }">
          <el-tag 
            :type="statusTypeMap[row.CSTATUS]"
            size="mini"
          >
            {{ statusTextMap[row.CSTATUS] || '未知状态' }}
          </el-tag>
        </template>
      </vxe-column>
      <vxe-column field="CCONFIRMED_USER" title="确认人" min-width="100"></vxe-column>
      <vxe-column field="CCONFIRMATION_TIME" title="确认时间" min-width="160">
        <template #default="{ row }">
          {{ row.CCONFIRMATION_TIME ? moment(row.CCONFIRMATION_TIME).format('YYYY-MM-DD HH:mm:ss') : '' }}
        </template>
      </vxe-column>
      <vxe-column field="CDATETIME_MODIFIED" title="修改时间" min-width="160">
        <template #default="{ row }">
          {{ row.CDATETIME_MODIFIED ? moment(row.CDATETIME_MODIFIED).format('YYYY-MM-DD HH:mm:ss') : '' }}
        </template>
      </vxe-column>
      <vxe-column field="CUSER_MODIFIED" title="修改人" min-width="100"></vxe-column>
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
   
    <!-- 新增/编辑弹窗 -->
  </div>
</template>
<script>
import {
  GetAll,
  GetTool,
  CheckMaterialParam
} from "./Api";
import moment from "moment";

export default {
  name: "MaintenanceConfirmation",
  components: {},
  data() {
    return {
      res:{
      ids:[],
      crowremark:""

      },
      moment,
      dataValue1: [],
      dataValue: [],
      tableData: [], //表单数据
      loading: false,
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 10,
      }, //分页
      keywords:'',
      dialogVisible: false,
      dialogTitle: '',
      formData: {
        followReason: '',
        productNo: '',
        processList: []
      },
      rules: {
        followReason: [{ required: true, message: '请选择跟进原因', trigger: 'change' }],
        productNo: [{ required: true, message: '请输入投产料号', trigger: 'blur' }]
      },
      isEdit: false,
      editId: null,
      // 下拉框数据
      processOptions: [], // 工序选项
      productOptions: [], // 料号选项
      groupOptions: [], // 确认组选项
      followReasonOptions: [], // 跟进原因选项
      dateRange: [moment().format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')], // 日期范围，默认今天
      status: 1, // 状态筛选，默认待确认
      selectedRows: [], // 新增：存储选中的行
      statusTypeMap: {
        '0': 'info',
        '1': 'warning',
        '2': 'success'
      },
      statusTextMap: {
        '0': '未处理',
        '1': '待确认',
        '2': '已确认'
      }
    };
  },
  computed: {
  
  
  },
  created() {
    this.GetAll();
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        // 弹窗打开时刷新下拉框数据
        this.getDropdownData();
      }
    }
  },
  mounted() {},
  methods: {
    // 获取下拉框数据
    async getDropdownData() {
      this.loading = true;
      try {
        const [processRes, productRes, groupRes, reasonRes] = await Promise.all([
          GetTool({ type: 1 }), // 工序数据
          GetTool({ type: 2 }), // 料号数据
          GetTool({ type: 3}), // 确认组数据
          GetTool({ type: 4 })  // 跟进原因数据
        ]);

        if (processRes.code === 200 && processRes.data.Datas) {
          this.processOptions = processRes.data.Datas.map(item => ({
            label: item.CPROCESS_NAME,
            value: item.CPROCESS_NO,
            id: item.CID
          }));
        }

        if (productRes.code === 200 && productRes.data.Datas) {
          this.productOptions = productRes.data.Datas.map(item => ({
            label: item.CITEM_NAME,
            value: item.CITEM_NO,
            id: item.CID
          }));
        }

        if (groupRes.code === 200 && groupRes.data.Datas) {
          this.groupOptions = groupRes.data.Datas.map(item => ({
            label: item.CGROUP_NO,
            value: item.CGROUP_NAME,
            id: item.CID
          }));
        }

        if (reasonRes.code === 200 && reasonRes.data.Datas) {
          this.followReasonOptions = reasonRes.data.Datas.map(item => ({
            label: item.CDIC_NAME,
            value: item.CDIC_NAME,
            id: item.CID
          }));
        }

        // 获取数据成功后再打开弹窗
        this.dialogVisible = true;
      } catch (error) {
        console.error('获取下拉框数据失败:', error);
        this.$message.error('获取下拉框数据失败');
      } finally {
        this.loading = false;
      }
    },
    // 新增
    async handleAdd() {
      this.dialogTitle = '新增';
      this.isEdit = false;
      this.formData = {
        followReason: '',
        productNo: '',
        processList: []
      };
      await this.getDropdownData();
    },
    // 编辑
    async handleEdit(row) {
      this.dialogTitle = '编辑';
      this.isEdit = true;
      this.editId = row.CID;
      this.formData = {
        followReason: row.CREASON,
        productNo: row.CITEM_NO,
        processList: [{
          wireProcess: row.CPROCESS_NO,
          preparationNotes: row.CNOTES,
          wireGroup: row.CGROUP_NO,
          CID: row.CID
        }]
      };
      this.getDropdownData();
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确认删除该记录吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true;
        DeleteMaterialParam(row.CID)
          .then(res => {
            if (res.code === 200 && res.data.Success) {
              this.$message.success('删除成功');
              this.GetAll(); // 刷新列表
            } else {
              this.$message.error(res.data.Content || '删除失败');
            }
          })
          .catch(() => {
            this.$message.error('删除失败');
          })
          .finally(() => {
            this.loading = false;
          });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
    },
    // 列表
    GetAll() {
      this.loading = true;
      let params = {
        condition: this.keywords,
        status: this.status,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
        start: this.dateRange[0],
        end: this.dateRange[1]
      };
      GetAll(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableData = res.data.Datas;
          this.pageParams.totalResult = res.data.TotalRows;
        } else {
          this.$message.error(res.data.Content);
        }
        this.loading = false;
      }).catch(() => {
        this.loading = false;
      });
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
 

    // 重置
    reset() {
      this.loading = true;
      this.keywords = "";
      this.status = 1;
      this.dateRange = [moment().format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')];
      this.GetAll();
    },
    // 筛选
    screenBtn() {
      this.pageParams.currentPage = 1;
      this.GetAll();
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage = val.currentPage;
      this.pageParams.pageSize = val.pageSize;
      this.GetAll();
    },
    // 关闭弹窗
    handleClose() {
      this.$refs.form.resetFields();
      this.dialogVisible = false;
    },
    // 新增工序
    handleAddProcess() {
      this.formData.processList.push({
        wireProcess: '',
        preparationNotes: '',
        wireGroup: ''
      });
    },
    // 删除工序
    handleRemoveProcess(row) {
      const index = this.formData.processList.indexOf(row);
      if (index > -1) {
        this.formData.processList.splice(index, 1);
      }
    },
    // 确认提交
    handleConfirm() {
      if (this.selectedRows.length === 0) {
        this.$message.warning('请选择需要确认的记录');
        return;
      }
      
      // 过滤出待确认的记录
      const pendingRows = this.selectedRows.filter(row => row.CSTATUS == 1);
      if (pendingRows.length === 0) {
        this.$message.warning('所选记录中没有待确认的记录');
        return;
      }
      this.$prompt('请输入确认结果', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /\S+/,
          inputErrorMessage: '不能为空'
        }).then(({ value }) => {
        this.loading = true;
        // 构造确认参数
        this.res.ids=pendingRows.map(row => row.CID);
        this.res.crowremark=value;
        CheckMaterialParam(this.res)
          .then(res => {
            if (res.code === 200 && res.data.Success) {
              this.$message.success('确认成功');
              this.GetAll(); // 刷新列表
            } else {
              this.$message.error(res.data.Content || '确认失败');
            }
          })
          .catch(() => {
            this.$message.error('确认失败');
          })
          .finally(() => {
            this.loading = false;
          });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消确认'
        });
      });
      
      }
    ,
    // 新增：处理复选框选择
    handleCheckboxChange({ records }) {
      this.selectedRows = records;
    },
    
    // 新增：处理全选/取消全选
    handleCheckboxChangeAll({ records }) {
      this.selectedRows = records;
    },
  },
};
</script>
<style lang="scss">
.MaintenanceConfirmation {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 275px);
  }
}

</style>
