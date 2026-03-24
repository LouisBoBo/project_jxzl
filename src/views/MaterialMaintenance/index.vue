<template>
  <div
    class="MaterialMaintenance"
  >
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
      <template #buttons>
        <vxe-button
          size="mini"
          status="primary"
          content="新增"
          icon="el-icon-plus"
          @click="handleAdd"
        ></vxe-button>
        <vxe-button
            size="mini"
            status="primary"
            content="导出"
            icon="el-icon-upload"
            @click="exportAllDataEvent"
          ></vxe-button>
      </template>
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
          <span>类型：</span>
          <el-select v-model="type" placeholder="请选择类型" size="mini" style="width: 120px; margin-right: 10px" filterable>
            <el-option label="全部" value=""></el-option>
            <el-option label="NPI" value="NPI"></el-option>
            <el-option label="其他" value="OTHER"></el-option>
          </el-select>
          <span>状态：</span>
          <el-select v-model="status" placeholder="请选择状态" size="mini" style="width: 120px; margin-right: 10px" filterable>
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
      :span-method="spanMethod" 
    >
      <vxe-column field="CREASON" title="跟进原因" min-width="120">
      </vxe-column> 
       <vxe-column field="CITEM_NO" title="料号" min-width="120"></vxe-column> 
      <vxe-column field="CITEM_NAME" title="料号名称" min-width="120"></vxe-column> 
      <vxe-column field="CPROCESS_NAME" title="工序" min-width="120"></vxe-column>
      <vxe-column field="CPROCESS_NO" title="工序编号" min-width="120"></vxe-column>
      <vxe-column field="CNOTES" title="资料难点和注意事项" min-width="200"></vxe-column>
      <vxe-column field="CCONTROL_PLANS" title="控制计划" min-width="200"></vxe-column>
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
            :type="row.CSTATUS === '1' ? 'warning' : row.CSTATUS === '2' ? 'success' : ''"
            size="mini"
          >
            {{ row.CSTATUS === '1' ? '待确认' : row.CSTATUS === '2' ? '已确认' : '' }}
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
      <vxe-column field="CROWREMARK" title="确认结果" min-width="100"></vxe-column>
      <vxe-column field="CUSER_MODIFIED" title="修改人" min-width="100"></vxe-column>
      <vxe-column title="操作" width="160" fixed="right">
        <template #default="{ row }">
          <vxe-button
            size="mini"
            status="primary"
            @click="handleEdit(row)"
          >编辑</vxe-button>
          <vxe-button
            size="mini"
            status="danger"
            @click="handleDelete(row)"
            v-if="row.CSTATUS != 2 && row.CTYPE != 'NPI'"
          >删除</vxe-button>
          <vxe-button
            size="mini"
            status="primary"
            @click="handleEditProcess(row)"
            v-if="row.CTYPE === 'NPI' && row.CNPI_STATUS === 'NPI_START'"
          >修改工序</vxe-button>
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
   
    <!-- 新增/编辑弹窗 -->
    <vxe-modal
      v-model="dialogVisible"
      :title="dialogTitle"
      width="1200"
      resize
      show-footer
      destroy-on-close
    >
      <el-form ref="form" :model="formData" :rules="rules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="跟进原因" prop="followReason">
              <el-select
                v-model="formData.followReason"
                placeholder="请选择跟进原因"
                style="width: 100%"
                filterable
                remote
                :remote-method="searchFollowReason"
                :loading="followReasonLoading"
                :disabled="npiType"
              >
                <el-option
                  v-for="item in followReasonOptions"
                  :key="item.id"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="投产料号" prop="productNo">
              <el-select
                v-model="formData.productNo"
                placeholder="请选择投产料号"
                style="width: 100%"
                filterable
                remote
                :remote-method="searchProduct"
                :loading="productLoading"
                :disabled="npiType"
              >
                <el-option
                  v-for="item in productOptions"
                  :key="item.id"
                  :label="item.label + ' | ' + item.value"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="需确认工序">
          <div class="table-operations">
            <vxe-button 
              type="text" 
              status="primary" 
              icon="el-icon-plus" 
              @click="handleAddProcess"
              :disabled="isEdit"
            >新增工序</vxe-button>
          </div>
          <vxe-table
            border
            ref="processTable"
            :data="formData.processList"
            height="300"
          >
            <vxe-column field="wireProcess" title="需确认工序" width="200">
              <template #default="{ row }">
                <el-select
                  v-model="row.wireProcess"
                  placeholder="请选择工序"
                  style="width: 100%"
                  filterable
                  remote
                  :loading="processLoading"
                >
                  <el-option
                    v-for="item in processOptions"
                    :key="item.id"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </template>
            </vxe-column>
            <vxe-column field="preparationNotes" title="资料难点和注意事项" min-width="300">
              <template #default="{ row }">
                <el-input type="textarea" v-model="row.preparationNotes" placeholder="请输入资料难点和注意事项"></el-input>
              </template>
            </vxe-column>
            <vxe-column field="controlPlans" title="控制计划" min-width="200">
              <template #default="{ row }">
                <el-input type="textarea" v-model="row.controlPlans" placeholder="请输入控制计划"></el-input>
              </template>
            </vxe-column>
            <vxe-column field="wireGroup" title="需确认组" width="200">
              <template #default="{ row }">
                <el-select
                  v-model="row.wireGroup"
                  placeholder="请选择确认组"
                  style="width: 100%"
                  filterable
                  remote
                
                  :loading="groupLoading"
                  multiple
                >
                  <el-option
                    v-for="item in groupOptions"
                    :key="item.id"
                    :label="item.label"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </template>
            </vxe-column>
            <vxe-column title="操作" width="100">
              <template #default="{ row }">
                <vxe-button 
                  type="text" 
                  status="danger" 
                  icon="el-icon-delete" 
                  @click="handleRemoveProcess(row)"
                  :disabled="isEdit"
                >删除</vxe-button>
              </template>
            </vxe-column>
          </vxe-table>
        </el-form-item>
      </el-form>
      <template #footer>
        <vxe-button status="primary" @click="handleConfirm">确认</vxe-button>
        <vxe-button @click="handleClose">取消</vxe-button>
      </template>
    </vxe-modal>
  </div>
</template>
<script>
import {
  GetAll,
  GetTool,
  AddMaterialParam,
  UpdateMaterialParam,
  DeleteMaterialParam,
  GetProcessItem
} from "./Api";
import moment from "moment";
import {  getLocalStorageStore } from '@/util/setStore'
export default {
  name: "MaterialMaintenance",
  components: {},
  data() {
    return {
      moment,
      dataValue1: [],
      dataValue: [],
      tableData: [], //表单数据
      loading: false,
      processNo:"",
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
      npiType: false,
      type: "",
      editId: null,
      // 下拉框数据
      processOptions: [], // 工序选项
      productOptions: [], // 料号选项
      groupOptions: [], // 确认组选项
      followReasonOptions: [], // 跟进原因选项
      // 下拉框加载状态
      processLoading: false,
      productLoading: false,
      groupLoading: false,
      followReasonLoading: false,
      dateRange: [moment().format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')], // 日期范围，默认今天
      status: 0, // 状态筛选，默认全部
      restaurants:[],
    };
  },
  computed: {
  
  
  },
  created() {
    this.GetAll();
    this.searchGroup()
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        // 弹窗打开时刷新下拉框数据
        this.getDropdownData();
      }
    },
    $route: {
      immediate: true,
      handler() {
        if (this.$route.path) {
          //需要监听的参数
          this.restaurants = getLocalStorageStore('restaurants')
        }
      },
      deep: true,
    },
    'formData.productNo'(newVal, oldVal) {
        this.processNo=this.formData.productNo
        this.searchProcess()
      
    },
  },
  mounted() {
    this.restaurants = getLocalStorageStore('restaurants')
  },
  methods: {

  //获得权限
  getButton(value) {
    var restaurants = getLocalStorageStore('restaurants')
      var arr = restaurants.filter(
        (item) => item.CBEHAVIOR_PATH == window.location.pathname
      );

      var num = 0;
      if (arr && arr.length > 0) {
        num = arr[0].CPERMISSION_RIGHT;
      }
      return (num & value) > 0 ? true : false;
    },
    // 获取下拉框数据
    async getDropdownData() {
      this.loading = true;
      try {
        const [ productRes, groupRes, reasonRes] = await Promise.all([
          GetTool({ type: 2, condition: this.formData.productNo || '' }), // 料号数据
          GetTool({ type: 3}), // 确认组数据
          GetTool({ type: 4 })  // 跟进原因数据
        ]);
        if (productRes.code === 200 && productRes.data.Datas) {
          this.productOptions = productRes.data.Datas.map(item => ({
            label: item.CITEM_NAME,
            value: item.CITEM_NO,
            id: item.CID
          }));
        }

        if (groupRes.code === 200 && groupRes.data.Datas) {
          this.groupOptions = groupRes.data.Datas.map(item => ({
            label: item.CGROUP_NAME,
            value: item.CID,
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
        //this.dialogVisible = true;
      } catch (error) {
        console.error('获取下拉框数据失败:', error);
        this.$message.error('获取下拉框数据失败');
      } finally {
        this.loading = false;
      }
    },

     // 自定义合并方法
     spanMethod({ row, column, data, rowIndex, columnIndex }) {
      const fields = ['CITEM_NO', 'CITEM_NAME', 'CREASON']; // 需要合并的字段
      if (fields.includes(column.field)) {
        // 检查当前行是否与上一行数据完全相同
        if (rowIndex > 0 && this.isRowEqual(data[rowIndex], data[rowIndex - 1], fields)) {
          return {
            rowspan: 0, // 隐藏当前单元格
            colspan: 0,
          };
        }
        // 查找相同数据的结束行
        let endRowIndex = rowIndex;
        while (endRowIndex < data.length - 1 && this.isRowEqual(data[endRowIndex], data[endRowIndex + 1], fields)) {
          endRowIndex++;
        }
        // 返回合并的行数
        return {
          rowspan: endRowIndex - rowIndex + 1,
          colspan: 1,
        };
      }
    },
    // 判断两行数据是否完全相同
    isRowEqual(row1, row2, fields) {
      return fields.every((field) => row1[field] === row2[field]);
    },
  
    // 新增
    async handleAdd() {
      this.dialogTitle = '新增';
      this.isEdit = false;
      this.dialogVisible = true;
      this.npiType = false;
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
      this.processNo=row.CITEM_NO
       this.editId = row.CID;
      if(row.CSTATUS==2){
       
          GetProcessItem({ id: row.CID }).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.dialogVisible = true;
          this.isEdit = true;
        } else {
          this.$message.error(res.data.Content);
          this.dialogVisible = false;
        }
        this.processNo=""
        this.loading = false;
      }).catch(() => {
        this.$message.error('编辑失败');
      });
      }else{
        this.dialogVisible=true;
        this.isEdit = true;
        this.npiType = row.CTYPE === "NPI";
      }
      this.formData = {
        followReason: row.CREASON,
        productNo: row.CITEM_NO,
        processList: [{
          wireProcess: row.CPROCESS_NO,
          preparationNotes: row.CNOTES,
          controlPlans: row.CCONTROL_PLANS,
          wireGroup: row.CGROUP ? row.CGROUP.split(',') : '',
          CID: row.CID
        }]
        
        
      };
       this.processNo=""
       this.getDropdownData();
       
    },
    // 编辑工序
    async handleEditProcess(row) {
      this.dialogTitle = '编辑工序';
      this.processNo=row.CITEM_NO
       this.editId = row.CID;
        this.dialogVisible=true;
        this.isEdit = false;
        this.npiType = row.CTYPE === "NPI";
      this.formData = {
        followReason: row.CREASON,
        productNo: row.CITEM_NO,
        processList: [{
          wireProcess: row.CPROCESS_NO,
          preparationNotes: row.CNOTES,
          controlPlans: row.CCONTROL_PLANS,
          wireGroup: row.CGROUP ? row.CGROUP.split(',') : '',
          CID: row.CID
        }]
        
        
      };
       this.processNo=""
       this.getDropdownData();
       
    },
    exportAllDataEvent(){
            if (this.tableData.length < 0) {
                this.$message.error('当前没有可导出的数据')
                return
            }



                    this.$refs.xTable1.exportData({
                            filename: '重点物料参数维护',
                            type: 'xlsx',
                            isHeader: true,
                            isFooter: true,
                            data: this.tableData
                        })
                    
            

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
        type: this.type === "0" ? "" : this.type,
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
      this.status = 0;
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
        controlPlans: '',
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
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 验证工序列表
          if (this.formData.processList.length === 0) {
            this.$message.error('请至少添加一条工序记录');
            return;
          }
          
          // 验证工序列表的必填项
          const invalidProcess = this.formData.processList.some(item => 
           !item.wireGroup
          );
          
          if (invalidProcess) {
            this.$message.error('确认组为必填项');
            return;
          }

          if (this.isEdit) {
            // 编辑保存
            this.loading = true;
            // 构造修改参数
            const updateParams = this.formData.processList.map(item => {
              // 从选项中找到对应的ID
              const processItem = this.processOptions.find(p => p.value === item.wireProcess);
              const groupItem =  item.wireGroup.join(',');
              const productItem = this.productOptions.find(p => p.value === this.formData.productNo);
              
              return {
                CID: item.CID,
                CREASON: this.formData.followReason,
                CITEM_ID: productItem ? productItem.id : 0,
                CPROCESS_ID: processItem ? processItem.id : 0,
                CNOTES: item.preparationNotes,
                CCONTROL_PLANS: item.controlPlans,
                CGROUP: groupItem
              };
            });

            UpdateMaterialParam(updateParams[0])
              .then(res => {
                if (res.code === 200 && res.data.Success) {
                  this.$message.success('修改成功');
                  this.dialogVisible = false;
                  this.GetAll();
                } else {
                  this.$message.error(res.data.Content || '修改失败');
                }
              })
              .catch(() => {
                this.$message.error('修改失败');
              })
              .finally(() => {
                this.loading = false;
              });
          } else {
            // 新增保存
            this.loading = true;
            // 构造新增参数
            const addParams = this.formData.processList.map(item => {
              // 从选项中找到对应的ID
              const processItem = this.processOptions.find(p => p.value === item.wireProcess);
              const groupItem = item.wireGroup.join(',');
              const productItem = this.productOptions.find(p => p.value === this.formData.productNo);
              
              return {
                CID: item.CID || 0,
                CREASON: this.formData.followReason,
                CITEM_ID: productItem ? productItem.id : 0,
                CPROCESS_ID: processItem ? processItem.id: 0,
                CNOTES: item.preparationNotes,
                CCONTROL_PLANS: item.controlPlans,
                CGROUP: groupItem,
                CTYPE: this.npiType ? "NPI" : ""
              };
            });

            AddMaterialParam(addParams)
              .then(res => {
                if (res.code === 200 && res.data.Success) {
                  this.$message.success('新增成功');
                  this.dialogVisible = false;
                  this.GetAll(); // 刷新列表
                } else {
                  this.$message.error(res.data.Content || '新增失败');
                }
              })
              .catch(() => {
                this.$message.error('新增失败');
              })
              .finally(() => {
                this.loading = false;
              });
          }
        }
      });
    },
    // 搜索跟进原因
    async searchFollowReason(query) {
        this.followReasonLoading = true;
        try {
          const res = await GetTool({ type: 4, condition: query });
          if (res.code === 200 && res.data.Datas) {
            this.followReasonOptions = res.data.Datas.map(item => ({
              label: item.CDIC_NAME,
              value: item.CDIC_NAME,
              id: item.CID
            }));
          }
        } catch (error) {
          console.error('搜索跟进原因失败:', error);
        } finally {
          this.followReasonLoading = false;
      }
    },
    // 搜索料号
    async searchProduct(query) {
        this.productLoading = true;
        try {
          const res = await GetTool({ type: 2, condition: query });
          if (res.code === 200 && res.data.Datas) {
            this.productOptions = res.data.Datas.map(item => ({
              label: item.CITEM_NAME,
              value: item.CITEM_NO,
              id: item.CID
            }));
          }
        } catch (error) {
          console.error('搜索料号失败:', error);
        } finally {
          this.productLoading = false;
      }
    },
    // 搜索工序
    async searchProcess(query) {
        this.processLoading = true;
        try {
          const res = await GetTool({ type: 1, condition: query,itemId:this.processNo });
          if (res.code === 200 && res.data.Datas) {
            this.processOptions = res.data.Datas.map(item => ({
              label: item.CPROCESS_NAME,
              value: item.CPROCESS_NO,
              id: item.CID
            }));
          }
          this.processNo=""
        } catch (error) {
          console.error('搜索工序失败:', error);
        } finally {
          this.processLoading = false;
      }
    },
    // 搜索确认组
    async searchGroup(query) {
        this.groupLoading = true;
        try {
          const res = await GetTool({ type: 3, condition: query });
          if (res.code === 200 && res.data.Datas) {
            this.groupOptions = res.data.Datas.map(item => ({
              label: item.CGROUP_NO+'('+item.CGROUP_NAME+')',
              value: item.CID,
              id: item.CID
            }));
          }
        } catch (error) {
          console.error('搜索确认组失败:', error);
        } finally {
          this.groupLoading = false;
      }
    },
  },
};
</script>
<style lang="scss">
.MaterialMaintenance {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 275px);
  }
}

</style>
