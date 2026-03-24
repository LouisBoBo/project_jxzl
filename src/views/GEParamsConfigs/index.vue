<template lang="">
    <div class="GEParamsConfigs">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>

                <el-button 
                    type="primary" 
                    size="small" 
                    icon="el-icon-plus" 
                    @click="addProject"
                >新增</el-button>  

                <el-button 
                    type="primary" 
                    size="small" 
                    icon="el-icon-s-platform" 
                    @click="openControl"
                >设备模式控制</el-button>

            </template>
<template #tools>


                 <span style="color: #333; font-size: 14px">关键字</span>
                <el-input 
                    style="width: 180px; margin: 0 10px" 
                    size="small"
                    v-model="keywords"  
                    clearable
                    placeholder="通过关键字查询"
                    @keyup.enter.native="onSubmit"
                />

                <!-- <span style="color: #333; font-size: 14px">板厚</span>
                 <el-input-number 
                        v-model="thickness" 
                        style="width: 160px; margin: 0 10px" 
                        size="small"
                        controls-position="right"
                        :min="0" 
                  >
                </el-input-number> -->
                <!-- 更新日期&ensp;
                <vxe-input
                        v-model="startTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                ></vxe-input>
                &nbsp;-&nbsp;
                <vxe-input
                        v-model="endTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                ></vxe-input>&ensp; -->

                <el-button 
                    type="primary" 
                    size="small" 
                    icon="el-icon-search" 
                    @click="onSubmit"
                >查询</el-button>
                <el-button 
                    type="info" 
                    @click="reset" 
                    size="small" 
                    icon="el-icon-refresh-right"
                >
                重置
                </el-button>

                <el-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                >导出</el-button>
            </template>
</vxe-toolbar>
<vxe-table ref="xTable3" border align="center" show-overflow keep-source :loading="loading" resizable
    :row-config="{isHover: true, isCurrent:true}" CPROCESS_NAME :data="tableData">
    <vxe-column type="seq" title="序号" width="80" fixed="left"></vxe-column>
    <vxe-column field="CITEM_NO" title="料号" width="150"></vxe-column>
    
    <vxe-column field="CDATETIME_MODIFIED" title="更新时间" width="150"></vxe-column>
    <vxe-column field="CDISPLAY_NAME" title="维护人" width="150"></vxe-column>
    <vxe-column field="CPARAM_STATUS" title="参数状态" width="150"></vxe-column>
    <vxe-column field="CUSE_COUNT" title="累计下发次数" width="150"></vxe-column>
    <vxe-column field="CSN_DEN" title="锡密度" width="120"></vxe-column>
    <vxe-column field="CCU_DEN" title="铜密度" width="120"></vxe-column>
    <vxe-column field="CAREA_S" title="S面积" width="120"></vxe-column>
    <vxe-column field="CSN_TIME" title="锡时间(秒)" width="140"></vxe-column>
    <vxe-column field="CCU_TIME" title="铜时间(秒)" width="140"></vxe-column>
    <vxe-column field="CAREA_C" title="C面积" width="120"></vxe-column>
    <vxe-column field="CREMARK" title="备注" min-width="200"></vxe-column>

    <vxe-column field="address" fixed="right" width="240" title="操作">
        <template #default="{ row }">
                    <el-button type="text"  @click="edit(row)" >更新</el-button>
                    <el-button type="text"  @click="showLog(row)" >变更记录</el-button>
                    <el-button type="text"  @click="useLog(row)" >下发记录</el-button>
                </template>
    </vxe-column>
</vxe-table>
<!-- 分页 -->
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
<vxe-modal v-model="showEdit" width="960" @close="close('form')">
    <template #title>
                <span>{{title}}</span>
            </template>

    <template #default>
                <div class="box">

                    <vxe-form 
                        :data="form" 
                        :rules="rules"  
                        title-width="100"  
                        ref="form" 
                        title-align="right"
                        @submit="submitForm"
                        @reset="showEdit = false "

                        >
                        <vxe-form-item field="CITEM_NO" title="料号" :span="8" :item-render="{}">
                            <template #default="params">
                                  <el-select
                                    style="width:100%"
                                    filterable
                                    :filter-method="GetItemFn"
                                    @focus="GetItemFn('')"
                                    clearable
                                    v-model="params.data.CITEM_NO"
                                    size="small"
                                    @change="GetLDLParamByItemNoFn"
                                >
                                    <el-option
                                        v-for="item in itemData"
                                        :key="item.CITEM_NAME"
                                        :label="item.CITEM_NAME"
                                        :value="item.CITEM_NAME"
                                    >
                                    </el-option>
                                </el-select>
                            </template>
    </vxe-form-item>
    <!-- <vxe-form-item field="CPROCESS_NAME" title="停留工艺：" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CPROCESS_NAME" placeholder="停留工艺" disabled></vxe-input>
                            </template>
                        </vxe-form-item> -->
    <!-- <vxe-form-item field="CPART_NUM" title="制造部件号" :span="8" :item-render="{}">
        <template #default="params">
                                    <el-select
                                        style="width:100%"
                                        filterable
                                        clearable
                                        :filter-method="GetListByDataSetIdFn"
                                        @focus="GetListByDataSetIdFn('')"
                                        v-model="params.data.CPART_NUM"
                                        size="small"
                                    >
                                        <el-option
                                            v-for="item in options1"
                                            :key="item.CCODE"
                                            :label="item.CNAME"
                                            :value="item.CCODE"
                                        >
                                        </el-option>
                                    </el-select>
                                </template>
    </vxe-form-item> -->
    <!-- <vxe-form-item field="CFB" title="A/B挂" :span="8" :item-render="{}">
        <template #default="{ data }">
                                 <el-select 
                                        v-model="data.CFB" 
                                        placeholder="选择A/B挂" 
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                >
                                <el-option
                                            key="1"
                                            label="A"
                                            value="A"
                                        >
                                        </el-option>
                                        <el-option
                                            key="2"
                                            label="B"
                                            value="B"
                                        >
                                        </el-option>
                                </el-select>
                            </template>
    </vxe-form-item> -->
    <vxe-form-item field="CSN_DEN" title="锡密度" :span="8" :item-render="{}">
        <template #default="{ data }">
                                 <el-input-number 
                                        v-model="data.CSN_DEN" 
                                        placeholder="锡密度"
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>
    <vxe-form-item field="CCU_DEN" title="铜密度" :span="8" :item-render="{}">
        <template #default="{ data }">
                                  <el-input-number 
                                        v-model="data.CCU_DEN" 
                                        placeholder="铜密度"
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>
    <vxe-form-item field="CAREA_S" title="S面积" :span="8" :item-render="{}">
        <template #default="{ data }">
                                  <el-input-number 
                                        v-model="data.CAREA_S" placeholder="S面积"
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>
    <vxe-form-item field="CSN_TIME" title="锡时间" :span="8" :item-render="{}">
        <template #default="{ data }">
                                <el-input-number 
                                        v-model="data.CSN_TIME" placeholder="锡时间"
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                        precision="0"
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>

    <vxe-form-item field="CCU_TIME" title="铜时间" :span="8" :item-render="{}">
        <template #default="{ data }">
                                <el-input-number 
                                        v-model="data.CCU_TIME" placeholder="铜时间"
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                        precision="0"
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>


    <vxe-form-item field="CAREA_C" title="C面积" :span="8" :item-render="{}">
        <template #default="{ data }">
                                <el-input-number 
                                        v-model="data.CAREA_C" 
                                        placeholder="C面积" 
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
    </vxe-form-item>

    <vxe-form-item field="CREMARK" title="备注" :span="24" :item-render="{}">
        <template #default="{ data }">
                                 <el-input 
                                        v-model="data.CREMARK" 
                                        placeholder="备注" 
                                        size="small"
                                        style="width:100%"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input>
                            </template>
    </vxe-form-item>

    <vxe-form-item :span="24" :item-render="{}" align="right">
        <template #default>
                               <vxe-button type="submit" status="primary" content="提交"></vxe-button>
                                <vxe-button type="reset" content="取消"></vxe-button>
                            </template>
    </vxe-form-item>

    </vxe-form>

    </div>


    </template>
</vxe-modal>


<vxe-modal v-model="showControl" width="285" height="135" title="设置模式">
<el-checkbox-group v-model="modelList">
    <el-checkbox label="远程下发"></el-checkbox>
    <el-checkbox label="远程上传"></el-checkbox>
  </el-checkbox-group>
  <el-button type="primary" size="mini" @click="changeModal" style="margin-left: 200px; margin-top:20px">确定</el-button>
</vxe-modal>

<vxe-modal v-model="showLogTable" width="860" height="550" title="参数变更记录">
<vxe-table ref="xTable4" border align="center" show-overflow keep-source resizable
    :row-config="{isHover: true, isCurrent:true}" CPROCESS_NAME :data="logTable" width="100%" height="480px">
    <vxe-column type="seq" title="序号" width="80" fixed="left"></vxe-column>
    <vxe-column field="CROWREMARK" title="操作类型" width="200"></vxe-column>
    
    <vxe-column field="CDATETIME_MODIFIED" title="操作时间" width="150"></vxe-column>
    <vxe-column field="CDISPLAY_NAME" title="操作员" width="150"></vxe-column>
    <vxe-column field="CASN_DEN" title="锡密度" width="120"></vxe-column>
    <vxe-column field="CACU_DEN" title="铜密度" width="120"></vxe-column>
    <vxe-column field="CAAREA_S" title="S面积" width="120"></vxe-column>
    <vxe-column field="CASN_TIME" title="锡时间(秒)" width="160"></vxe-column>
    <vxe-column field="CACU_TIME" title="铜时间(秒)" width="160"></vxe-column>
    <vxe-column field="CAAREA_C" title="C面积" width="120"></vxe-column>

</vxe-table>
</vxe-modal>

<vxe-modal v-model="useLogTable" width="760" height="550" title="参数下发记录">
<vxe-table ref="xTable5" border align="center" show-overflow keep-source resizable
    :row-config="{isHover: true, isCurrent:true}" CPROCESS_NAME :data="useTable" width="100%" height="480px">
    <vxe-column type="seq" title="序号" width="80" fixed="left"></vxe-column>
    <vxe-column field="CROWREMARK" title="A/B挂" width="100"></vxe-column>
    <vxe-column field="CMACHINE_NAME" title="机器编号" width="150"></vxe-column>
    <vxe-column field="CWO" title="工单" width="240"></vxe-column>
    <vxe-column field="CDATETIME_CREATED" title="操作时间"></vxe-column>
</vxe-table>
</vxe-modal>

</div>
</template>
<script>
import {
    getAll,
    DeleteApplyFormDetail,
    GetGEParamsByItemNo,
    GetItem,
    Save,
    GetListByDataSetId,
    CheckExpansionHistory,
    GetMachineModels,
    SetMachineModels,
    GetGEParamsChangeLog,

    GetGEParamsUseLog
} from "./Api";
import moment from 'moment'
import dayjs from "dayjs";
import debounce from 'lodash/debounce';
export default {
    name: 'GEParamsConfigs',
    components: {
    },
    data() {
        return {


            loading: true,//表格加载中
            tableData: [],//表格数据
            keywords: '',//搜索框
            showEdit: false,//新增或编辑弹窗
            rules: {
                CITEM_NO: [
                    { required: true, message: '请输入料号', trigger: 'blur' },
                ],
                CPART_NUM: [
                    { required: true, message: '请输入制造部件号', trigger: 'blur' },
                ],
                CCU_TIME: [
                    { required: true, message: '请输入铜时间', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('铜时间不能为0')
                            }
                        }
                    }
                ],

                // CFB: [
                //     { required: true, message: '请选择A/B挂', trigger: 'blur' },
                // ],
                CSN_DEN: [
                    { required: true, message: '请输入锡密度', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('锡密度不能为0')
                            }
                        }
                    }
                ],
                CCU_DEN: [
                    { required: true, message: '请输入铜密度', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('铜密度不能为0')
                            }
                        }
                    }
                ],
                CAREA_S: [
                    { required: true, message: '请输入S面积', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('S面积不能为0')
                            }
                        }
                    }
                ],
                CSN_TIME: [
                    { required: true, message: '请输入锡时间', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('锡时间不能为0')
                            }
                        }
                    }
                ],
                CAREA_C: [
                    { required: true, message: '请输入C面积', trigger: 'blur' },
                    {
                        validator({ itemValue }) {
                            if (Number(itemValue) == 0) {
                                return new Error('C面积不能为0')
                            }
                        }
                    }
                ],
            },
            pageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            },
            form: {

            },
            bool: 0,
            status: '0', //是否有配方
            thickness: 0, //板厚

            itemData: [], //料号下拉框
            title: '',
            options1: [], //制造部件号下拉框

            showControl:false,
            modelList:[],

            showLogTable:false,
            logTable:[],

            useLogTable: false,
            useTable:[]
        }
    },
    computed: {

    },
    created() {

        // this.$nextTick(() => {
        //     // 手动将表格和工具栏进行关联
        //     this.$refs.xTable.connect(this.$refs.xToolbar);
        // });

        this.getAll()
        // this.GetUserListFn()
        // this.GetByParentCodeFn()
    },
    mounted() {
    },
    methods: {

        addProject() {
            this.form = {
                CITEM_NO: '',
                CPART_NUM: '',
                CPROCESS_NAME: '',
                CSTATUS: 1,
                CDATETIME_CREATED: new Date(),
                CUSER_CREATED: '',
                CFB: "",
                CSN_DEN: 0,
                CCU_DEN: 0,
                CAREA_S: 0,
                CSN_TIME: 0,
                CCU_TIME: 0,
                CAREA_C: 0,
                isUpdate: false,
                CREMARK: ""
            }
            this.showEdit = true
            this.title = '新增'
        },

        GetListByDataSetIdFn: debounce(function (val) {
            let data = {
                "Id": 219578373607494,
                "Parameter": {
                    "number": 10,
                    "condition": val.trim()
                }
            }
            GetListByDataSetId(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.options1 = res.data.Datas || []
                } else {
                    this.$message.error(res.data.Content || '获取制造部件号下拉框失败')
                }
            })
        }, 300),
        GetLDLParamByItemNoFn(val) {
            let params = {
                itemNo: val.trim()
            }
            GetGEParamsByItemNo(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    if (res.data.Datas) {
                        let { Datas } = res.data
                        this.form = Object.assign({}, {
                            CITEM_NO: Datas.CITEM_NO,
                            CPART_NUM: Datas.CPART_NUM,
                            CFB: Datas.CFB,
                            CSN_DEN: Datas.CSN_DEN,
                            CCU_DEN: Datas.CCU_DEN,
                            CAREA_S: Datas.CAREA_S,
                            CSN_TIME: Datas.CSN_TIME,
                            CCU_TIME: Datas.CCU_TIME,

                            CSTATUS: 1,
                            CAREA_C: 0

                        })

                    }

                }
            }).finally(() => {
                //this.form.CTGZ_FILE_PATH = `//192.168.8.8/work/${val.trim()}/TGZ/${val.trim()}.tgz`;
            })

        },

        showLog(row){
            GetGEParamsChangeLog({paramId: row.CID}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.logTable = res.data.Datas
                    this.showLogTable = true
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        useLog(row){
            GetGEParamsUseLog({paramId: row.CID}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.useTable = res.data.Datas
                    this.useLogTable = true
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 工序下拉框
        GetItemFn: debounce(function (val) {
            GetItem({ condition: val }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemData = res.data.Datas
                } else {
                    this.$message.error(res.data.Content || '获取料号下拉框失败')
                }
            })
        }, 300),

        submitForm() {

            Save(this.form).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.getAll()
                    this.showEdit = false
                } else {
                    this.$message.error(res.data.Content)
            }
            })

        },
        resetEvent() {
            this.showEdit = false
        },

        changeTopLayer() {
            this.form.CTOP_ALIGNMENT_LAYER = this.form.CTOP_LAYER
            this.form.CBOT_ALIGNMENT_LAYER = this.form.CTOP_LAYER
        },

        changeBotLayer() {
            //this.form.CBOT_ALIGNMENT_LAYER = this.form.CBOT_LAYER
        },

        changeTopAlignLayer() {
            this.form.CTOP_LAYER = this.form.CTOP_ALIGNMENT_LAYER
            this.form.CBOT_ALIGNMENT_LAYER = this.form.CTOP_ALIGNMENT_LAYER
        },

        changeBotAlignLayer() {
            //this.form.CBOT_LAYER = this.form.CBOT_ALIGNMENT_LAYER
            this.form.CTOP_LAYER = this.form.CBOT_ALIGNMENT_LAYER
            this.form.CTOP_ALIGNMENT_LAYER = this.form.CBOT_ALIGNMENT_LAYER
        },

        DelBtn(row) {
            this.$confirm('是否删除该条数据?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                DeleteApplyFormDetail({ Id: row.CID }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.getAll()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })

            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },

        // 列表数据
        getAll() {
            let params = {
                condition: this.keywords,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
            }
            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        openControl(){

            GetMachineModels().then(res => {
                if (res.code == 200 && res.data.Success) {
                    if(res.data.Datas.download == 1){
                        this.modelList.push("远程下发")
                    }

                    if(res.data.Datas.upload == 1){
                        this.modelList.push("远程上传")
                    }

                    this.showControl = true
                } else {
                    this.$message.error(res.data.Content)
                }
            })

            
        },

        changeModal(){
            console.log("多选框值",this.modelList)
            let dValue = this.modelList.includes("远程下发") ? 1 : 0
            let uValue = this.modelList.includes("远程上传") ? 1 : 0

            SetMachineModels({
                download : dValue,
                upload: uValue
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.showControl = false
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        exportAllDataEvent() {
            let params = {
                condition: this.keywords,
                status: this.status,
                thickness: this.thickness,
                pageIndex: 1,
                pageSize: this.pageParams.totalResult,

            }
            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.$refs.xTable3.exportData({
                        filename: '图电参数',
                        type: 'xlsx',
                        isHeader: true,
                        isFooter: true,
                        data: res.data.Datas
                    })
                }
            })

        },

        //查询
        onSubmit() {
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 10
            this.getAll()
        },
        //重置
        reset() {
            this.keywords = "";
            this.status = "0";
            this.thickness = "0";
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 10
            this.getAll()
        },



        //编辑
        edit(row) {
            this.showEdit = true
            this.title = '编辑'
            this.form = JSON.parse(JSON.stringify(row))
            this.GetListByDataSetIdFn()
            this.form.isUpdate = true
        },

        //新增或编辑弹窗关闭
        close() {
            this.showEdit = false
        },
        //新增或编辑弹窗关闭
        cancel() {
            this.showEdit = false
        },


        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage
            this.pageParams.pageSize = val.pageSize
            this.getAll();
        },


        getTime(date) {
            if (date == null) {
                return;
            }
            var dateString = new Date(date);
            // 注意js里面的getMonth是从0开始的
            let Y = dateString.getFullYear()
            let M = (dateString.getMonth() + 1) < 10 ? '0' + (dateString.getMonth() + 1) : (dateString.getMonth() + 1)
            let D = dateString.getDate() < 10 ? '0' + dateString.getDate() : dateString.getDate()
            let H = dateString.getHours() < 10 ? '0' + dateString.getHours() : dateString.getHours()
            let Min = dateString.getMinutes() < 10 ? '0' + dateString.getMinutes() : dateString.getMinutes()
            let S = dateString.getSeconds() < 10 ? '0' + dateString.getSeconds() : dateString.getSeconds()
            let FormattedDateTime =
                Y +
                "-" +
                M +
                "-" +
                D +
                " "
            return FormattedDateTime;
        },
    }
}
</script>
<style lang="scss">
.GEParamsConfigs {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);

    .vxe-table--body-wrapper {
        height: calc(100vh - 270px);
    }

    //   .box {
    //     height: calc(100vh - 110px);
    //   overflow-y: auto !important;		  //溢出滚动
    // }
    .el-form-item {
        margin: 0;
    }
}
</style>