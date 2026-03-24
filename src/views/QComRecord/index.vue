<template lang="">
    <div class="QComRecord">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                <el-button 
                    class="pinBtnAddCla" 
                    icon="el-icon-plus"
                    type="primary" 
                    size="small" 
                    @click="addProject">
                    新增
                </el-button>
          
            </template>
            <template #tools>
                <span style="color: #333; font-size: 14px">客诉类型</span>
              <el-select
                    clearable
                    filterable
                    style="width: 160px; margin: 0 5px" 
                    size="mini"
                    v-model="complaintType"
                >
                   <el-option
                        v-for="item in typeData"
                        :key="item.CID"
                        :label="item.CDIC_NAME"
                        :value="item.CDIC_NAME"
                    >
                    </el-option>
                </el-select>
              <span style="color: #333; font-size: 14px">责任工序</span>
              <el-select
                    clearable
                    filterable
                    style="width: 160px; margin: 0 5px" 
                    size="mini"
                    v-model="respons"
                >
                   <el-option
                        v-for="item in unitData"
                        :key="item.CID"
                        :label="item.CORG_NAME"
                        :value="item.CORG_NAME"
                    >
                    </el-option>
                </el-select>
         
            <span style="color: #333; font-size: 14px">关键字</span>
            <el-input 
                style="width: 180px; margin: 0 5px" 
                size="small"
                v-model="keywords"  
                placeholder="通过关键字查询"
                @keyup.enter.native="onSubmit"
            />
            <span style="color: #333; font-size: 14px">日期&nbsp;&nbsp;</span>

            <el-date-picker 
                style="width:220px;margin-right: 10px;" 
                size="small" 
                v-model="dataValue" 
                value-format="yyyy-MM-dd"
                type="daterange" 
                start-placeholder="开始日期" 
                end-placeholder="结束日期" 
                :clearable="false" 
                align="right"
            >
            </el-date-picker>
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
            ref="xTable4"
            border align="center"
            keep-source
            :loading="loading"
            resizable
            :row-config="{isHover: true, isCurrent:true}"
            :data="tableData"
            >
            <vxe-column field="CCOMPLAINT_DATE" title="投诉日期" width="150">
                <template #default="{ row }">
                    {{moment(row.CCOMPLAINT_DATE).format('YYYY-MM-DD')  }}
                </template>
            </vxe-column>  
            <vxe-column field="CCUSTOMER_CODE" title="客户编码" width="150"></vxe-column>  
            <vxe-column field="CCUSTOMER_MODEL" title="客户型号" width="150"></vxe-column>  
            <vxe-column field="CFABRIC_MODEL" title="本厂型号" width="150"></vxe-column>  
            <vxe-column field="CCOMPLAINT_TYPE" title="客诉类型" width="150"></vxe-column>  
            <vxe-column field="CPROBLEM_DESC" title="问题描述" width="150"></vxe-column>  
            <vxe-column field="CRESPONSIBLE_UNIT" title="责任单位" width="150"></vxe-column>  
            <vxe-column field="CCYCLE" title="周期" width="150"></vxe-column>  
            <vxe-column field="CRESPONSIBLE_PERSON" title="责任人" width="180"></vxe-column>  
            <vxe-column field="CHANDLING_METHOD" title="处理方式" width="150"></vxe-column>  
            <vxe-column field="COCCURRENCE_PROCESS" title="发生工序" width="150"></vxe-column>  
            <vxe-column field="CDEFECT_QUANTITY" title="不良数量" width="150"></vxe-column>  
            <vxe-column field="CDEFECT_RATE" title="不良比例" width="150"></vxe-column>  
            <vxe-column field="CAFFECTED_AMOUNT" title="受影响金额" width="150"></vxe-column>  
            <vxe-column field="COUTFLOW_PROCESS" title="流出工序" width="150"></vxe-column>  
            <vxe-column field="C8D_NUMBER" title="8D编号" width="150"></vxe-column>  
            <vxe-column fixed="right" title="操作" width="290">
                <template #default="{ row }">
                     <el-button
                        size="mini"
                        type="primary"
                        icon="el-icon-edit"
                        @click="editBtn(row)"
                    >
                        编辑
                    </el-button>
                    <el-button
                        size="mini"
                        type="info"
                        icon="el-icon-view"
                        @click="editProject(row)"
                    >
                        查看
                    </el-button>
                    <el-button
                        size="mini"
                        type="danger"
                        icon="el-icon-delete"
                        @click="deleteProject(row)"
                    >
                        删除
                    </el-button>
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
                            title-width="100"  
                            ref="form" 
                            title-align="right"
                            @submit="submitForm"
                             @reset="showEdit = false"
                            >

                            <vxe-form-item field="CCOMPLAINT_TYPE" title="客诉类型：" :span="24" :item-render="{}">
                                    <template #default="params">
                                         <span v-if="title == '查看'">{{ params.data.CCOMPLAINT_TYPE }}</span>
                                        <el-select
                                          v-else
                                            style="width:100%"
                                            filterable
                                            clearable
                                            v-model="params.data.CCOMPLAINT_TYPE"
                                            size="small"
                                        >
                                            <el-option
                                                v-for="item in typeData"
                                                :key="item.CID"
                                                :label="item.CDIC_NAME"
                                                :value="item.CDIC_NAME"
                                            >
                                            </el-option>
                                        </el-select>
                                    </template>
                            </vxe-form-item> 
                            

                            <vxe-form-item field="CCOMPLAINT_DATE" title="投诉日期：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CCOMPLAINT_DATE }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CCOMPLAINT_DATE" placeholder="MRB日期" type="date"></vxe-input>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="CFABRIC_MODEL" title="本厂型号：" :span="12" :item-render="{}">
                                    <template #default="params">
                                   <span v-if="title == '查看'">{{ params.data.CFABRIC_MODEL }}</span>

                                        <el-select
                                            v-else
                                            style="width:100%"
                                            filterable
                                            clearable
                                            :filter-method="GetItemListFn"
                                            @focus="GetItemListFn('')"
                                            v-model="params.data.CFABRIC_MODEL"
                                            size="small"
                                        >
                                            <el-option
                                                v-for="item in factoryModel"
                                                :key="item.CITEM_ID"
                                                :label="item.CITEM_NAME"
                                                :value="item.CITEM_NO"
                                            >
                                            </el-option>
                                        </el-select>
                                    </template>
                            </vxe-form-item> 

                            <vxe-form-item field="CPROBLEM_DESC" title="问题描述：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CPROBLEM_DESC }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CPROBLEM_DESC" placeholder="问题描述"></vxe-input>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="CCYCLE" title="周期：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CCYCLE }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CCYCLE" placeholder="周期"></vxe-input>
                                </template>
                            </vxe-form-item>


                            <vxe-form-item field="CDEFECT_QUANTITY" title="不良数量：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CDEFECT_QUANTITY }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CDEFECT_QUANTITY" placeholder="不良数量"></vxe-input>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="CDEFECT_RATE" title="不良比例：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CDEFECT_RATE }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CDEFECT_RATE" placeholder="不良比例"></vxe-input>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="CRESPONSIBLE_UNIT1" title="责任单位：" :span="12" :item-render="{}">
                                <template #default="params">
                                    <span v-if="title == '查看'">{{ params.data.CRESPONSIBLE_UNIT }}</span>
                                    <el-select
                                        v-else
                                        style="width:100%"
                                        filterable
                                        clearable
                                        multiple
                                        v-model="params.data.CRESPONSIBLE_UNIT1"
                                        size="small"
                                    >
                                        <el-option
                                            v-for="item in unitData"
                                            :key="item.CID"
                                            :label="item.CORG_NAME"
                                            :value="item.CORG_NAME"
                                        >
                                        </el-option>
                                    </el-select>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="CRESPONSIBLE_PERSON1" title="责任人：" :span="12" :item-render="{}">
                                    <template #default="params">
                                        <span v-if="title == '查看'">{{ params.data.CRESPONSIBLE_PERSON }}</span>
                                        <el-select
                                            v-else
                                            style="width:100%"
                                            filterable
                                            clearable
                                            multiple
                                            v-model="params.data.CRESPONSIBLE_PERSON1"
                                            size="small"
                                        >
                                            <el-option
                                                v-for="item in userData"
                                                :key="item.CUSER_NAME"
                                                :label="item.CDISPLAY_NAME"
                                                :value="item.CDISPLAY_NAME"
                                            >
                                            </el-option>
                                        </el-select>
                                    </template>
                            </vxe-form-item>
                            <vxe-form-item field="CHANDLING_METHOD" title="处理方式：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CHANDLING_METHOD }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CHANDLING_METHOD" placeholder="处理方式"></vxe-input>
                                </template>
                            </vxe-form-item>
                            <vxe-form-item field="COCCURRENCE_PROCESS" title="发生工序：" :span="12" :item-render="{}">
                                <template #default="params">
                                    <span v-if="title == '查看'">{{ params.data.COCCURRENCE_PROCESS }}</span>
                                    <el-select
                                        v-else
                                        style="width:100%"
                                        filterable
                                        clearable
                                        v-model="params.data.COCCURRENCE_PROCESS"
                                        size="small"
                                    >
                                       <el-option
                                            v-for="item in ProcessData"
                                            :key="item.CPROCESS_ID"
                                            :label="item.CPROCESS_NAME"
                                            :value="item.CPROCESS_NAME"
                                        >
                                        </el-option>
                                    </el-select>
                                </template>
                            </vxe-form-item>
                            <vxe-form-item field="CAFFECTED_AMOUNT" title="受影响金额：" :span="12" :item-render="{}">
                                <template #default="{ data }">
                                    <span v-if="title == '查看'">{{ data.CAFFECTED_AMOUNT }}</span>
                                    <vxe-input v-else size="medium" v-model="data.CAFFECTED_AMOUNT" placeholder="受影响金额"></vxe-input>
                                </template>
                            </vxe-form-item>
                            <vxe-form-item field="COUTFLOW_PROCESS" title="流出工序：" :span="12" :item-render="{}">
                                <template #default="params">
                                    <span v-if="title == '查看'">{{ params.data.COUTFLOW_PROCESS }}</span>
                                    <el-select
                                        v-else
                                        style="width:100%"
                                        filterable
                                        clearable
                                        v-model="params.data.COUTFLOW_PROCESS"
                                        size="small"
                                    >
                                       <el-option
                                            v-for="item in ProcessData"
                                            :key="item.CPROCESS_ID"
                                            :label="item.CPROCESS_NAME"
                                            :value="item.CPROCESS_NAME"
                                        >
                                        </el-option>
                                    </el-select>
                                </template>
                            </vxe-form-item>
                            
                            <vxe-form-item 
                              field="CIS_MP" 
                              title-width="130"  
                              title="是否生成防错单"   
                              :span="19" 
                              align="left"
                            >
                              <template #default="{ data }">
                                <el-radio-group
                                  v-model="data.CIS_MP"
                                  :disabled="title === '查看'"
                                  size="small"
                                >
                                  <el-radio :label="true">是</el-radio>
                                  <el-radio :label="false">否</el-radio>
                                </el-radio-group>
                              </template>
                            </vxe-form-item>

                            <vxe-form-item field="CIS_8D"  :span="3" :item-render="{}" align="right">
                                <template #default="{ data }">
                                    <el-checkbox v-model="data.CIS_8D" :disabled="title=='查看' ? true : false">触发8D报告</el-checkbox>
                                </template>
                            </vxe-form-item>

                            <vxe-form-item field="COUTFLOW_PROCESS" title="上传图片：" :span="24" :item-render="{}">
                                <template #default>
                                    <div @paste="handlePaste">
                                        <el-upload
                                            action="#"
                                            :disabled="title=='查看'? true : false"
                                            list-type="picture-card"
                                            :on-change="onChange"
                                            :file-list="imageList"
                                            accept=".jpg,.png,.gif,.psd,.tif,.bmp"
                                            :auto-upload="false"
                                            
                                        >
                                        <i slot="default" class="el-icon-plus"></i>
                                        <div slot="file" slot-scope="{ file }">
                                            <img
                                            class="el-upload-list__item-thumbnail"
                                            :src="file.path"
                                            alt=""
                                            />
                                            <span class="el-upload-list__item-actions">
                                            <span
                                                class="el-upload-list__item-preview"
                                                @click="handlePictureCardPreview(file)"
                                            >
                                                <i class="el-icon-zoom-in"></i>
                                            </span>
                                            <span
                                                class="el-upload-list__item-delete"
                                                @click="handleRemove(file, imageList)"
                                            >
                                                <i class="el-icon-delete"></i>
                                            </span>
                                            </span>
                                            <el-dialog 
                                            :visible.sync="dialogVisible" 
                                            :modal="false" 
                                            show-close
                                            
                                            >
                                            <img width="100%" :src="dialogImageUrl" alt="" />
                                            </el-dialog>
                                        </div>
                                        </el-upload>                
                                    </div>    
                                </template>
                            </vxe-form-item>

                            <vxe-form-item align="right" span="24">
                                <template #default>
                                    <div v-if="title=='查看' ? false : true">
                                        <vxe-button type="submit" status="primary" content="提交"></vxe-button>
                                        <vxe-button type="reset" content="取消"></vxe-button>
                                    </div>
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
    GetItemList,
    GetProcessList,
    GetUserList,
    GetByParentCode,
    AddComplain,
    GetFile,
    DeleteComplain,
    UpdateComplain,
    GetAllOrganization
   } from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';
export default {
    name: 'QComRecord',
    components: {
    },
    data() {
        return {
            moment,
            loading: true,//表格加载中
            tableData: [],//表格数据
            keywords: '',//搜索框
            showEdit: false,//新增或查看弹窗
            rules: {
                CCOMPLAINT_DATE: [
                    { required: true, message: '请输入投诉日期', trigger: 'blur' }, 
                ],
                CCOMPLAINT_TYPE: [
                    { required: true, message: '请选择客诉类型', trigger: 'blur' }, 
                ],
                CCUSTOMER_CODE: [
                    { required: true, message: '请输入客户编码', trigger: 'blur' },
                ],
                CCUSTOMER_MODEL: [
                    { required: true, message: '请选择客户型号', trigger: 'blur' }, 
                ],
                CFABRIC_MODEL: [
                    { required: true, message: '请选择本厂型号', trigger: 'blur' }, 
                ],
                CPROBLEM_DESC: [
                    { required: true, message: '请输入问题描述', trigger: 'blur' },
                ],
                CRESPONSIBLE_UNIT1: [
                    { required: true, message: '请选择责任单位', trigger: 'blur' },
                ],
                CRESPONSIBLE_PERSON1: [
                    { required: true, message: '请选择责任人', trigger: 'blur' }, 
                ],
                CIS_MP: [
                    { required: true, message: '请选择是否生成防错计划', trigger: 'change' }
                ]

            },
            dataValue:[moment().subtract(1,'months').format('YYYY-MM-DD'),moment().format('YYYY-MM-DD')],
            title: '新增',//弹窗头部提示
            pageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            },
            bool: 0,
            showModal:false,
            form:{
                CCOMPLAINT_DATE: new Date(),//投诉日期
                CCUSTOMER_CODE: '',//客户编码
                CCUSTOMER_MODEL: '',//客户型号
                CFABRIC_MODEL: '',//本厂型号
                CCOMPLAINT_TYPE: '',//客诉类型
                CPROBLEM_DESC: '',//问题描述
                CRESPONSIBLE_UNIT: '',//责任单位
                CRESPONSIBLE_UNIT1: '',//责任单位
                CCYCLE: '',//周期
                CRESPONSIBLE_PERSON: '',//责任人
                CRESPONSIBLE_PERSON1: [],//责任人
                CHANDLING_METHOD: '',//处理方式
                COCCURRENCE_PROCESS: '',//发生工序
                CDEFECT_QUANTITY: '',//不良数量
                CDEFECT_RATE: '',//不良比例
                CAFFECTED_AMOUNT: '',//受影响金额
                COUTFLOW_PROCESS: '',//流出工序
                C8D_NUMBER: '',//8D编号
                CIS_8D:false,
                CIS_MP: null,
                CPASS_QTY:''//合格数量
            },

            factoryModel:[],
            unitData:[],
            userData:[],
            ProcessData:[],

            imageList:[],
            dialogVisible:false,
            dialogImageUrl:'',
            typeData:[],//客诉类型
            respons:'',
            responsOptions:[],
            complaintType:'',
        }
    },
    computed: {
             
    },
    created() {
        this.GetAllOrganizationFn()
        this.GetByParentCode()
        this.getAll()

    },
    mounted() {
    },
    methods: {
        editProject(row){
            this.title = '查看'
            this.showEdit = true;
            this.form = Object.assign({},row)
            if (row.CRESPONSIBLE_PERSON) {
                this.form.CRESPONSIBLE_PERSON1 = row.CRESPONSIBLE_PERSON.split(';')
                this.form.CRESPONSIBLE_UNIT1 = row.CRESPONSIBLE_UNIT.split(';')

            }
            row.CIS_8D = row.C8D_NUMBER ? true : false
            this.GetItemListFn(row.CFABRIC_MODEL)
            this.GetProcessList()
            this.GetUserList()
            this.GetByParentCode()
            this.GetAllOrganizationFn()
            GetFile({id:row.CID}).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    res.data.Datas.forEach(item=>{
                        item.path = window.location.origin + item.CFILE_PATH
                        item.isBase64 = true
                    })
                        this.imageList = res.data.Datas
                } else {
                    this.$message.error(res.data.Content || '获取图片失败')
                }
            })
        },


        editBtn(row){
            this.title = '编辑'
            this.showEdit = true;
            this.form = Object.assign({},row, {
                CRESPONSIBLE_PERSON1: [],
                CRESPONSIBLE_UNIT1: []
            }) 
             if (row.CRESPONSIBLE_PERSON) {
                this.form.CRESPONSIBLE_PERSON1 = row.CRESPONSIBLE_PERSON.split(';')
                this.form.CRESPONSIBLE_UNIT1 = row.CRESPONSIBLE_UNIT.split(';')
            }
            row.CIS_8D = row.C8D_NUMBER ? true : false
            this.GetItemListFn(row.CFABRIC_MODEL)
            this.GetProcessList()
            this.GetUserList()
            this.GetByParentCode()
            this.GetAllOrganizationFn()
            GetFile({id:row.CID}).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    res.data.Datas.forEach(item=>{
                        item.path = window.location.origin + item.CFILE_PATH
                        item.isBase64 = true
                    })
                        this.imageList = res.data.Datas
                } else {
                    this.$message.error(res.data.Content || '获取图片失败')
                }
            })
        },



        // 删除
        deleteProject(row){
            this.$confirm('确定删除该条数据吗?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            }).then(() => {
                DeleteComplain({CID:row.CID}).then(res=>{
                    if(res.code == 200 && res.data.Success){
                        this.$message.success(res.data.Content)
                        this.getAll()
                    }else {
                        this.$message.error(res.data.Content)
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除',
                });
            });
        },

        GetByParentCode(){
            GetByParentCode().then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.typeData = res.data.Datas
                }else {
                    this.$message.error('获取数据失败')
                }
            }) 
        },
        async submitForm() {
            
              if (this.form.CIS_MP !== true && this.form.CIS_MP !== false) {
                 this.$message.warning('请选择是否生成防错计划');
                 return; 
               }
            try {
                this.form.CRESPONSIBLE_PERSON = this.form.CRESPONSIBLE_PERSON1.join(';');
                this.form.CRESPONSIBLE_UNIT = this.form.CRESPONSIBLE_UNIT1.join(';');
                this.form.APPLY_FILE = await this.prepareFileData(this.imageList);
                const apiMethod = this.form.CID ? UpdateComplain : AddComplain;
                const res = await apiMethod(this.form)
                if (res.code === 200 && res.data.Success) {
                    this.$message.success(res.data.Content);
                    this.showEdit = false;
                    this.getAll();
                } else {
                  this.$message.error(res.data.Content);
                }
            } catch (error) {
                console.log(error);
                
                this.$message.error(`提交失败`);
                
            }
        },
        // 责任人
        GetUserList(){
            GetUserList({condition:''}).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.userData = res.data.Datas
                }else {
                    this.$message.error('获取数据失败')
                }
            }) 
        },

        GetProcessList(){
            GetProcessList({condition:''}).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.ProcessData = res.data.Datas
                }else {
                    this.$message.error('获取数据失败')
                }
            }) 
        },


        // 责任单位
        GetAllOrganizationFn(){
            GetAllOrganization({condition:''}).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.unitData = res.data.Datas
                }else {
                    this.$message.error('获取数据失败')
                }
            }) 
        },

        // 获取本厂编号
        GetItemListFn: debounce(function(val) {
            console.log(val,'val');
            
            let params = {
                condition:val,
                number:20
            }
            GetItemList(params).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.factoryModel = res.data.Datas
                }else {
                    this.$message.error('获取数据失败')
                }}) 
        }, 300),

        addProject() {
            this.title = '新增'
            this.form = {
                CCOMPLAINT_DATE: new Date(),//投诉日期
                CCUSTOMER_CODE: '',//客户编码
                CCUSTOMER_MODEL: '',//客户型号
                CFABRIC_MODEL: '',//本厂型号
                CCOMPLAINT_TYPE: '',//客诉类型
                CPROBLEM_DESC: '',//问题描述
                CRESPONSIBLE_UNIT: '',//责任单位
                CCYCLE: '',//周期
                CRESPONSIBLE_PERSON: '',//责任人
                CRESPONSIBLE_PERSON1: [],//责任人
                CHANDLING_METHOD: '',//处理方式
                COCCURRENCE_PROCESS: '',//发生工序
                CDEFECT_QUANTITY: '',//不良数量
                CDEFECT_RATE: '',//不良比例
                CAFFECTED_AMOUNT: '',//受影响金额
                COUTFLOW_PROCESS: '',//流出工序
                C8D_NUMBER: '',//8D编号
                CIS_8D:false,
                CPASS_QTY:''//合格数量
            }
            this.imageList = []
            this.showEdit = true; 
            this.GetItemListFn('')
            this.GetProcessList()
            this.GetUserList()
            this.GetByParentCode()
            this.GetAllOrganizationFn()
        },
        handlePaste(event) {
            const items = event.clipboardData.items;
            for (let i = 0; i < items.length; i++) {
            if (items[i].kind === 'file') {
                const file = items[i].getAsFile();
                if (file && /^image\/(jpg|jpeg|png|gif|bmp)$/.test(file.type)) {

                    fileList.forEach(item=>{ 
                        if (item.isBase64) {
                            this.imageList.push(item)
                        } else {
                            this.fileToBytes(item.raw)
                            .then(bytes => {
                                this.imageList.push({
                                    CFILE_NAME: item.name,
                                    CFILE_CONTENT:bytes,
                                    raw:item.raw,
                                    name:item.name
                                });
                            })  
                        }
                        
                    })
            
                }
            }
            }
        },


        // 在提交前压缩/优化文件数据
        async prepareFileData(fileList) {
            return Promise.all(
                fileList.map(async (item) => {
                    if (item.isBase64) {
                        return item
                    }else{
                        if (item.raw.size < 2 * 1024 * 1024) { // 小于2MB不处理
                            return {
                            CFILE_NAME: item.name,
                            CFILE_CONTENT: await this.fileToBytes(item.raw),
                            raw: item.raw
                            };
                        } else {
                            const compressedFile = await this.compressImage(item.raw); // 图片压缩方法
                            return {
                                CFILE_NAME: item.name,
                                CFILE_CONTENT: await this.fileToBytes(compressedFile),
                                raw: compressedFile
                            };
                        }
                    }

                    })
                );
        },

        // 图片压缩示例（使用canvas）
        compressImage(file) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    // 按比例缩小
                    const MAX_WIDTH = 1024;
                    const scale = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scale;
                    
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    canvas.toBlob(resolve, 'image/jpeg', 0.7); // 质量参数0.7
                };
                img.src = e.target.result;
                };
                reader.readAsDataURL(file);
            });
        },

        // 图片上传
        onChange(file, fileList) {
            //限制类型
            const fileName = file.name;   //取文件名字
            const fileType = fileName.substring(fileName.lastIndexOf("."));//去文件后缀
            this.imageList = []
            if (fileType === ".jpg" || fileType === ".png" || fileType === ".jpeg" || fileType ==='.bmp'  || fileType === '.gif' || fileType === '.psd' || fileType === '.tif') {
                fileList.forEach(item=>{ 
                    if (item.isBase64) {
                        this.imageList.push(item)
                    }else{
                        this.fileToBytes(item.raw)
                        .then(bytes => {
                            this.blobToDataURL(item.raw, base64Url => {
                                this.imageList.push({
                                    CFILE_NAME: item.name,
                                    CFILE_CONTENT:bytes,
                                    raw:item.raw,
                                    name:item.name,
                                    path:base64Url
                                });
                            })
                        
                        })    
                    }
                })
            }
        },

     
        // 将文件转换为字节流
        fileToBytes(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => {
                const byts = new Uint8Array(reader.result);
                const array4 = Array.from(byts);
                    resolve(array4);
                };
                reader.onerror = error => {
                    reject(error);
                };
                reader.readAsArrayBuffer(file); 
            });
        },
        // 移除上传图片
        handleRemove(file, fileList) {
            console.log(file);
            
            let index = this.imageList.findIndex(item => item.uid === file.uid)
            this.imageList.splice(index, 1)
            
        },
        // 图片预览
        handlePictureCardPreview(file) {
            this.dialogImageUrl = file.path;
            this.dialogVisible = true;
        },
        blobToDataURL(blob, cb){
            let reader = new FileReader()
            reader.onload = function (evt) {
                let base64 = evt.target.result
                cb(base64)
            }
            reader.readAsDataURL(blob)
        },

        // 列表数据
        getAll(){
            let params = {
                condition:this.keywords,
                complaintType:this.complaintType,
                responsibleUnit:this.respons,
                startTime:this.dataValue[0],
                endTime:this.dataValue[1],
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
                  complaintType:this.complaintType,
                responsibleUnit:this.respons,
                startTime:this.dataValue[0],
                endTime:this.dataValue[1],
                pageIndex:1,
                pageSize:this.pageParams.totalResult ,
              
            }
            getAll(params).then(res=>{
                if(res.code == 200 && res.data.Success){

                    this.$refs.xTable4.exportData({
                            filename: '品质投诉记录',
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
            this.respons = "";
            this.complaintType = ''
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 10 
            this.getAll()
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
.QComRecord {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);
    .vxe-table--body-wrapper {
        height: calc(100vh - 270px);
    }

    .vxe-form .vxe-form--item-inner {
        min-height: 29px !important;
    }
   
}

</style>