<template>
    <div class="SheetLinkPPConfig">
        <div class="box-container1-mpc-s">
            
            <el-card class="box-card" style="overflow:auto">

              <el-tabs v-model="currentConfigLeft" @tab-click="changeTab">
                <el-tab-pane label="板料供应商" name="supplier">
                    <div>
                            <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small' v-model="condition"
                        @input="searchInfo" @keyup.enter.native="searchInfo">
                        <el-button slot="append" icon="el-icon-search" @click="searchInfo"></el-button>
                    </el-input>
                    <el-button icon="el-icon-refresh" type="primary" size="small" @click="handleRefresh"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">刷新</el-button>
                </div>
                <el-table class="el-table-css-height-mpc-left" height="100hv" style="width: 100hv" :data="tableDataLeft"
                    highlight-current-row @row-click="selectMaterial">
                    <el-table-column label="供应商名称" align="left" prop="CSUPPLIER_NAME"></el-table-column>
                </el-table>
                <vxe-pager align="right" size="small" @page-change="pageChangeBasic" :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :current-page.sync="pageIndex" :page-size.sync="pageSize" :total="totalRow" :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'Sizes',
        ]">
                </vxe-pager>
                        </div>
                </el-tab-pane>

                <el-tab-pane label="料号" name="item">
                    <div>
                            <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small' v-model="condition"
                        @input="GetItemsLeft" @keyup.enter.native="GetItemsLeft">
                        <el-button slot="append" icon="el-icon-search" @click="GetItemsLeft"></el-button>
                    </el-input>
                    <!-- <el-button icon="el-icon-plus" type="primary" size="small" @click=""
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">新增</el-button> -->
                </div>
                <el-table class="el-table-css-height-mpc-left" height="100hv" style="width: 100hv" :data="tableDataLeftItem"
                    highlight-current-row @row-click="selectItem">
                    <el-table-column label="料号" align="left" prop="CITEM_NO"></el-table-column>
                </el-table>
                <vxe-pager align="right" size="small" @page-change="pageChangeBasic" :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :current-page.sync="pagObjItem.currentPage" :page-size.sync="pagObjItem.pageSize" :total="pagObjItem.totalResult" :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'Sizes',
        ]">
                </vxe-pager>
                        </div>
                </el-tab-pane>
            </el-tabs>          
                
            </el-card>
        </div>

        <div class="box-container2-mpc-s">
            <el-card class="box-card" style="overflow:auto">
                <el-tabs v-model="currentConfig" @tab-click="handleClick">
                    <el-tab-pane label="PP供应商" name="pp">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <!-- <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small'
                                v-model="condition" @input="" @keyup.enter.native="">
                                <el-button slot="append" icon="el-icon-search" @click=""></el-button>
                            </el-input> -->
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择设备 "
                                +
                                this.currentDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddAlarm"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDelete"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button>
                        </div>
                        <el-table ref="tableS" :data="tableDataRight" style="width: 100%" class="el-table-css-height-mpc-right">
                            <el-table-column type="selection"></el-table-column>
                            <el-table-column prop="CSUPPLIER_NAME" label="供应商名称" align="center"></el-table-column>
                            <el-table-column prop="CSUPPLIER_NO" label="供应商编号" align="center"></el-table-column>
                            <!-- <el-table-column prop="address" label="操作" align="center" fixed="right" width="80px">
                                <template slot-scope="scope">
                                    <el-button size="mini" type="danger"
                                        @click="handleDeleteAlarm(scope.$index, scope.row)">删除</el-button>
                                </template>
                            </el-table-column> -->
                        </el-table>
                    </el-tab-pane>
                </el-tabs>
            </el-card>
        </div>

        <vxe-modal v-model="addModal" width="660" height="590" resize show-footer>
            <template #title>
                <span>新增</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="itemCondition"
                        placeholder="请输入关键词" @input="Gs" @keyup.enter.native="Gs" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="Gs"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTableSup" style="width: 100%" height="400px"
                class="el-table-css-height-mpc-right"
                :data="supplierTable">
                <el-table-column type="selection"></el-table-column>
                <el-table-column prop="CSUPPLIER_NAME" label="供应商名称" align="left"></el-table-column>
            </el-table>
            <vxe-pager background align="right" size="mini" style="margin-bottom: -10px;"
                @page-change="Gs" :current-page.sync="pagObj.currentPage"
                :page-size.sync="pagObj.pageSize" :total="pagObj.totalResult" :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :layouts="[
                    'PrevJump',
                    'PrevPage',
                    'JumpNumber',
                    'NextPage',
                    'NextJump',
                    'Sizes',
                    'Total',
                ]">
            </vxe-pager>
            <template #footer>
                <el-button size="small" @click="addModal = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirmAddAlarm">确定</el-button>
            </template>
        </vxe-modal>



        

    </div>
</template>

<script>
import {
    GetSupplier,
    GetLinkSupplier,
    AddDeviceSetting,
    DeleteDeviceSetting,
    GetLinkInfo,
    GetAlarmTagList,
    SaveLinkSupplier,
    DeleteLink,
    GetItemList,
    AddDeviceItemSetting,
    DeleteItemLink,
    UpdateOtherConfigs,

    GetItemLinkSupplier,
    GetItemAvailbleSupplier,
    SaveItemLinkSupplier
} from "./Api";

export default {
    name: 'SheetLinkPPConfig',
    data() {
        return {
            condition: '', // 搜索条件
            currentConfig: "pp", // 当前标签页
            currentConfigLeft: "supplier",
            checkList: [], // 复选框选中值
            tableDataLeft: [], // 左侧表格数据
            tableDataLeftItem: [], // 左侧表格数据
            tableDataRight: [], // 右侧报警管控表格数据
            tableDataRightItem: [],

            addModal: false,
            unSetList: [],
            addForm: {
                selectSupplierID: ""
            },

            supplierForm: {
                selectAlarmTag: "",
                alarmName: ""
            },

            addItemForm: {
                selectItemId: "",
                showItem: ""
            },

            currentDeviceId: 0,
            currentDeviceName: "",

            pageIndex: 1,
            pageSize: 100,
            totalRow: 0,

            alarmSelectList: [],
            itemSelectList: [],

            itemCondition: "",

            addAlarm: false,
            addItem: false,

            pagObj: {
                currentPage: 1,
                pageSize: 50,
                totalResult: 0,
            },

            pagObjItem: {
                currentPage: 1,
                pageSize: 100,
                totalResult: 0,
            },

            showEdit: false,

            selectRow:"",

            supplierTable:[],

            LeftItemTable:[],
        }
    },
    created() {
        this.GetSuppliers()
    },
    mounted() {

    },
    methods: {
        GetSuppliers() {
            GetSupplier({ condition: this.condition , 
                pageIndex:this.pageIndex,
                pageSize: this.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                    this.totalRow = res.data.TotalRows
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },
        // 搜索方法
        searchInfo() {
            // 搜索逻辑
            this.GetSuppliers()
        },

        pageChangeBasic(){
            this.GetSuppliers()
        },

        // 标签切换
        handleClick(tab) {
            // 标签切换逻辑
        },

        changeTab(tab){

            this.selectRow = ""
            this.tableDataRight = []
            this.condition = ""
            this.pageIndex = 1
            this.GetSuppliers()
            this.GetItemsLeft()
        },

        GetItemsLeft(){
            GetItemList({
                condition: this.condition,
                pageIndex: this.pagObjItem.currentPage,
                pageSize: this.pagObjItem.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeftItem = res.data.Datas
                    this.pagObjItem.totalResult = res.data.TotalRows
                }
            })
        },

        confirmAddItem() {
            AddDeviceItemSetting({
                deviceId: this.currentDeviceId,
                itemId: this.addItemForm.selectItemId
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addItem = false

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        confirmAddAlarm() {
            let target = this.$refs.xTableSup.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            if (this.currentConfigLeft == "supplier"){
                SaveLinkSupplier({
                supplierId: this.selectRow.CID,
                otherSupplierId: target.map(a => {return a.CID})
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.selectMaterial(this.selectRow)

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            }else{
                SaveItemLinkSupplier({
                itemNo: this.selectRow.CITEM_NO,
                otherSupplierId: target.map(a => {return a.CID})
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.selectItem(this.selectRow)

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            }
            
        },

        Gs(){
            GetSupplier({ condition: this.itemCondition , 
                pageIndex:this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize,
                sId: this.selectRow.CID
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.supplierTable = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
        },

        //提交确认
        confirmAdd() {
            AddDeviceSetting({ deviceId: this.addForm.selectSupplierID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.GetSuppliers()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        selectMaterial(row){
            this.selectRow = row
            this.tableDataRight = []
            GetLinkSupplier({supplierId : row.CID}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                }
            })

        },

        selectItem(row){
            this.selectRow = row
            this.tableDataRight = []
            GetItemLinkSupplier({itemNo : row.CITEM_NO}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                }
            })
        },

        handleConfig(row) {
            this.currentDeviceId = row.CDEVICE_ID
            this.currentDeviceName = row.CDEVICE_NAME

            GetLinkInfo({ deviceId: row.CDEVICE_ID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas.alarmLink
                    this.tableDataRightItem = res.data.Datas.itemLink
                    this.checkList = res.data.Datas.configs
                }
            })
        },
        handleDelete(index, row) {
            // 删除逻辑
            let target = this.$refs.tableS.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            this.$confirm(`将删除关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {

                if (this.currentConfigLeft == "supplier"){
                    DeleteLink({
                    Ids: target.map(a => {return a.CID})
                }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName
                        })
                        this.selectMaterial(this.selectRow)
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
                }else{
                    DeleteItemLink({
                    Ids: target.map(a => {return a.CID})
                }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName
                        })
                        this.selectItem(this.selectRow)
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
                }

                
            
            })


        },
        handleDeleteAlarm(index, row) {
            // 删除逻辑
            this.$confirm(`将移除此条信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteLink({ Id: row.CID }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName
                        })
                        this.selectMaterial(this.selectRow)
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },
        handleDeleteItem(index, row) {
            // 删除逻辑
            this.$confirm(`将移除此条信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                
            })

        },

        getItem() {
            this.itemCondition = ""
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: "",
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
            this.showEdit = true;


        },

        onSubmit() {
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: this.itemCondition,
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
        },

        confirm() {
            this.showEdit = false;
            let currentrow = this.$refs.xTable2.getCurrentRecord();
            this.addItemForm.selectItemId = currentrow.CID
            this.addItemForm.showItem = currentrow.CITEM_NO
        },

        pageChange() {
            this.onSubmit()
        },

        // 以下为按钮点击事件（空实现）
        handleRefresh() {
            this.condition = ""
            this.pageIndex = 1
            this.GetSuppliers()
        },           // 新增设备
        handleAddAlarm() {
            if (this.currentConfigLeft == "supplier"){
                if (!this.selectRow) {
                this.$message.warning("先选择一个供应商进行配置")
                return
            }
            this.supplierForm = {
                selectAlarmTag: "",
                alarmName: ""
            },
            
            this.SelectList = []
            GetSupplier({ condition: "" , 
                pageIndex:this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize,
                sId: this.selectRow.CID
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.supplierTable = res.data.Datas
                    this.addModal = true
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
            }else{
                if (!this.selectRow) {
                this.$message.warning("先选择一个料号进行配置")
                return
            }
            
            GetItemAvailbleSupplier({ condition: "" , 
                pageIndex:this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize,
                itemNo: this.selectRow.CITEM_NO
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.supplierTable = res.data.Datas
                    this.addModal = true
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
            }
            
        },      // 新增报警
        handleAddItem() {
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            this.addItemForm = {
                selectItemId: "",
                showItem: ""
            }

            this.itemSelectList = []
            // GetItemList({ 
            // deviceId: this.currentDeviceId, 
            // condition: "" ,
            // pageIndex: this.pagObj.currentPage,
            // pageSize: this.pagObj.pageSize
            // }).then(res => {
            //     if (res.code == 200 && res.data.Success) {
            //         this.itemSelectList = res.data.Datas

            //     }
            // })
            this.addItem = true
        },       // 新增料号
        handleSave() {
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            let data = {
                deviceId: this.currentDeviceId,
                configs: this.checkList
            }
            UpdateOtherConfigs(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName
                    })
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        }           // 保存配置
    }
}
</script>

<style>
.SheetLinkPPConfig {
    padding: 5px 10px 0px 10px;
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    height: calc(100vh - 150px);
    box-sizing: border-box;
}

.box-container1-mpc-s {
    width: 35%;
    font-size: 14px;
}

.box-container2-mpc-s {
    width: 64%;
}

.box-card {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 10px;
    height: 100%;
    position: relative;
}

.el-table-css-height-mpc {
    height: calc(100vh - 235px);
    overflow: visible;
}

.el-table-css-height-mpc-right {
    height: calc(100vh - 290px);
    overflow: visible;
}

.el-table-css-height-mpc-left {
    height: calc(100vh - 330px);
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