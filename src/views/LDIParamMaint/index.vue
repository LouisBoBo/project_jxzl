<template lang="">
    <div class="LDIParamMaint">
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

                 <span style="color: #333; font-size: 14px">料号</span>
                <el-input 
                    style="width: 180px; margin: 0 10px" 
                    size="small"
                    v-model="keywords"  
                    clearable
                    placeholder="通过料号查询"
                    @keyup.enter.native="onSubmit"
                />

                <span style="color: #333; font-size: 14px">板厚</span>
                 <el-input-number 
                        v-model="thickness" 
                        style="width: 160px; margin: 0 10px" 
                        size="small"
                        controls-position="right"
                        :min="0" 
                  >
                </el-input-number>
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
        <vxe-table
            ref="xTable3"
            border align="center"
            show-overflow
            keep-source
            :loading="loading"
            resizable
            :row-config="{isHover: true, isCurrent:true}"CPROCESS_NAME
            :data="tableData"
            >
            <vxe-column type="seq" title="序号" width="80" fixed="left"></vxe-column>
            <vxe-column field="CITEM_NO" title="料号" width="150" fixed="left"></vxe-column>  
            <vxe-column field="CPART_NUM" title="制造部件号" width="150" fixed="left"></vxe-column>  
            <vxe-column field="CAB" title="AB板" width="80"></vxe-column>  
            <vxe-column field="CSTATUS" title="是否有配方" width="150">
                <template #default="{ row }">
                    <span v-if="row.CSTATUS == 1">是</span>
                    <span v-else>否</span>
                </template>
            </vxe-column>  
            <vxe-column field="CDATETIME_CREATED" title="更新时间" width="150"></vxe-column>  
            <vxe-column field="CUSER_CREATED" title="维护人" width="150"></vxe-column>  
            <vxe-column field="CBOARD_LENGTH" title="板长" width="150"></vxe-column>  
            <vxe-column field="CBOARD_WIDTH" title="板宽" width="150"></vxe-column>  
            <vxe-column field="CBOARD_THICKNESS" title="板厚" width="150"></vxe-column>  
            <vxe-column field="CCOPPER_THICKNESS" title="板材铜厚" width="150"></vxe-column>  
            <vxe-column field="CCONTAINS_COPPER" title="是否含铜" width="150"></vxe-column>  
            <vxe-column field="CEXPANSION_X" title="涨缩系数X" width="150"></vxe-column>  
            <vxe-column field="CEXPANSION_Y" title="涨缩系数Y" width="150"></vxe-column>  

            <vxe-column field="CTOP_LAYER" title="top层" width="150"></vxe-column>  
            <vxe-column field="CBOT_LAYER" title="bot层" width="150"></vxe-column>  
            <vxe-column field="CTOP_ALIGNMENT_LAYER" title="top对位层" width="150"></vxe-column>  
            <vxe-column field="CBOT_ALIGNMENT_LAYER" title="bot对位层" width="150"></vxe-column>  
            <vxe-column field="CTGZ_FILE_PATH" title="TGZ文件地址" width="150"></vxe-column>  
            <vxe-column field="CDRY_FILM_NAME" title="干膜名称" width="150"></vxe-column>  

            <vxe-column field="address" fixed="right" width="140" title="操作">
                <template #default="{ row }">
                    <el-button type="text"  @click="edit(row)">去更新</el-button>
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
        <vxe-modal v-model="showEdit" width="1000" @close="close('form')" >
            <template #title>
                <span>{{title}}</span>
            </template>

            <template #default>
                <div class="box">

                    <vxe-form 
                        :data="form" 
                        :rules="rules"  
                        title-width="120"  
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
                                    :disabled = "title =='编辑参数维护'"
                                    size="small"
                                    @change="GetLDLParamByItemNoAndABFn"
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
                        <vxe-form-item field="CPART_NUM" title="制造部件号" :span="8" :item-render="{}">
                               <template #default="params">
                                    <el-select
                                        style="width:100%"
                                        filterable
                                        clearable
                                        :filter-method="GetListByDataSetIdFn"
                                        @focus="GetListByDataSetIdFn('')"
                                        v-model="params.data.CPART_NUM"
                                        size="small"
                                        @change="changePartNum"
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
<!-- 
                        <vxe-form-item field="CSTATUS" title="是否有配方：" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <el-select v-model="data.CSTATUS" placeholder="请选择" size="small" style="width: 100%;">
                                    <el-option label="全部" :value="0"></el-option>
                                    <el-option label="是" :value="1"></el-option>
                                    <el-option label="否" :value="2"></el-option>
                                </el-select>
                            </template>
                        </vxe-form-item> -->
                        <!-- <vxe-form-item field="CDATETIME_CREATED" title="更新时间：" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CDATETIME_CREATED" placeholder="更新时间" type="date"></vxe-input>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CUSER_CREATED" title="维护人：" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CUSER_CREATED" placeholder="维护人" ></vxe-input>
                            </template>
                        </vxe-form-item> -->
                        <vxe-form-item field="CBOARD_LENGTH" title="板长" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                 <el-input-number 
                                        style="width:100%"
                                        v-model="data.CBOARD_LENGTH" 
                                        placeholder="板长" 
                                        size="small"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CBOARD_WIDTH" title="板宽" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                 <el-input-number 
                                        style="width:100%"
                                        v-model="data.CBOARD_WIDTH" 
                                        placeholder="板宽"
                                        size="small"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CBOARD_THICKNESS" title="板厚" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                  <el-input-number 
                                        style="width:100%"
                                        v-model="data.CBOARD_THICKNESS" 
                                        placeholder="板厚"
                                        size="small"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CCOPPER_THICKNESS" title="板材铜厚" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                 <el-input 
                                        v-model="data.CCOPPER_THICKNESS" placeholder="板材铜厚"
                                        size="small"
                                >
                                </el-input>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CCONTAINS_COPPER" title="是否含铜" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CCONTAINS_COPPER" placeholder="是否含铜" ></vxe-input>
                            </template>
                        </vxe-form-item>

                          <vxe-form-item field="CDRY_FILM_NAME" title="干膜名称" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CDRY_FILM_NAME" placeholder="干膜名称" ></vxe-input>
                            </template>
                        </vxe-form-item>


                        <vxe-form-item field="CEXPANSION_X" title="涨缩系数X" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <el-input-number 
                                        style="width:100%"
                                        v-model="data.CEXPANSION_X" 
                                        placeholder="涨缩系数X" 
                                        size="small"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
                          </vxe-form-item>
                        <vxe-form-item field="CEXPANSION_Y" title="涨缩系数Y" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                 <el-input-number 
                                        style="width:100%"
                                        v-model="data.CEXPANSION_Y" 
                                        placeholder="涨缩系数Y" 
                                        size="small"
                                        controls-position="right"
                                        :min="0" 
                                >
                                </el-input-number>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CTOP_LAYER" title="top层" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CTOP_LAYER" placeholder="top层" @input="changeTopLayer"></vxe-input>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CBOT_LAYER" title="bot层" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CBOT_LAYER" placeholder="bot层" @input="changeBotLayer"></vxe-input>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CTOP_ALIGNMENT_LAYER" title="top对位层" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CTOP_ALIGNMENT_LAYER" placeholder="top对位层" @input="changeTopAlignLayer"></vxe-input>
                            </template>
                        </vxe-form-item>
                        <vxe-form-item field="CBOT_ALIGNMENT_LAYER" title="bot对位层" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CBOT_ALIGNMENT_LAYER" placeholder="bot对位层" @input="changeBotAlignLayer"></vxe-input>
                            </template>
                        </vxe-form-item>

                        <vxe-form-item field="CAB" title="AB板" :span="8" :item-render="{}">
                            <template #default="{ data }">
                                <el-select 
                                   v-model="data.CAB" 
                                   placeholder="请选择" 
                                   size="small" 
                                   style="width: 100%;"
                                   @change="GetLDLParamByItemNoAndABFn">
                                    <el-option label="A" value='A'></el-option>
                                    <el-option label="B" value='B'></el-option>
                                </el-select>
                            </template>
                        </vxe-form-item>

                        <vxe-form-item field="CTGZ_FILE_PATH" title="TGZ文件地址" :span="24" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input  size="medium" v-model="data.CTGZ_FILE_PATH" placeholder="TGZ文件地址" ></vxe-input>
                            </template>
                         </vxe-form-item> 
                          <vxe-form-item  :span="24" :item-render="{}" align="right">
                            <template #default >
                               <vxe-button type="submit" status="primary" content="提交"></vxe-button>
                                <vxe-button type="reset" content="取消"></vxe-button>
                            </template>
                         </vxe-form-item> 

                    </vxe-form>
           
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
    GetLDLParamByItemNoAndAB,
    GetItem,
    SaveLDLParam,
    GetListByDataSetId,
    CheckExpansionHistory,
    GetAB
   } from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';
export default {
    name: 'LDIParamMaint',
    components: {
    },
    data() {
        return {
            loading: true,//表格加载中
            tableData: [],//表格数据
            keywords: '',//搜索框
            showEdit: false,//新增或编辑弹窗

            historyData:{},

            rules: {
                CITEM_NO: [
                    { required: true, message: '请输入料号', trigger: 'blur' }, 
                ],
                CPART_NUM: [
                    { required: true, message: '请输入制造部件号', trigger: 'blur' }, 
                ],
                CDRY_FILM_NAME: [
                    { required: true, message: '请输入干膜名称', trigger: 'blur' },
                ],
               
                CBOARD_LENGTH: [
                    { required: true, message: '请输入板长', trigger: 'blur' },
                    {
                        validator ({ itemValue }) {
                            if (Number(itemValue) == 0 ) {
                                return new Error('板长不能为0')
                            }
                        }
                    } 
                ],
                CBOARD_WIDTH: [
                    { required: true, message: '请输入板宽', trigger: 'blur' }, 
                    {
                        validator ({ itemValue }) {
                            if (Number(itemValue) == 0 ) {
                                return new Error('板宽不能为0')
                            }
                        }
                    }
                ],
                CBOARD_THICKNESS: [
                    { required: true, message: '请输入板厚', trigger: 'blur' },
                    {
                        validator ({ itemValue }) {
                            if (Number(itemValue) == 0 ) {
                                return new Error('板厚不能为0')
                            }
                        }
                    }
                ],
                CCOPPER_THICKNESS: [
                    { required: true, message: '请输入板材铜厚', trigger: 'blur' }, 
                    
                ],
                CCONTAINS_COPPER: [
                    { required: true, message: '请输入是否含铜', trigger: 'blur' },
                ],
                CEXPANSION_X: [
                    { required: true, message: '请输入涨缩系数X', trigger: 'blur' },
                    {
                        validator ({ itemValue }) {
                            if (Number(itemValue) == 0 ) {
                                return new Error('涨缩系数X不能为0')
                            }
                        }
                    }
                ],
                CEXPANSION_Y: [
                    { required: true, message: '请输入涨缩系数Y', trigger: 'blur' }, 
                     {
                        validator ({ itemValue }) {
                            if (Number(itemValue) == 0 ) {
                                return new Error('涨缩系数Y不能为0')
                            }
                        }
                    }
                ],
                CTOP_LAYER: [
                    { required: true, message: '请输入top层', trigger: 'blur' }, 
                ],
                CBOT_LAYER: [
                    { required: true, message: '请输入bot层', trigger: 'blur' }, 
                ],
                CTOP_ALIGNMENT_LAYER: [
                    { required: true, message: '请输入top对位层', trigger: 'blur' },
                ],
                CTGZ_FILE_PATH: [
                    { required: true, message: '请输入TGZ文件地址', trigger: 'blur' }, 
                ],
                CBOT_ALIGNMENT_LAYER:[
                    { required: true, message: '请输入bot对位层', trigger: 'blur' }, 
                ],
                CAB:[
                    { required: true, message: '请选择AB', trigger: 'blur' }, 
                ]
            },
            pageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            },
            form: {
              
            },
            bool: 0,
            status:'0', //是否有配方
            thickness:0, //板厚

            itemData:[], //料号下拉框
            title:'',
            options1:[],


         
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

        addProject(){
            this.form = {
                CITEM_NO:'',
                CPART_NUM:'',
                CPROCESS_NAME:'',
                CSTATUS:1,
                CDATETIME_CREATED:new Date(),
                CUSER_CREATED:'',
                CBOARD_LENGTH:0,
                CBOARD_WIDTH:0,
                CBOARD_THICKNESS:0,
                CCOPPER_THICKNESS:'',
                CCONTAINS_COPPER:'',
                CEXPANSION_X:0,
                CEXPANSION_Y:0,
                CTOP_LAYER:'',
                CBOT_LAYER:'',
                CTOP_ALIGNMENT_LAYER:'',
                CBOT_ALIGNMENT_LAYER:'',
                CTGZ_FILE_PATH:`//192.168.8.8/work//TGZ/.tgz`,
                CAB:""
            }
            this.showEdit = true
            this.title = '新增参数维护'
        },

        GetListByDataSetIdFn: debounce(function(val) {
            let data = {
                "Id": 219578373607494,
                "Parameter": {
                  "number":100,
                  "condition":val.trim(),
                }
            }
            GetListByDataSetId(data).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.options1 = res.data.Datas || []
                }else{
                    this.$message.error(res.data.Content || '获取制造部件号下拉框失败')
                }
            })
        }, 300),

        changePartNum(value){
            GetAB({partNum: value}).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.form.CAB = res.data.Datas || "A"
                }else{
                    this.$message.error(res.data.Content)
                }
            })
        },

        // GetLDLParamByItemNoFn(val){
        //     let params = {
        //         itemNo:val.trim()
        //     } 
        //     GetLDLParamByItemNo(params).then(res=>{
        //         if (res.code == 200 && res.data.Success) {
        //             if (res.data.Datas) {
        //                 let { Datas } = res.data
        //                 let dir = "work"
        //                 if (Datas.CTYPE != undefined && Datas.CTYPE && Datas.CTYPE.includes("Sample")){
        //                     dir = "sample"
        //                 }

        //                 this.form = Object.assign({}, {
        //                     "CITEM_NO": Datas.CITEM_NO,
        //                     "CPART_NUM": Datas.CPART_NUM,
        //                     "CBOARD_LENGTH": Datas.CPANEL_LEN,
        //                     "CBOARD_WIDTH":Datas.CPANEL_WID,
        //                     "CBOARD_THICKNESS": Datas.CTHICKNESS,
        //                     "CCOPPER_THICKNESS": Datas.CCOPPER,
        //                     "CCONTAINS_COPPER": Datas.CIS_COPPER,
        //                     "CPROCESS_NO": Datas.CPROCESS_NO,
        //                     "CPROCESS_NAME": Datas.CPROCESS_NAME,
        //                     CSTATUS:1,
        //                     CDATETIME_CREATED:new Date(),
        //                     CUSER_CREATED:'',
        //                     CEXPANSION_X:0,
        //                     CEXPANSION_Y:0,
        //                     CTOP_LAYER:'',
        //                     CBOT_LAYER:'',
        //                     CTOP_ALIGNMENT_LAYER:'',
        //                     CBOT_ALIGNMENT_LAYER:'',
        //                     CTGZ_FILE_PATH: `//192.168.8.8/${dir.trim()}/${val.trim()}/TGZ/${val.trim()}.tgz`,

        //                     CDRY_FILM_NAME:"百利合"
        //                 })
                       
        //             }
                    
        //         } 
        //     }).finally(()=>{
        //         //this.form.CTGZ_FILE_PATH = `//192.168.8.8/work/${val.trim()}/TGZ/${val.trim()}.tgz`;
        //     })
        // },

        
        GetLDLParamByItemNoAndABFn(val){
            const itemNo = this.form.CITEM_NO?.trim();
            const ab = this.form.CAB || 'A'; 
            let params = {
                itemNo:itemNo,
                aOrb:ab
            }
            GetLDLParamByItemNoAndAB(params).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    if (res.data.Datas) {
                        let { Datas } = res.data
                        let dir = "work"
                        if (Datas.CTYPE != undefined && Datas.CTYPE && Datas.CTYPE.includes("Sample")){
                            dir = "sample"
                        }

                        this.form = Object.assign({}, {
                            "CITEM_NO": Datas.CITEM_NO,
                            "CPART_NUM": Datas.CPART_NUM,
                            "CBOARD_LENGTH": Datas.CPANEL_LEN,
                            "CBOARD_WIDTH":Datas.CPANEL_WID,
                            "CBOARD_THICKNESS": Datas.CTHICKNESS,
                            "CCOPPER_THICKNESS": Datas.CCOPPER,
                            "CCONTAINS_COPPER": Datas.CIS_COPPER,
                            "CPROCESS_NO": Datas.CPROCESS_NO,
                            "CPROCESS_NAME": Datas.CPROCESS_NAME,
                            "CAB":ab,
                            CSTATUS:1,
                            CDATETIME_CREATED:new Date(),
                            CUSER_CREATED:'',
                            CEXPANSION_X:0,
                            CEXPANSION_Y:0,
                            CTOP_LAYER:'',
                            CBOT_LAYER:'',
                            CTOP_ALIGNMENT_LAYER:'',
                            CBOT_ALIGNMENT_LAYER:'',
                            CTGZ_FILE_PATH: `//192.168.8.8/${dir.trim()}/${itemNo.trim()}/TGZ/${itemNo.trim()}.tgz`,

                            CDRY_FILM_NAME:"百利合"
                        })
                       
                    }
                    
                } 
            }).finally(()=>{
                //this.form.CTGZ_FILE_PATH = `//192.168.8.8/work/${val.trim()}/TGZ/${val.trim()}.tgz`;
            })
        },



        // 工序下拉框
        GetItemFn: debounce(function(val) {
            GetItem({condition:val}).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    this.itemData = res.data.Datas
                } else {
                    this.$message.error(res.data.Content || '获取料号下拉框失败')
                }
            })
        }, 300), 

        submitForm(){

            //检查当前填入涨缩系数XY和同料号历史系数是否一致

            let sameFlag = false

            CheckExpansionHistory({
                itemNo: this.form.CITEM_NO,
                expansionX: this.form.CEXPANSION_X,
                expansionY: this.form.CEXPANSION_Y
            }).then((res) => {
                if (res.code == 200 && res.data.Success){
                    console.log("!!!",res.data.Datas)
                    let temp = res.data.Datas
                    sameFlag = res.data.Datas.sameFlag

                    if (!sameFlag){
                //若不相同
                console.log("###", temp)
                let s = `料号${this.form.CITEM_NO}存在历史参数[涨缩系数X:${temp.expansionX}, 涨缩系数Y: ${temp.expansionY}]\n与当前提交参数[涨缩系数X:${this.form.CEXPANSION_X}, 涨缩系数Y:${this.form.CEXPANSION_Y}]不相同`
                this.$confirm(s + '，是否继续提交?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    SaveLDLParam(this.form).then(res=>{
                        if (res.code == 200 && res.data.Success) {
                            this.$message.success(res.data.Content)
                            this.getAll()
                            this.showEdit = false
                        }else{
                            this.$message.error(res.data.Content)
                        }})
                })
            }else{
                SaveLDLParam(this.form).then(res=>{
                        if (res.code == 200 && res.data.Success) {
                            this.$message.success(res.data.Content)
                            this.getAll()
                            this.showEdit = false
                        }else{
                            this.$message.error(res.data.Content)
                        }})
            }

                }else{
                    this.$message.error(res.data.Content)
                }
            })

            

            
          
        },
        resetEvent(){
            this.showEdit = false
        },

        changeTopLayer(){
            this.form.CTOP_ALIGNMENT_LAYER = this.form.CTOP_LAYER
            this.form.CBOT_ALIGNMENT_LAYER = this.form.CTOP_LAYER
        },

        changeBotLayer(){
            //this.form.CBOT_ALIGNMENT_LAYER = this.form.CBOT_LAYER
        },

        changeTopAlignLayer(){
            this.form.CTOP_LAYER = this.form.CTOP_ALIGNMENT_LAYER
            this.form.CBOT_ALIGNMENT_LAYER = this.form.CTOP_ALIGNMENT_LAYER
        },

        changeBotAlignLayer(){
            //this.form.CBOT_LAYER = this.form.CBOT_ALIGNMENT_LAYER
            this.form.CTOP_LAYER = this.form.CBOT_ALIGNMENT_LAYER
            this.form.CTOP_ALIGNMENT_LAYER = this.form.CBOT_ALIGNMENT_LAYER
        },

        DelBtn(row){
            this.$confirm('是否删除该条数据?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                DeleteApplyFormDetail({Id:row.CID}).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.getAll()
                    }else{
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
        getAll(){
            let params = {
                condition:this.keywords,
                // status:this.status,
                thickness:this.thickness,
                pageIndex:this.pageParams.currentPage,
                pageSize:this.pageParams.pageSize,
            }
            getAll(params).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                }else{
                    this.$message.error(res.data.Content)
                }
            })
        },

        exportAllDataEvent(){
            let params = {
                condition:this.keywords,
                status:this.status,
                thickness:this.thickness,
                pageIndex:1,
                pageSize:this.pageParams.totalResult ,
              
            }
            getAll(params).then(res=>{
                if(res.code == 200 && res.data.Success){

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
        edit(row){
            this.showEdit = true
            this.title = '编辑参数维护'
            this.form = JSON.parse(JSON.stringify(row))
            this.GetLDLParamByItemNoAndABFn(this.form.CITEM_NO,this.form.CAB)
            this.form.CTGZ_FILE_PATH = `//192.168.8.8/work/${row.CITEM_NO}/TGZ/${val.trim()}.tgz`;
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
                let M = (dateString.getMonth() + 1) < 10 ? '0'+(dateString.getMonth() + 1) : (dateString.getMonth() + 1)
                let D = dateString.getDate() < 10 ? '0' + dateString.getDate() : dateString.getDate()
                let H =  dateString.getHours() < 10 ? '0' +  dateString.getHours() :  dateString.getHours()
                let Min =  dateString.getMinutes() < 10 ? '0'+  dateString.getMinutes() :  dateString.getMinutes()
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
.LDIParamMaint {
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