<template lang="">
    <div class="BTMeasureParam">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                   <el-button 
                    type="primary" 
                    size="small" 
                    icon="el-icon-plus" 
                    @click="addProject"
                >新增</el-button>   
            </template>
<template #tools>
                <!-- <span style="color: #333; font-size: 14px">是否有配方</span>
                <el-select 
                    v-model="status" 
                    placeholder="请选择"
                     style="width: 140px; margin: 0 10px" 
                    size="small"
                    clearable
                >
                    <el-option label="全部" value="0"></el-option>
                    <el-option label="是" value="1"></el-option>
                    <el-option label="否" value="2"></el-option>
                </el-select> -->

                 <!-- <span style="color: #333; font-size: 14px">料号</span> -->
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
                <!-- <el-input 
                    style="width: 180px; margin: 0 10px" 
                    size="small"
                    clearable
                    v-model="thickness"  
                    placeholder="通过板厚查询"
                    @keyup.enter.native="onSubmit"
                /> -->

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
    <vxe-column field="CITEM_NO" title="料号" width="150" fixed="left"></vxe-column>
    <vxe-column field="CPART_NUM" title="制造部件号" width="160" fixed="left"></vxe-column>
    <!-- <vxe-column field="CPROCESS_NAME" title="停留工艺" width="150"></vxe-column>   -->
    <vxe-column field="CPROCESS" title="工序" >
        <template #default="{ row }">
                    <span v-if="row.CPROCESS == 'WCXL'">外层线路</span>
                    <span v-else>内层线路</span>
                </template>
    </vxe-column>
    <vxe-column field="CDATETIME_MODIFIED" title="更新时间" ></vxe-column>
    <vxe-column field="CDISPLAY_NAME" title="维护人员" ></vxe-column>

    <vxe-column field="CLAYER_NAME" title="层别" ></vxe-column>
    

    <vxe-column field="address" fixed="right" width="240" title="操作">
        <template #default="{ row }">
                    <el-button type="success" plain size="mini" @click="" icon="el-icon-tickets">测量项目详情</el-button>
                    <el-button type="primary"  size="mini" @click="edit(row)" icon="el-icon-edit">更新</el-button>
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
<vxe-modal v-model="showEdit" width="920" height="620" @close="close('form')" show-footer>
    <template #title>
                <span>{{title}}</span>
            </template>

    <template #default>
                <div class="box">

                    <vxe-form 
                        :data="form" 
                        :rules="rules"  
                        ref="form" 
                        title-align="right"
                        @submit="submitForm"
                        @reset="showEdit = false "

                        >

                        <vxe-form-item field="工单号" title="工单号" :span="6" :item-render="{}" :title-width="60" >
                            <template #default="params">
                                  <el-input
                                    style="width:100%"
                                    clearable
                                    v-model="params.data.CMO"
                                    :disabled = "title =='编辑参数维护'"
                                    size="small"
                                    @keyup.enter.native="enterMo"
                                >
                                </el-input>
                            </template>
    </vxe-form-item>

                        <vxe-form-item field="CITEM_NO" title="料号" :span="8" :item-render="{}" :title-width="60" >
                            <template #default="params">
                                  <el-select
                                    style="width:100%"
                                    filterable
                                    :filter-method="GetItemFn"
                                    @focus="GetItemFn('')"
                                    clearable
                                    v-model="params.data.CITEM_NO"
                                    :disabled = "title =='编辑参数维护'"
                                    size="small"
                                    @change=""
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
    <vxe-form-item field="CPART_NUM" title="制造部件号" :span="10" :item-render="{}" :title-width="100">
        <template #default="params">
                                    <el-select
                                        style="width:100%"
                                        filterable
                                        :filter-method="GetListByDataSetIdFn"
                                        @focus="GetListByDataSetIdFn('')"
                                        v-model="params.data.CPART_NUM"
                                        :disabled = "title =='编辑参数维护'"
                                        size="small"
                                        @change="(value) => changePart(value)"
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
    </vxe-form-item>
    <vxe-form-item field="CPROCESS" title="工序" :span="10" :item-render="{}" :title-width="60">
        <template #default="params">
                                 <el-select
                                        style="width:100%"
                                        filterable
                                        v-model="params.data.CPROCESS"
                                        size="small"
                                        :disabled = "title =='编辑参数维护'"
                                        @change="(value) => changeProcess(value)"
                                    >
                                        <el-option
                                            v-for="item in processOptions"
                                            :key="item.value"
                                            :label="item.label"
                                            :value="item.value"
                                        >
                                        </el-option>
                                    </el-select>
                            </template>
    </vxe-form-item>
    <vxe-form-item field="CLAYER_NAME" title="层别" :span="10" :item-render="{}" :title-width="60">
        <template #default="params">
                                 <el-select
                                        style="width:100%"
                                        filterable
                                        v-model="params.data.CLAYER_NAME"
                                        size="small"
                                        :disabled = "title =='编辑参数维护'"
                                    >
                                        <el-option
                                            v-for="item in layerOptions"
                                            :key="item"
                                            :label="item"
                                            :value="item"
                                        >
                                        </el-option>
                                    </el-select>
                            </template>
    </vxe-form-item>

    <vxe-form-item field="CBUTTON" title="" :span="4" :item-render="{}">
        <template #default="params">
                <el-button size="small" style="width:100%" type="primary" @click="() => {params.data.CSUB_PARAM_TABLE.push({})}"
                icon="el-icon-plus">新增项目</el-button>
        </template>
    </vxe-form-item>

    <vxe-form-item field="CSUB_PARAM_TABLE" title="" :span="24" :item-render="{}">
        <template #default="{ data }">
            <div style="height:180px">
                <el-table
            show-overflow
            keep-source
            resizable
            border
            :row-config="{isHover: true, isCurrent:true}"
            :data="data.CSUB_PARAM_TABLE"
            >
            <!-- <el-table-column type="seq" label="序号" width="80" fixed="left"></el-table-column> -->
            <el-table-column field="CMEASURE_ITEM_NAME" label="测量项目" fixed="left" align="center">
                <template #default="{ row }">
                    <el-input size="mini" v-model="row.CMEASURE_ITEM_NAME"></el-input>
                </template>
            </el-table-column>  
            <el-table-column field="CMEASURE_TYPE" label="测量类型" width="160" align="center">
                <template #default="{ row, column, $index }">
                    <el-select size="mini" v-model="row.CMEASURE_TYPE" filterable @change="() => changeRowType(row, $index)">
                        <el-option v-for="item in typeOptions"
                        :key="item" :value="item" :label="item"></el-option>
                    </el-select>
                </template>
            </el-table-column> 
            <el-table-column field="CDATA_TYPE" label="数据类型" width="120" align="center">
                <template #default="{ row }">
                    <!-- <el-input size="mini" v-model="row.CDATA_TYPE"></el-input> -->
                    <el-select size="mini" v-model="row.CDATA_TYPE" filterable>
                        <el-option v-for="item in row.rowTypeOptions"
                        :key="item" :value="item" :label="item"></el-option>
                    </el-select>
                </template>
            </el-table-column> 
            <el-table-column field="CSTAND_VALUE" label="标准值" width="140" align="center">
                <template #default="{ row }">
                    <el-input-number style="width:100%" size="mini" v-model="row.CSTAND_VALUE" controls-position="right"></el-input-number>
                </template>
            </el-table-column>  
            <el-table-column field="CMAX_VALUE" label="最大值" width="140" align="center">
                <template #default="{ row }">
                    <el-input-number style="width:100%" size="mini" v-model="row.CMAX_VALUE" controls-position="right"></el-input-number>
                </template>
            </el-table-column> 
            <el-table-column field="CMIN_VALUE" label="最小值" width="140" align="center">
                <template #default="{ row }">
                    <el-input-number style="width:100%" size="mini" v-model="row.CMIN_VALUE" controls-position="right"></el-input-number>
                </template>
            </el-table-column> 

            <el-table-column field="address" fixed="right" width="60" label="操作" align="center">
                <template  slot-scope="scope">
                    <el-button type="danger" icon="el-icon-delete" circle plain size="mini"
                    @click="() => delRow(scope.$index)"
                    ></el-button>
                </template>
        </el-table-column>
        </el-table>
            </div>
        
        </template>
    </vxe-form-item>

    

    </vxe-form>
        
    </div>

    </template>

    <template #footer>
        <div style="text-align: right; margin-top: 10px; margin-right: 20px">
            <el-button @click="() => {showEdit = false}" size="small">取消</el-button>
            <el-button @click="submitForm" size="small" type="primary"> 提交</el-button>
        </div>
      </template>
</vxe-modal>



</div>
</template>
<script>
import {
    getAll,
    DeleteApplyFormDetail,
    GetLDLParamByItemNo,
    GetItem,
    GetListByDataSetId,
    SaveBTParams,
    GetBTParamsDtl,
    UpdateBTParams,
    ScanMo,
    SelectNC
} from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';
export default {
    name: 'BTMeasureParam',
    components: {
    },
    data() {
        return {
            loading: true,//表格加载中
            tableData: [],//表格数据
            keywords: '',//搜索框
            showEdit: false,//新增或编辑弹窗

            historyData: {},

            rules: {
                CITEM_NO: [
                    { required: true, message: '请输入料号', trigger: 'blur' },
                ],
                CPART_NUM: [
                    { required: true, message: '请输入制造部件号', trigger: 'blur' },
                ],
                CPROCESS: [
                    { required: true, message: '请输入工序名称', trigger: 'blur' },
                ],
                CLAYER_NAME: [
                    { required: true, message: '请输入层别', trigger: 'blur' },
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
            options1: [],

            currentCID:0,

            processOptions:[{
                value:"NCXL",
                label:"内层线路"
            },{
                value:"WCXL",
                label:"外层线路"
            }],

            layerOptions:[],
            typeOptions:[
                "上下线宽测量",
                "上线宽测量",
                "下线宽测量",
                "单线宽测量",
                "13线宽测量",
                "24线宽测量",
                "圆孔测量",
                "手动距离测量",
                "框选圆测量",
                "框选圆环测量",
                "圆心到圆心测量",
                "圆心到线测量"
            ]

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
                CPROCESS: '',
                CLAYER_NAME: "",
                CSUB_PARAM_TABLE:[]
            }
            this.showEdit = true
            this.title = '新增参数维护'
        },

        delRow(index){
            this.form.CSUB_PARAM_TABLE.splice(index, 1)
        },

        changeProcess(value){
            if (value == "WCXL"){
                this.layerOptions = ["全部"]
                this.form.CLAYER_NAME = "全部"
                this.form.CSUB_PARAM_TABLE=[]
            }else{
                if(!this.form.CPART_NUM){
                    this.$message.warning("请先选择制造部件号")
                    this.form.CPROCESS = ""
                    this.form.CLAYER_NAME = ""
                    this.layerOptions = []
                    return
                }

                this.form.CSUB_PARAM_TABLE=[]

                SelectNC({mfgPart: this.form.CPART_NUM}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    let r = res.data.Datas

                    this.layerOptions = r.layerList

                    this.form.CLAYER_NAME = ""

                this.form.CSUB_PARAM_TABLE.push({
                    CMEASURE_ITEM_NAME : "线宽",
                    CMEASURE_TYPE: "手动距离测量",
                    CDATA_TYPE : "距离",
                    rowTypeOptions:["距离"],
                    CSTAND_VALUE : r.lineWidth,
                    CMAX_VALUE : (r.lineWidth*1.15).toFixed(3),
                    CMIN_VALUE : (r.lineWidth*0.85).toFixed(3),
                })

                this.form.CSUB_PARAM_TABLE.push({
                    CMEASURE_ITEM_NAME : "线距",
                    CMEASURE_TYPE: "手动距离测量",
                    CDATA_TYPE : "距离",
                    rowTypeOptions:["距离"],
                    CSTAND_VALUE : r.lineSpace,
                    CMAX_VALUE : (r.lineSpace*1.15).toFixed(3),
                    CMIN_VALUE : (r.lineSpace*0.85).toFixed(3),
                })

                } else {
                    this.$message.error(res.data.Content || '获取制造部件号下拉框失败')
                }
            })
            }
        },

        splitAfterUnderscore(str) {
            // 找到第一个_的位置
            const underscoreIndex = str.indexOf('_');
  
            // 如果没有找到_，返回空数组
            if (underscoreIndex === -1) {
                return ["全部"];
            }
  
            // 获取_后的子字符串
            const afterUnderscore = str.substring(underscoreIndex + 1);
  
            // 如果_后没有内容，返回空数组
            if (!afterUnderscore) {
                return ["全部"];
            }
  
            // 根据/分组并过滤空字符串
            return afterUnderscore.split('/').filter(part => part.length > 0);
            },

        changePart(value){
            this.layerOptions = this.splitAfterUnderscore(value)
            this.form.CLAYER_NAME = ""
        },

        GetListByDataSetIdFn: debounce(function (val) {
            let data = {
                "Id": 219578373607494,
                "Parameter": {
                    "number": 100,
                    "condition": val.trim(),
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

        enterMo(){
            ScanMo({woNumber : this.form.CMO}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    let r = res.data.Datas
                    this.form.CITEM_NO = r.itemNo
                    this.form.CPART_NUM = r.partNo
                } else {
                    this.$message.error(res.data.Content || '获取数据失败')
                }
            })
        },

        GetLDLParamByItemNoFn(val) {
            let params = {
                itemNo: val.trim()
            }
            GetLDLParamByItemNo(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    if (res.data.Datas) {
                        let { Datas } = res.data
                        let dir = "work"
                        if (Datas.CTYPE != undefined && Datas.CTYPE && Datas.CTYPE.includes("Sample")) {
                            dir = "sample"
                        }

                        this.form = Object.assign({}, {
                            "CITEM_NO": Datas.CITEM_NO,
                            "CPART_NUM": Datas.CPART_NUM,
                            "CBOARD_LENGTH": Datas.CPANEL_LEN,
                            "CBOARD_WIDTH": Datas.CPANEL_WID,
                            "CBOARD_THICKNESS": Datas.CTHICKNESS,
                            "CCOPPER_THICKNESS": Datas.CCOPPER,
                            "CCONTAINS_COPPER": Datas.CIS_COPPER,
                            "CPROCESS_NO": Datas.CPROCESS_NO,
                            "CPROCESS_NAME": Datas.CPROCESS_NAME,
                            CSTATUS: 1,
                            CDATETIME_CREATED: new Date(),
                            CUSER_CREATED: '',
                            CEXPANSION_X: 0,
                            CEXPANSION_Y: 0,
                            CTOP_LAYER: '',
                            CBOT_LAYER: '',
                            CTOP_ALIGNMENT_LAYER: '',
                            CBOT_ALIGNMENT_LAYER: '',
                            CTGZ_FILE_PATH: `//192.168.8.8/${dir.trim()}/${val.trim()}/TGZ/${val.trim()}.tgz`,

                            CDRY_FILM_NAME: "百利合"
                        })

                    }

                }
            }).finally(() => {
                //this.form.CTGZ_FILE_PATH = `//192.168.8.8/work/${val.trim()}/TGZ/${val.trim()}.tgz`;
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

            //检查数据
            if (!this.form.CITEM_NO){
                this.$message.warning("请先选择料号")
                return
            }

            if (!this.form.CPART_NUM){
                this.$message.warning("请先选择制造部件号")
                return
            }

            if (!this.form.CPROCESS){
                this.$message.warning("请先选择工序")
                return
            }

            if (!this.form.CLAYER_NAME){
                this.$message.warning("请先选择层别")
                return
            }

            if (this.form.CSUB_PARAM_TABLE.length == 0){
                this.$message.warning("未添加测量项目")
                return
            }

            if (this.form.CSUB_PARAM_TABLE.find(a => !a.CMEASURE_ITEM_NAME 
            || !a.CMEASURE_TYPE || !a.CSTAND_VALUE || !a.CMAX_VALUE || !a.CMIN_VALUE)){
                this.$message.warning("测量项目信息不完整")
                return
            }

            if (this.title == '新增参数维护'){
                let data = {
                "itemNo" : this.form.CITEM_NO,
                "partNo" : this.form.CPART_NUM,
                "process" : this.form.CPROCESS,
                "layerName" : this.form.CLAYER_NAME,
                "subItems" : this.form.CSUB_PARAM_TABLE.map(a => {
                    return{
                        "measureName" : a.CMEASURE_ITEM_NAME,
                        "measureType" : a.CMEASURE_TYPE,
                        "dataType" : a.CDATA_TYPE,
                        "standValue" : a.CSTAND_VALUE,
                        "maxValue" : a.CMAX_VALUE,
                        "minValue" : a.CMIN_VALUE
                    }
                })
            }

            SaveBTParams(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.showEdit = false
                    this.onSubmit()
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            }else if(this.title == '编辑参数维护'){
                let data = {
                "mainId" : this.currentCID,
                "itemNo" : this.form.CITEM_NO,
                "partNo" : this.form.CPART_NUM,
                "process" : this.form.CPROCESS,
                "layerName" : this.form.CLAYER_NAME,
                "subItems" : this.form.CSUB_PARAM_TABLE.map(a => {
                    return{
                        "measureName" : a.CMEASURE_ITEM_NAME,
                        "measureType" : a.CMEASURE_TYPE,
                        "dataType" : a.CDATA_TYPE,
                        "standValue" : a.CSTAND_VALUE,
                        "maxValue" : a.CMAX_VALUE,
                        "minValue" : a.CMIN_VALUE
                    }
                })
            }

            UpdateBTParams(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.showEdit = false
                    this.onSubmit()
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            }

            

        },

        changeRowType(row, index){

            if (row.CMEASURE_TYPE == "上下线宽测量"){
                row.rowTypeOptions=["上线宽","下线宽"]
                this.$set(this.form.CSUB_PARAM_TABLE[index], 'CDATA_TYPE', '');
            }else{
                row.rowTypeOptions=["距离"]
                this.$set(this.form.CSUB_PARAM_TABLE[index], 'CDATA_TYPE', '距离');
            }

            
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
                process: "",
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
                        filename: 'LDI参数预制',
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
            
            GetBTParamsDtl({mainId: row.CID}).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.form = {
                    CITEM_NO: row.CITEM_NO,
                    CPART_NUM: row.CPART_NUM,
                    CPROCESS: row.CPROCESS,
                    CLAYER_NAME: row.CLAYER_NAME,
                    CSUB_PARAM_TABLE:res.data.Datas
                }

            this.currentCID = row.CID
            this.showEdit = true
            this.title = '编辑参数维护'
                } else {
                    this.$message.error(res.data.Content)
                }
            })

            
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
.BTMeasureParam {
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