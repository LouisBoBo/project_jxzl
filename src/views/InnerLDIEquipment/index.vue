<template lang="">
    <div class="InnerLDIEquipment">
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
            <span style="color: #333; font-size: 14px">料号：</span>
            <el-input 
                style="width: 180px; margin: 0 10px" 
                size="small"
                v-model="keywords"  
                placeholder="通过料号查询"
                @keyup.enter.native="onSubmit"
            />

            <span style="color: #333; font-size: 14px">板厚：</span>
            <el-input 
                style="width: 180px; margin: 0 10px" 
                size="small"
                v-model="thickness"  
                placeholder="通过板厚查询"
                @keyup.enter.native="onSubmit"
            />
            <span style="color: #333; font-size: 14px">时间：</span>
            <el-date-picker
                    style="width: 320px"
                    size="small"
                    v-model="dataValue"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    type="datetimerange"
                    align="right"
                    :default-time="[
                      timeDate,
                      timeDate === '20:00:00' ? '08:00:00' : '20:00:00',
                    ]"
                  >
                  </el-date-picker>
                  &nbsp; &nbsp;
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
<!-- 
            <el-button     
                    size="small"
                    icon="el-icon-upload"
                    @click="exportAllDataEvent"
                >导出</el-button> -->
            </template>
        </vxe-toolbar>
        <vxe-table
            ref="xTable"
            border align="center"
            show-overflow
            keep-source
            :loading="loading"
            resizable
            :row-config="{isHover: true, isCurrent:true}"
            :data="tableData"
            >
            <vxe-column field="CITEM_NO" title="料号" width="130"></vxe-column>  
            <vxe-column field="CWIDTH" title="板宽" width="130"></vxe-column>  
            <vxe-column field="CHEIGHT" title="板长" width="130"></vxe-column>  
            <vxe-column field="CTHICKNESS" title="板厚" width="130"></vxe-column>  
            <vxe-column field="CPLATE" title="板材铜厚" width="130"></vxe-column>  
            <vxe-column field="CIS_COPPER" title="是否含铜" width="130"></vxe-column>  
            <vxe-column field="CMAKE_PART" title="制造部件" width="130"></vxe-column>  
            <vxe-column field="CSCALE_X" title="涨缩系数X" width="130"></vxe-column>  
            <vxe-column field="CSCALE_Y" title="涨缩系数Y" width="130"></vxe-column>  
            <vxe-column field="CLAYER_NAME_A" title="层次A" width="130"></vxe-column>  
            <vxe-column field="CLAYER_NAME_B" title="层次B" width="130"></vxe-column>  
            <vxe-column field="CRESISNAME" title="干膜" width="130"></vxe-column>  
            <vxe-column field="CCUR_DATE" title="新建时间" width="150"></vxe-column>  

            <vxe-column field="CALIGNMENT" title="没有对位层，top层做位对位层" width="220"></vxe-column>  
            <vxe-column field="address" fixed="right" width="150" title="操作">
                <template #default="{ row }">
                    <el-button type="primary" icon="el-icon-edit-outline" size="mini"  @click="edit(row)">编辑</el-button>
                    <!-- <el-button type="danger" icon="el-icon-delete" size="mini"  @click="DelBtn(row)">删除</el-button> -->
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

   

    
        <vxe-modal v-model="showEdit" width="800" @close="close('form')" height="400">
            <template #title>
                <span>{{title}}</span>
            </template>

            <template #default>
                <div>

                    <vxe-form 
                        :data="form" 
                        :rules="rules"  
                        title-width="150"  
                        ref="formData" 
                        @submit="submitEvent"
        
                        title-align="right">

                        <vxe-form-item field="CITEM_NO" title="料号：" :span="12" :item-render="{}">
                                <template #default="params">
                                    <el-select
                                        style="width:100%"
                                        filterable
                                        clearable
                                        :filter-method="GetItem"
                                        @focus="GetItem('')"
                                        v-model="params.data.CITEM_NO"
                                        size="small"
                                    >
                                        <el-option
                                            v-for="item in options"
                                            :key="item.CID"
                                            :label="item.CITEM_NAME"
                                            :value="item.CITEM_NO"
                                        >
                                        </el-option>
                                    </el-select>
                                </template>

                        </vxe-form-item> 

                        <vxe-form-item field="CMAKE_PART" title="制造部件：" :span="12" :item-render="{}">
                                <template #default="params">
                                    <el-select
                                        style="width:100%"
                                        filterable
                                        clearable
                                        :filter-method="GetListByDataSetIdFn"
                                        @focus="GetListByDataSetIdFn('')"
                                        v-model="params.data.CMAKE_PART"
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

                        </vxe-form-item> 


                        
                        <vxe-form-item field="CSCALE_X" title="涨缩系数-X：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CSCALE_X" placeholder="涨缩系数-X"></vxe-input>
                            </template>
                        </vxe-form-item> 

                        <vxe-form-item field="CSCALE_Y" title="涨缩系数-Y：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CSCALE_Y" placeholder="涨缩系数-Y"></vxe-input>
                            </template>
                        </vxe-form-item> 

                        <vxe-form-item field="CLAYER_NAME_A" title="层次A：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CLAYER_NAME_A" placeholder="层次A"></vxe-input>
                            </template>
                        </vxe-form-item> 


                        <vxe-form-item field="CLAYER_NAME_B" title="层次B：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input 
                                placeholder="层次B"
                                v-model="data.CLAYER_NAME_B" 
                                size="medium"
                                ></vxe-input>
                              
                            </template>
                        </vxe-form-item>  
                        <vxe-form-item field="CRESISNAME" title="干膜：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input
                                placeholder="干膜" 
                                v-model="data.CRESISNAME" 
                                size="medium"
                                ></vxe-input>
                               
                            </template>
                        </vxe-form-item>  
                        


                        <!-- <vxe-form-item field="CTGZ_FILE" title="Tgz文件路径：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CTGZ_FILE" placeholder="Tgz文件路径" ></vxe-input>
                            </template>
                        </vxe-form-item>  -->



                        
                        <vxe-form-item field="CALIGNMENT" title="没有对位层，top层做位对位层：" :span="12" :item-render="{}">
                            <template #default="{ data }">
                                <vxe-input size="medium" v-model="data.CALIGNMENT" placeholder="没有对位层，top层做位对位层" ></vxe-input>
                            </template>
                        </vxe-form-item>



                        <vxe-form-item align="center" span="24">
                            <template #default>
                                    <vxe-button type="submit" status="primary" content="提交"></vxe-button>
                                    <vxe-button @click="resetEvent" content="取消"></vxe-button>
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
    InsertDatas,
    UpdateDatas,
    GetItem,
    DeleteData,
    GetListByDataSetId
 } from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';

export default {
    name: 'InnerLDIEquipment',
    components: {
      
    },
    data() {
        return {
            moment,
            rowValue:{},
            loading: true,//表格加载中
            tableData: [],//表格数据
            keywords: '',//搜索框
            dataValue:[],
            showEdit: false,//新增或编辑弹窗
            rules: {
               
             
    
                CITEM_NO: [
                    { required: true, message: '请选择料号', trigger: 'change' },
                ],

                CSCALE_X: [
                    { required: true, message: '请输入涨缩系数-X', trigger: 'change' },
                ],
                CSCALE_Y: [
                    { required: true, message: '请输入涨缩系数-Y', trigger: 'change' },
                ],
                CLAYER_NAME_A: [
                    { required: true, message: '请输入层次A', trigger: 'change' },
                ],
            
            },
            title: '新增',//弹窗头部提示
            pageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            },
            form: {
                CITEM_NO:'',  //料号
                CSCALE_X:'', //涨缩系数
                CSCALE_Y:'', //涨缩系数
                CLAYER_NAME_A:'', //层次
                CLAYER_NAME_B:'', //层次
                CRESISNAME:'', //干膜
                CTGZ_FILE:'',  //Tgz文件路径
                CALIGNMENT:'', //没有对位层，top层做位对位层
                CMAKE_PART:'', //制造部件
            },
            bool: 0,
            loading2:false,
            options:[],
            options1:[],
            thickness:'',
        }
    },
    computed: {
        timeDate() {
            let timeDate = new Date();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            M = M < 10 ? "0" + M : M;
            D = D < 10 ? "0" + D : D;
            if (H >= 8 && H < 20) {
            return "08:00:00";
            } else {
            return "20:00:00";
            }
        },
            
        },
    created() {
        this.setTimeValue()
     
        this.$nextTick(() => {
            // 手动将表格和工具栏进行关联
            this.$refs.xTable.connect(this.$refs.xToolbar);
        });
        this.getAll()
    },
    mounted() {
    },
    methods: {
              // 默认时间设置
        setTimeValue() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            M = M < 10 ? "0" + M : M;
            D = D < 10 ? "0" + D : D;
            if (this.timeDate === "08:00:00") {
            this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
            this.dataValue[1] = `${Y}-${M}-${D} ${
                this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
            }`;
            } else {
            this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
            this.dataValue[1] = moment(`${Y}-${M}-${D}`).add(+1,'day').format(`YYYY-MM-DD ${this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"}`)
            }
        },
    

        // 删除
        DelBtn(row){
            this.$confirm('是否删除?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                DeleteData([row]).then(res=>{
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

        // 获取产品下拉
        GetItem: debounce(function(val) {
            GetItem({condition:val,number:100}).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    this.options = res.data.Datas
                } else {
                    
                }
            }) 
        }, 300),


        GetListByDataSetIdFn: debounce(function() {
            let data = {
                "Id": 219578373607494,
                "Parameter": {
                  "number":100,
                  "condition":this.form.CMAKE_PART
                }
            }
            GetListByDataSetId(data).then(res=>{
                this.options1 = res

            })
        }, 300),

        // 制造部件下拉框
        GetListByDataSetIdFn(val){
            let data = {
                "Id": 219578373607494,
                "Parameter": {
                  "number":100,
                  "condition":val
                }
            }
            GetListByDataSetId(data).then(res=>{
                this.options1 = res
                console.log(res,'res');
                
                // if (res.code == 200 && res.data.Success) {
                // } else {
                //     this.$message.error(res.data.Content || '获取制造部件失败')
                // }
            })
        },

        submitEvent(){
            if (this.form.CID) {
                UpdateDatas(this.form).then(res=>{
                    if(res.code == 200 && res.data.Success){
                        this.$message.success(res.data.Content)
                        this.showEdit = false
                        this.getAll()
                    }else{
                        this.$message.error(res.data.Content)
                    }
                }) 
            }else {
                InsertDatas([this.form]).then(res=>{
                    if(res.code == 200 && res.data.Success){
                        this.$message.success(res.data.Content)
                        this.showEdit = false
                        this.getAll()
                    }else{
                        this.$message.error(res.data.Content)
                    }
                }) 
            }

        },
        resetEvent(){
            this.showEdit = false

        },
        // 列表数据
        getAll(){
            let params = {
                thickness:this.thickness,
                startTime:moment(this.dataValue[0]).format('YYYY-MM-DD HH:mm:ss'),
                endTime:moment(this.dataValue[1]).format('YYYY-MM-DD HH:mm:ss'),
                condition:this.keywords,
                pageIndex:this.pageParams.currentPage,
                pageSize:this.pageParams.pageSize,
            }
            getAll(params).then(res=>{
                if(res.code == 200 && res.data.Success){
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                }
            })
        },

        exportAllDataEvent(){
            let params = {
                thickness:this.thickness,
                startTime:moment(this.dataValue[0]).format('YYYY-MM-DD HH:mm:ss'),
                endTime:moment(this.dataValue[1]).format('YYYY-MM-DD HH:mm:ss'),
                condition:this.keywords,
                pageIndex:1,
                pageSize:this.pageParams.totalResult ,
              
            }
            getAll(params).then(res=>{
                if(res.code == 200 && res.data.Success){
                    res.data.Datas.forEach(item=>{
                        if (item.CMANUFACTURE_DATE) {
                            item.CMANUFACTURE_DATE = this.getTime(item.CMANUFACTURE_DATE)
                        }else {
                            item.CMANUFACTURE_DATE = ''
                        }

                        if (item.CAPPROACH_DATE) {
                            item.CAPPROACH_DATE = this.getTime(item.CAPPROACH_DATE)
                        }else {
                            item.CAPPROACH_DATE = ''
                        }
                    })
                    this.$refs.xTable.exportData({
                        // columnFilterMethod: function(column, $columnIndex) {
                        //     return !(column.$columnIndex === 0 )
                            
                        //     },
                            filename: '钢网信息',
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
            this.thickness = ''
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 10 
            this.getAll()
        },

        //新增
        addProject() {
            this.title = '新增'
            this.form = {
                CITEM_NO:'',  //料号
                CSCALE_X:'', //涨缩系数
                CSCALE_Y:'', //涨缩系数
                CLAYER_NAME_A:'', //层次
                CLAYER_NAME_B:'', //层次
                CRESISNAME:'', //干膜
                CTGZ_FILE:'',  //Tgz文件路径
                CALIGNMENT:'', //没有对位层，top层做位对位层
                CMAKE_PART:'', //制造部件
            },
            this.GetListByDataSetIdFn('')
            this.showEdit = true
            this.bool = 0
        },
        //编辑
        edit(row){
            this.GetItem(row.CITEM_NO)
            this.GetListByDataSetIdFn(row.CMAKE_PART)
            this.form = Object.assign({},row)
            this.showEdit = true
            this.title = '编辑'
            this.bool = 1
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
.InnerLDIEquipment {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);
    .vxe-table--body-wrapper {
        height: calc(100vh - 270px);
    }
    .el-form-item__error {
        color: #F56C6C;
        font-size: 12px;
        line-height: 1;
        padding-top: 4px;
        position: absolute;
        top: 70%;
        left: 0;
    }
}

</style>