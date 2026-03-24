<template>
    <div class="MPGroupSet">
        <div class="box-container1-mp">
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
                <el-table :data="tableDataLeft" style="width: 100%;" height="100hv" class="el-table-css-height"
                highlight-current-row @row-click="handleConfig"
                >
                    <el-table-column type="index" prop="seq" label="序号" align="center" width="80px"></el-table-column>
                    <el-table-column prop="CGROUP_NAME" label="组名称" align="left">
                        <template #default="{ row }">
                            <span>
                                <el-popover placement="center" width="200" trigger="click" v-model="row.visible">
                                    <div >
                                        <span>修改名称</span>
                                        <el-input v-model="row.newGroupName"  size="mini" style="margin-top: 5px;"></el-input>
                                        <el-button size="mini" type="info" @click="row.visible = false"
                                        style="margin-top: 5px;margin-left: 59px;">取消</el-button>
                                        <el-button type="primary" size="mini" @click="() => {
                                            row.visible = false
                                            UpdateRowName(row.CGROUP_NAME, row.newGroupName)
                                        }"
                                        style="margin-top: 5px;margin-left: 5px;">确定</el-button>
                                    </div>
                                    <el-link icon="el-icon-edit" slot="reference">{{ row.CGROUP_NAME }}</el-link>
                                </el-popover>
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="CFREQUENCY" label="采集频率/s" width="120" align="center">
                        <template #default="{ row }">
                            <span>
                                <el-popover placement="center" width="200" trigger="click" v-model="row.Fvisible">
                                    <div >
                                        <span>修改采集频率</span>
                                        <el-input-number controls-position="right" v-model="row.newFre"  size="mini" style="margin-top: 5px;width: 100%;"></el-input-number>
                                        <el-button size="mini" type="info" @click="row.Fvisible = false"
                                        style="margin-top: 5px;margin-left: 59px;">取消</el-button>
                                        <el-button type="primary" size="mini" @click="() => {
                                            row.Fvisible = false
                                            UpdateRowFre(row.CGROUP_NAME, row.newFre)
                                        }"
                                        style="margin-top: 5px;margin-left: 5px;">确定</el-button>
                                    </div>
                                    <el-link icon="el-icon-edit" slot="reference">{{ row.CFREQUENCY }}</el-link>
                                </el-popover>
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="CMP_QTY" label="测点数量" width="120" align="center"></el-table-column>
                    <el-table-column prop="operations" label="操作" align="center">
                        <template slot-scope="scope">
                            <!-- <el-button size="mini" type="primary" @click="handleConfig(scope.row)">配置</el-button> -->
                            <el-button size="mini" type="danger" icon="el-icon-delete"
                                @click="handleDelete(scope.$index, scope.row)">移除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-card>
        </div>

        <div class="box-container2-mp">
            <el-card class="box-card" style="overflow:auto">
                <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small'
                        v-model="conditionRight" @input="GetLinkType" @keyup.enter.native="GetLinkType">
                        <el-button slot="append" icon="el-icon-search" @click="GetLinkType"></el-button>
                    </el-input>
                    <!-- <el-tag v-if="this.currentWcId != 0" type="info" style="margin-left: 15px;">{{ "当前选择设备 " +
                        this.currentWcNo
                        }}</el-tag> -->
                    <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddType"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">新增</el-button>
                </div>
                <el-table :data="tableDataRight" style="width: 100%" height="100hv" class="el-table-css-height">
                    <el-table-column type="index" prop="seq" label="序号" align="center" width="80px"></el-table-column>
                    <el-table-column prop="CTAG_NAME" label="测点名称" align="center"></el-table-column>
                    <el-table-column prop="CTAG_ID" label="测点ID" align="center"></el-table-column>
                    <el-table-column prop="CSERVER" label="采集服务器" align="center"></el-table-column>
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
                <el-form size="small" class="el_form" ref="addForm" :model="addForm" label-width="90px">
                    <el-form-item label="测点组名称" prop="selectWcID">
                        <el-input v-model="addForm.selectWcID"></el-input>
                    </el-form-item>

                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAdd">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

        <vxe-modal v-model="addTypeModal" width="800" height="610" title="新增关联类别" show-footer>
            <template #title>
                <span>选择测点</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #buttons>
                    <!-- <el-select v-model="deviceSelect" size="small" placeholder="请选择设备名称" 
                    filterable style="width: 200px;" clearable @change="searchTag">
                        <el-option v-for="item in deviceSelectList" :key="item" :label="item"
                                :value="item">
                            </el-option>
                    </el-select> -->
                </template>
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="searchTagConditionInside"
                        placeholder="请输入关键词" @input="searchTag" @keyup.enter.native="searchTag" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="searchTag"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTableTag" style="width: 100%" height="420px" class="el-table-css-height-mpc-right"
                highlight-current-row @row-click="selectTagRow" :data="typeList" v-loading="tagTableLoading">
                <el-table-column type="selection"></el-table-column>
                <el-table-column prop="CDEVICE_NAME" label="设备名称" align="center"></el-table-column>
                <el-table-column prop="CTAG_NAME" label="测点名称" align="center"></el-table-column>
                <el-table-column prop="CTAG_ID" label="测点编号" align="center"></el-table-column>
                <el-table-column prop="CSERVER" label="服务器地址" align="center"></el-table-column>
            </el-table>

            <vxe-pager background align="right" size="mini" style="margin-bottom: -10px;" @page-change="searchTag"
                :current-page.sync="pagSubObj.currentPage" :page-size.sync="pagSubObj.pageSize"
                :total="pagSubObj.totalResult" :page-sizes="[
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
                <el-button size="small" @click="showTag = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirmTag">确定</el-button>
            </template>
            <!-- <template #default>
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
            </template> -->
        </vxe-modal>

    </div>
</template>

<script>
import {
    GetSettingGroup,
    SettingGroup,
    GetLink,
    GetAllTag,
    AddLink,
    DeleteLink
} from "./Api";
export default {
    name: 'MPGroupSet',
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
            currentWcNo: "",


            pagSubObj: {
                currentPage: 1,
                pageSize: 100,
                totalResult: 0,
            },

            searchTagConditionInside:"",
            tagTableLoading:false,

        }
    },
    created() {
        this.GetWc()
    },
    mounted() {

    },
    methods: {

        confirmTag(){
            let target = this.$refs.xTableTag.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            let data = {
                "groupName" : this.currentWcNo,
                "tags" : target.map(a => {
                    return{
                        "tagId" : a.CTAG_ID,
                        "tagName" : a.CTAG_NAME,
                        "server": a.CSERVER
                    }
                })
            }

                AddLink(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addTypeModal = false
                    this.GetLinkType()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        GetWc() {
            GetSettingGroup({ condition: this.condition }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        GetLinkType() {
            GetLink({ groupName: this.currentWcNo, condition: this.conditionRight }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        //提交确认
        confirmAdd() {
            SettingGroup({ groupName: this.addForm.selectWcID, operation: "ADD" }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.GetWc()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // confirmAddType() {
        //     AddLink({ wcId: this.currentWcId, itemTypeId: this.addTypeForm.selectTypeID }).then(res => {
        //         if (res.code == 200 && res.data.Success) {
        //             this.addTypeModal = false
        //             this.GetLinkType()
        //             this.$message.success(res.data.Content)
        //         } else {
        //             this.$message.error(res.data.Content)
        //         }
        //     })
        // },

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
            this.$confirm(`将清空关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                SettingGroup({ groupName: row.CGROUP_NAME, operation: "REMOVE" }).then(res => {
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


        UpdateRowName(gorupName, newValue){
            if (!newValue){
                this.$message.warning("不能为空")
                return
            }

            SettingGroup({ 
                groupName: gorupName, 
                operation: "UPDATE",
                newGroupName : newValue
             }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.GetWc()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        UpdateRowFre(gorupName, newValue){
            if (!newValue){
                this.$message.warning("不能为空")
                return
            }

            SettingGroup({ 
                groupName: gorupName, 
                operation: "UPDATE",
                newFrequency : newValue
             }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.GetWc()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 以下为按钮点击事件（空实现）
        handleAdd() {
            this.unSetList = []
            this.addForm = {
                selectWcID: ""
            }
            this.addModal = true
        },           // 新增设备
        handleRefresh() {
            this.condition = ""
            this.GetWc()
        },       // 刷新
        handleConfig(row) {
            //this.currentWcId = row.CWC_ID
            this.currentWcNo = row.CGROUP_NAME
            this.conditionRight = ""
            this.GetLinkType()
        },     // 配置设备

        searchTag(){
            if (!this.currentWcNo) {
                this.$message.warning("请先选择一个组")
                return
            }

            this.tagTableLoading = true
            GetAllTag({
                condition: this.searchTagConditionInside,
                pageIndex: this.pagSubObj.currentPage,
                pageSize: this.pagSubObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.typeList = res.data.Datas
                    this.pagSubObj.totalResult = res.data.TotalRows
                }
            })
            this.tagTableLoading = false
        },

        handleAddType() {

            if (!this.currentWcNo) {
                this.$message.warning("请先选择一个组")
                return
            }

            GetAllTag({
                condition: this.searchTagConditionInside,
                pageIndex: this.pagSubObj.currentPage,
                pageSize: this.pagSubObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.typeList = res.data.Datas
                    this.pagSubObj.totalResult = res.data.TotalRows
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
.MPGroupSet {
    padding: 5px 10px 0px 10px;
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    height: calc(100vh - 150px);
}

.box-container1-mp {
    width: 45%;
    font-size: 14px;
}

.box-container2-mp {
    width: 54%;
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

<style scoped>
::v-deep .el-table__body tr.current-row>td {

    color: #0798d2;
    font-weight: bold;
}

/* ::v-deep .el-table__body tr.current-row:hover > td {
  background-color: #a1bcec !important;
} */
</style>