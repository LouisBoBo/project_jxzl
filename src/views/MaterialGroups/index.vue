<template>
    <div class="WcLinkItemType">
        <div class="box-container1">
            <el-card class="box-card">
                <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small' v-model="condition"
                        @input="searchInfo" @keyup.enter.native="searchInfo">
                        <el-button slot="append" icon="el-icon-search" @click="searchInfo"></el-button>
                    </el-input>

                    <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAdd"
                        style="margin-left: 15px;position: absolute;right: 90px;bottom: 0px;">新增</el-button>
                    <el-button icon="el-icon-refresh-right" type="primary" size="small" @click="handleRefresh"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">刷新</el-button>
                </div>
                <el-table :data="tableDataLeft" style="width: 100%;" height="100hv" class="el-table-css-height">
                    <el-table-column type="index" prop="seq" label="序号" align="center" width="80px"></el-table-column>
                    <el-table-column prop="CGROUP_NAME" label="分组名称" align="center"></el-table-column>
                    <el-table-column prop="CGROUP_NO" label="分组编号" align="center"></el-table-column>
                    <el-table-column prop="operations" label="操作" align="center">
                        <template slot-scope="scope">
                            <el-button size="mini" type="primary" @click="handleConfig(scope.row)">配置</el-button>
                            <el-button size="mini" type="danger"
                                @click="handleDelete(scope.$index, scope.row)">移除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-card>
        </div>

        <div class="box-container2">
            <el-card class="box-card" style="overflow:auto">
                <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small'
                        v-model="conditionRight" @input="GetLinkUser" @keyup.enter.native="GetLinkUser">
                        <el-button slot="append" icon="el-icon-search" @click="GetLinkUser"></el-button>
                    </el-input>
                    <el-tag v-if="this.currentWcId != 0" type="info" style="margin-left: 15px;">{{ "当前选择组别：" +
                        this.currentGroupName
                        }}</el-tag>
                    <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddUser"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">新增</el-button>
                </div>
                <el-table :data="tableDataRight" style="width: 100%" height="100hv" class="el-table-css-height">
                    <el-table-column type="index" prop="seq" label="序号" align="center" width="80px"></el-table-column>
                    <el-table-column prop="CDISPLAY_NAME" label="人员名称" align="center"></el-table-column>
                    <el-table-column prop="CUSER_NAME" label="人员工号" align="center"></el-table-column>
                    <el-table-column prop="operations" label="操作" align="center">
                        <template slot-scope="scope">
                            <el-button size="mini" type="danger"
                                @click="handleDeleteType(scope.$index, scope.row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-card>
        </div>

        <vxe-modal v-model="addModal" width="400" height="220" title="新增">
            <template #default>
                <el-form size="small" class="el_form" ref="addFormRef" :model="addForm" :rules="addFormRules" label-width="80px">
                    <el-form-item label="分组编号" prop="groupCode">
                       <el-input v-model="addForm.groupCode" placeholder="请输入分组编号" />
                    </el-form-item>
                    <el-form-item label="分组名称" prop="groupName">
                       <el-input v-model="addForm.groupName" placeholder="请输入分组名称" />
                    </el-form-item>
                    <el-form-item style="text-align: right; margin-bottom: 0">
                       <el-button @click="addModal = false">取消</el-button>
                       <el-button type="primary" @click="confirmAdd">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>




        <vxe-modal v-model="addUserModal" width="400" height="170" title="新增关联类别">
            <template #default>
                <el-form size="small" class="el_form" ref="addUserForm" :model="addUserForm" label-width="80px">
                    <el-form-item label="员工信息" prop="selectUserID">
                        <el-select v-model="addUserForm.selectUserID" placeholder="请选择" filterable style="width: 100%;">
                            <el-option v-for="item in UserList" :key="item.CUSER_ID" :label="item.CDISPLAY_NAME"
                                :value="item.CUSER_ID">
                            </el-option>
                        </el-select>
                    </el-form-item>

                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAddType">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

    </div>
</template>

<script>
import {
    GetGroups,
    AddGroup,
    DeleteGroup,
    GetGroupsLinkUser,
    GetUserList,
    AddLink,
    DeleteLink
} from "./Api";
export default {
    name: 'MaterialGroups',
    data() {
        return {
            condition: '', // 搜索条件
            checkList: [], // 复选框选中值
            tableDataLeft: [], // 左侧表格数据
            tableDataRight: [],// 右侧报警管控表格数据

            addModal: false,
            addUserModal: false,
            unSetList: [],
            addForm: {
                selectGroupID: "",
                groupCode: '',
                groupName: ''
            },
            addFormRules: {
               groupCode: [
                { required: true,trigger: 'blur' }
               ],
               groupName: [
                { required: true, trigger: 'blur' }
               ]
            },            
            addUserForm: {
                selectUserID: ""
            },
            UserList: [],
            conditionRight: "",
            currentGroupId: 0,
            currentGroupName: ""
        }
    },
    created() {
        this.GetGroups()
    },
    mounted() {

    },
    methods: {

        GetGroups() {
            GetGroups({ condition: this.condition }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        GetLinkUser() {
            GetGroupsLinkUser({ groupId: this.currentGroupId, condition: this.conditionRight }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        //提交确认
        confirmAdd() {
          this. $refs.addFormRef.validate((valid) => {
            if (!valid) {
              return false; 
            }
            const params = {
              groupCode: this.addForm.groupCode,   // 设备/分组编号
              groupName: this.addForm.groupName,   // 设备/分组名称
            };
            AddGroup(params).then(res => {
              if (res.code === 200 && res.data.Success) {
                this.$message.success(res.data.Content);
                this.addModal = false;
                this.GetGroups(); // 刷新列表
              } else {
               this. $message.error(res.data.Content || '操作失败');
              }
            }).catch(err => {
              this. $message.error('请求异常：' + (err.message || '未知错误'));
            });

          });
        },
        confirmAddType() {
            AddLink({ groupId: this.currentGroupId, userId: this.addUserForm.selectUserID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addUserModal = false
                    this.GetLinkUser()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 搜索方法
        searchInfo() {
            // 搜索逻辑
            this.GetGroups()
        },

        // 标签切换
        handleClick(tab) {
            // 标签切换逻辑
        },

        // 左侧表格删除操作
        handleDelete(index, row) {
            // 删除逻辑
            this.$confirm(`将移除分组${row.CGROUP_NAME}并清空关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteGroup({ groupId: row.CGROUP_ID,}).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.GetGroups()
                        this.currentGroupId = 0
                        this.conditionRight = ""
                        this.GetLinkUser()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },

        handleDeleteType(index, row) {
            // 删除逻辑
            this.$confirm(`将删除关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteLink({ linkId: row.CID }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.GetLinkUser()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },


        // 以下为按钮点击事件（空实现）
        handleAdd() {
          this.addModal = true
        },           // 新增设备
        handleRefresh() {
            this.condition = ""
            this.GetGroups()
        },       // 刷新
        handleConfig(row) {
            this.currentGroupId = row.CGROUP_ID
            this.currentGroupName = row.CGROUP_NAME
            this.conditionRight = ""
            this.GetLinkUser()
        },     // 配置设备
        handleAddUser() {

            if (!this.currentGroupId) {
                this.$message.warning("请先选择一个分组进行配置")
                return
            }

            this.addUserForm = {
                selectUserID: ""
            }
            GetUserList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.UserList = res.data.Datas
                }
            })

            this.addUserModal = true
        },      // 新增报警
        handleAddItem() { },       // 新增料号
        handleSave() { }           // 保存配置
    }
}
</script>

<style>
.WcLinkItemType {
    padding: 5px 10px 0px 10px;
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    height: calc(100vh - 150px);
}

.box-container1 {
    width: 39%;
    font-size: 14px;
}

.box-container2 {
    width: 60%;
}

.box-card {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 10px;
    height: 100%;
    position: relative;
}
.el-table-css-height {
  height: calc(100vh - 230px);
  overflow: visible;
}
</style>