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
                    <el-table-column prop="CWC_NAME" label="设备名称" align="center"></el-table-column>
                    <el-table-column prop="CWC_NO" label="设备编号" align="center"></el-table-column>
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
                        v-model="conditionRight" @input="GetLinkType" @keyup.enter.native="GetLinkType">
                        <el-button slot="append" icon="el-icon-search" @click="GetLinkType"></el-button>
                    </el-input>
                    <el-tag v-if="this.currentWcId != 0" type="info" style="margin-left: 15px;">{{ "当前选择设备 " +
                        this.currentWcNo
                        }}</el-tag>
                    <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddType"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">新增</el-button>
                </div>
                <el-table :data="tableDataRight" style="width: 100%" height="100hv" class="el-table-css-height">
                    <el-table-column type="index" prop="seq" label="序号" align="center" width="80px"></el-table-column>
                    <el-table-column prop="CITEM_TYPE_NAME" label="物料类别名称" align="center"></el-table-column>
                    <el-table-column prop="CITEM_TYPE_NO" label="物料类别编号" align="center"></el-table-column>
                    <el-table-column prop="operations" label="操作" align="center">
                        <template slot-scope="scope">
                            <el-button size="mini" type="danger"
                                @click="handleDeleteType(scope.$index, scope.row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-card>
        </div>

        <vxe-modal v-model="addModal" width="400" height="170" title="新增">
            <template #default>
                <el-form size="small" class="el_form" ref="addForm" :model="addForm" label-width="80px">
                    <el-form-item label="设备编号" prop="selectWcID">
                        <el-select v-model="addForm.selectWcID" placeholder="请选择" filterable style="width: 100%;">
                            <el-option v-for="item in unSetList" :key="item.CWC_ID" :label="item.CLABEL"
                                :value="item.CWC_ID">
                            </el-option>
                        </el-select>
                    </el-form-item>

                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAdd">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

        <vxe-modal v-model="addTypeModal" width="400" height="170" title="新增关联类别">
            <template #default>
                <el-form size="small" class="el_form" ref="addTypeForm" :model="addTypeForm" label-width="80px">
                    <el-form-item label="物料类别" prop="selectTypeID">
                        <el-select v-model="addTypeForm.selectTypeID" placeholder="请选择" filterable style="width: 100%;">
                            <el-option v-for="item in typeList" :key="item.CITEM_TYPE_ID" :label="item.CITEM_TYPE_NAME"
                                :value="item.CITEM_TYPE_ID">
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
    GetSettingWc,
    GetUnSettingWc,
    UpdateWcSetting,
    GetWcLinkType,
    GetItemTypeList,
    AddLink,
    DeleteLink
} from "./Api";
export default {
    name: 'WcLinkItemType',
    data() {
        return {
            condition: '', // 搜索条件
            checkList: [], // 复选框选中值
            tableDataLeft: [], // 左侧表格数据
            tableDataRight: [],// 右侧报警管控表格数据

            addModal: false,
            addTypeModal: false,
            unSetList: [],
            addForm: {
                selectWcID: ""
            },
            addTypeForm: {
                selectTypeID: ""
            },
            typeList: [],
            conditionRight: "",
            currentWcId: 0,
            currentWcNo: ""
        }
    },
    created() {
        this.GetWc()
    },
    mounted() {

    },
    methods: {

        GetWc() {
            GetSettingWc({ condition: this.condition }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        GetLinkType() {
            GetWcLinkType({ wcId: this.currentWcId, condition: this.conditionRight }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        //提交确认
        confirmAdd() {
            UpdateWcSetting({ wcId: this.addForm.selectWcID, operation: "ADD" }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.GetWc()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        confirmAddType() {
            AddLink({ wcId: this.currentWcId, itemTypeId: this.addTypeForm.selectTypeID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addTypeModal = false
                    this.GetLinkType()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 搜索方法
        searchInfo() {
            // 搜索逻辑
            this.GetWc()
        },

        // 标签切换
        handleClick(tab) {
            // 标签切换逻辑
        },

        // 左侧表格删除操作
        handleDelete(index, row) {
            // 删除逻辑
            this.$confirm(`将移除设备${row.CWC_NO}并清空关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                UpdateWcSetting({ wcId: row.CWC_ID, operation: "REMOVE" }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.GetWc()
                        this.currentWcId = 0
                        this.conditionRight = ""
                        this.GetLinkType()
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
                        this.GetLinkType()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },


        // 以下为按钮点击事件（空实现）
        handleAdd() {
            this.unSetList = []
            this.addForm = {
                selectWcID: ""
            }
            GetUnSettingWc().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.unSetList = res.data.Datas
                }
            })

            this.addModal = true
        },           // 新增设备
        handleRefresh() {
            this.condition = ""
            this.GetWc()
        },       // 刷新
        handleConfig(row) {
            this.currentWcId = row.CWC_ID
            this.currentWcNo = row.CWC_NO
            this.conditionRight = ""
            this.GetLinkType()
        },     // 配置设备
        handleAddType() {

            if (!this.currentWcId) {
                this.$message.warning("请先选择一个设备进行配置")
                return
            }

            this.addTypeForm = {
                selectTypeID: ""
            }
            GetItemTypeList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.typeList = res.data.Datas
                }
            })

            this.addTypeModal = true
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