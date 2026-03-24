<template>
    <div id="GenerateSheetDesign">
        <div class="TitleContainer">
            <vxe-button  :style="{position:'relative',left:'0px',top:'0px',width:'130px',height:'48px'}" icon="el-icon-back" type="text" content="返回" @click="Exit"/>
            <div v-show="exportLists!=null&&exportLists.length>0" class="filelistcontainer">
                <el-tabs type="border-card" v-model="currFileKey" 
                        @tab-click="CurrFileChangeClick">
                        <el-tab-pane v-for="(item,index) in exportLists" 
                        :label="item.CKEY" :name="index+''">
                            <div slot="label">
                                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                                :content="item.FileCode==''?item.CNAME:item.FileCode" placement="top">
                                <span>
                                    {{item.CNAME}}
                                </span>
                                </el-tooltip>
                                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                                :content="item.CURL==''?'保存当前EXCEL':item.CURL" placement="top">
                                    <vxe-button 
                                    :style="{'font-size':'16px','color':item.CURL==''?'red':'green'}"
                                    :loading="item.SaveLoading" size='small' type='text' @click="UploadExcel(item)" 
                                    :icon="item.CURL==''?'el-icon-star-off':'el-icon-star-on'"></vxe-button>
                                </el-tooltip>
                                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                                content="重新加载" placement="top">
                                    <vxe-button v-show="currFile.CKEY==item.CKEY"
                                    :style="{'font-size':'16px','color':'green'}"
                                    :loading="item.DownloadLoading" size='small' type='text' @click="ReloadFile(item)" 
                                    icon="el-icon-refresh"></vxe-button>
                                </el-tooltip>
                            </div>
                        </el-tab-pane>
                </el-tabs>
            </div>
        </div>
        <div class="luckeysheetcontainer" >
            <div v-if="currFile != null && currFile.CFILE != null" id="luckysheet"></div>
            <div v-else>
                <el-empty description=""></el-empty>
            </div>
        </div>
        <div class="luckysheet_right" >
            <vxe-form :inline="true" vertical :data="queryFormData" :rules="queryformRules"
                @submit="StartGenerateReport" style="margin-left: 10px;"   
            >
            <vxe-form-item title="型号" field='ItemNO' align="right" :span="24">
                    <template #default="{ data }">
                        <el-select v-model="data.ItemNO" filterable size="small" remote :remote-method="GetItems" :style="{ width: '100%' }"
                        @change="SelectItem"
                            :loading="itemListLoading" reserve-keyword clearable placeholder="型号选择">
                            <el-option v-for="(item, index) in ItemList" :key="index" :label="item.CITEM_NO"
                                :value="item.CITEM_ID">
                            </el-option>
                        </el-select>
                    </template>
                </vxe-form-item>
                <vxe-form-item title="报告" field='ReportName' align="right" :span="24">
                    <template #default="{ data }">
                        <el-input  size="small" v-model="data.ReportName" readonly
                            placeholder="选择料号后显示报告"></el-input>
                        <!-- <el-input :style="{ width: '100%' }" v-model="data.ReportName" size="small"
                             readonly placeholder="选择料号后显示报告">
                        </el-input> -->
                    </template>
                </vxe-form-item>
                <vxe-form-item title="周期" field='Period' align="right" :span="24">
                    <template #default="{ data }">
                        <el-input  size="small" clearable v-model="data.Period"
                            placeholder="周期填写"></el-input>
                    </template>
                </vxe-form-item>

                <vxe-form-item title="订单号" field='SONO' align="right" :span="24">
                    <template #default="{ data }">
                        <el-select v-model="data.SONO" filterable size="small" remote :remote-method="GetSos" :style="{ width: '100%' }"
                            :loading="soListLoading" reserve-keyword clearable placeholder="订单选择"
                            @change="SelSoChange">
                            <el-option v-for="(item, index) in SoList" :key="index" :label="item.CSO_NO"
                                :value="item.CSO_NO">
                            </el-option>
                        </el-select>
                    </template>
                </vxe-form-item>
                
                <vxe-form-item span="24" align="left" :span="24">
                    <template #default="{ data }">
                        <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                            content="预览" placement="top">
                          <vxe-button  size="small" content="① 预览" status='primary' type="submit"></vxe-button>
                        </el-tooltip>
                        <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip"
                                effect="dark" content="生成出货报告" placement="top">
                            <vxe-button 
                            :loading="GenerateSubmitLoading" size='small' content="② 提交生成" status="success"
                            @click="GenerateReportSubmit" ></vxe-button>
                        </el-tooltip>
                    </template>
                </vxe-form-item>
            </vxe-form>
            <div v-show="exportParams.length<1 ? false : true">
                <el-divider content-position="left">
                    <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                        content="数据源中配置了以下入参(itemno[型号]、sono[订单号]、period[周期]、filereportno[报告编号]、filetempno[excel模板编号])的会自动传参，其余的需手动填写"
                         placement="top">
                        <div class = "el-icon-info"></div>
                    </el-tooltip>
                    需要额外填写的参数
                </el-divider>
            </div>
            <!-- <vxe-form :data="exportParamItemsDatas" :items="exportParamItems" titleColon :loading="exportParamLoading">
            </vxe-form> -->
            <vxe-form vertical
             :loading="exportParamLoading">
                <vxe-form-item v-for="(item, index) in exportParams" :key="item.value+index"
                 :title="'('+item.key+')'+item.desc+':'" :field="item.key">
                    <div v-if="item.desc.includes('图片')">
                        <vxe-input style="width:100%" v-model="item.value" 
                            placeholder="请上传图片" :loading="item.uploadPicLoading">
                            <template #suffix>
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" 
                                content="上传图片" placement="top">
                                <vxe-button @click="UploadPic(item,index)" :loading="item.uploadPicLoading"
                                mode="text" icon="vxe-icon-upload"></vxe-button>
                            </el-tooltip>
                            </template>
                        </vxe-input>
                    </div>
                     <div v-else>
                        <vxe-input v-model="item.value" />
                    </div>
                </vxe-form-item>
            </vxe-form>
        </div>

    </div>
 
</template>

<script>
import { VXETable } from 'vxe-table'
import LuckyExcel from 'luckyexcel'
import sheetCell from '@/common/utils/demoData/sheetCell.js'
import sheetFormula from '@/common/utils/demoData/sheetFormula.js'
import sheetConditionFormat from '@/common/utils/demoData/sheetConditionFormat.js'
import sheetTable from '@/common/utils/demoData/sheetTable.js'
import sheetComment from '@/common/utils/demoData/sheetComment.js'
import sheetPivotTableData from '@/common/utils/demoData/sheetPivotTableData.js'
import sheetPivotTable from '@/common/utils/demoData/sheetPivotTable.js'
import sheetSparkline from '@/common/utils/demoData/sheetSparkline.js'
import sheetChart from '@/common/utils/demoData/sheetChart.js'
import sheetPicture from '@/common/utils/demoData/sheetPicture.js'
import sheetDataVerification from '@/common/utils/demoData/sheetDataVerification.js'
import {
   GetItemInfo,GetSoInfo,GenerateReports, GetItemLinkReport
  ,GetReports,GetReportDataSource
  ,ExportExcel,GetExportDatas,UploadPic,UploadExcel } from "./Api";
import { Loading } from 'element-ui';
export default {
    name: 'GenerateSheetDesign',
    props: ["Reports","Items","Sos","QueryInfo","Back"],
    data() {
        return {
            queryFormData: {
                ReportID: null,
                ItemNO: "",
                SONO: "",
                Period: "",
                ReportName:""
            },
            queryformRules:{
                ReportID: [
                    { required: true, message: '请选择报告', trigger: 'blur' }
                ],
                ReportName: [
                    { required: true, message: '请选择料号', trigger: 'blur' }
                ],
                ItemNO: [
                    { required: true, message: '请选择型号', trigger: 'blur' }
                ],
                SONO: [
                    { required: false, message: '请选择订单号', trigger: 'blur' }
                ],
                Period: [
                    { required: true, message: '请填写周期', trigger: 'blur' }
                ]

            },
            ReportList: [],
            ReportListLoading: false,
            ItemList: [],
            itemListLoading: false,
            SoList: [],
            soListLoading: false,
            exportParams:[],//导出加载的参数
            exportParamLoading: false,//导出加载参数时加载
            // exportParamItemsDatas: null,//导出传参动态值
            // exportParamItems: null,//导出传参动态项目
            exportLists: [],//文件列表
            currFile: null,//当前文件
            currFileKey: null,//当前选中文件的key
            GenerateSubmitLoading:false,//生成报告loading
            uploadPicLoading:false,
        }
    },
    mounted() {
        console.log(this.Reports);
        if(this.Reports!=undefined){
            this.ReportList = this.Reports;
        }
        if(this.Items!=undefined){
            this.ItemList = this.Items;
        }
        if(this.Sos!=undefined){
            this.SoList = this.Sos;
        }
        if(this.QueryInfo!=undefined){
            //this.queryFormData = this.QueryInfo; 
        }
    },
    methods: {
        async Exit(){
            const res = await VXETable.modal.confirm(`是否放弃生成！`);
            if(res=="confirm"){
                this.Back()
            }
        },

        SelectItem(value){
            GetItemLinkReport(value).then(rst=>{
                if(rst.data.Success){
                    this.queryFormData.ReportID = rst.data.Datas.CID;
                    this.queryFormData.ReportName = rst.data.Datas.CNAME;
                    
                }
                else{
                    this.queryFormData.ReportID = 0
                    this.queryFormData.ReportName = ""
                    this.$message.error(rst.data.Content)
                }
            })
        },

        GetReports(query) {
            this.ReportList = [];
            this.ReportListLoading = true;
            GetReports({ Condition: query, PageIndex: 1, PageSize: 100 }).then(rst => {
                if (rst.data.Success) {
                    this.ReportList = rst.data.Datas
                }
                else {
                    this.$message.error(rst.data.msg)
                }
            }).finally(() => {
                this.ReportListLoading = false;
            })
        },
        GetItems(query) {
            this.ItemList = [];
            this.itemListLoading = true;
            GetItemInfo({ Condition: query }).then(rst => {
                if (rst.data.Success) {
                    this.ItemList = rst.data.Datas
                }
                else {
                    this.$message.error(rst.data.msg)
                }
            }).finally(() => {
                this.itemListLoading = false;
            })
        },
        GetSos(query) {
            this.SoList = [];
            this.soListLoading = true;
            GetSoInfo({ Condition: query, ItemNo: this.queryFormData.ItemNO }).then(rst => {
                if (rst.data.Success) {
                    this.SoList = rst.data.Datas
                }
                else {
                    this.$message.error(rst.data.msg)
                }
            }).finally(() => {
                this.soListLoading = false;
            })
        },
        SelSoChange(value){
            console.log(value);
            var soinfo = this.SoList.find(x=>x.CSO_NO==value)
            console.log(soinfo);
            this.ItemList = [{CITEM_NO:soinfo.CITEM_NO}]
            this.queryFormData.ItemNO = soinfo.CITEM_NO
        },
        StartGenerateReport() {
            if (this.queryFormData.ReportID == null) {
                this.$message.error("请选择要生成的报告！")
                return;
            }
            this.PreviewReportAllFile(this.queryFormData.ReportID);
        },
        PreviewReportAllFile(ReportID) {
            this.currFile = null;
            this.exportLists = [];
            // this.exportParamItems = null;
            this.exportParams = [];
            // this.exportParamItemsDatas = null;
            this.exportParamLoading = true;
            // this.uploadPicUrl = '';
            GetReportDataSource(ReportID).then(rst => {
                if (rst.data.Success) {
                    console.log(rst);
                    var params = rst.data.Datas.TotalArgs;
                    this.exportLists = rst.data.Datas.TempList.map((item) => {
                        return {
                            CTEMP_ID:item.CID,
                            CKEY: item.CCODE + '|' + item.CNAME,
                            CCODE: item.CCODE,
                            CNAME: item.CNAME,
                            CFILE: null,
                            CURL: '',
                            SaveLoading:false,
                            DownloadLoading:false,
                            FileCode:'',//数据源生成的文件编号
                        }
                    });
                    // var formdata = {};
                    // var formitems = [];
                    // params.forEach(item => {
                    //     formdata[item.key] = item.value;
                    //     formitems.push({
                    //         title: item.desc,
                    //         field: item.key,
                    //         span: 20,
                    //         align: 'right',
                    //         itemRender: {
                    //             name: 'VxeInput',
                    //             props: { placeholder: `请输入${item.desc}` }
                    //         }
                    //     });
                    // })
                    // params[4].value = 'asdasdasdasd';
                    this.exportParams = params.map(item=>{
                        switch(item.key){
                            case 'itemno':
                                // item.value = this.queryFormData.ItemNO
                                return undefined;
                                // break;
                            case 'sono':
                                // item.value = this.queryFormData.SONO
                                return undefined;
                                // break;
                            case 'period':
                                // item.value = this.queryFormData.Period
                                return undefined;
                                // break;
                            case 'filereportno':
                                // item.value = this.ReportList.find(item=>item.CID==this.queryFormData.ReportID).CREPORT_NO
                                return undefined;
                                // break;
                            case 'filetempno':
                                return undefined;
                                // break;
                        }
                        return {
                            ...item,
                            uploadPicLoading:false
                        }
                    }).filter(x=>x!=undefined);
                    // console.log(this.exportParams);
                    
                    // this.exportParamItems = formitems;
                    // this.exportParamItemsDatas = formdata;
                    if(this.exportLists.length>0){
                        this.CurrFileChangeClick({label:this.exportLists[0].CKEY});
                    }
                } else {
                    this.$message.error(rst.data.msg);
                }
            }).finally(() => {
                this.exportParamLoading = false;
            });
        },
        CurrFileChangeClick(value){
            // console.log(value);
            // value.label
            // if(this.currFile==this.exportLists[this.currFileKey])return;
            // var file = this.exportLists[this.currFileKey]
            this.PreviewFile(value.label)
        },
        // CurrFileChange(sel) {
        //     this.PreviewFile(sel)
        // },
        PreviewFile(selfile,isreload=false) {
            var selfileinfo = this.exportLists.find(item => item.CKEY === selfile);
            this.currFile = selfileinfo;
            var FileCode = selfileinfo.CCODE;
            var FileName = selfileinfo.CNAME;
            var param = {}
            param['itemno'] = this.queryFormData.ItemNO;
            param['sono'] = this.queryFormData.SONO;
            param['period'] = this.queryFormData.Period;
            param['filereportno'] = this.ReportList.find(item=>item.CID==this.queryFormData.ReportID).CREPORT_NO;
            param['filetempno'] = selfileinfo.CCODE;
            this.exportParams.forEach(item => {
                        param[item.key] = item.value;
                    })
            var datas = {
                TemplateNo: FileCode,
                Parameter: param
            }
            if (selfileinfo.CFILE == null||isreload==true) {
                var loadinginstanse = Loading.service({
                    target: '.luckeysheetcontainer',
                    fullscreen: false,
                    text: '表格加载中......',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0,0,0,0.7)'
                })
                selfileinfo.DownloadLoading=true;
                ExportExcel(datas).then(rst => {
                    if (rst.type == "application/json") {
                        var jsonrst = ''
                        var reader = new FileReader();
                        reader.readAsText(rst);
                        reader.onload = () => {
                            jsonrst = JSON.parse(reader.result);
                            this.$message.error(FileName + "\n" + jsonrst.Content)
                        }
                    }
                    else {
                        //TODO,加载Excel到页面当中
                        selfileinfo.CFILE = new File([rst], selfileinfo.CNAME, { type: 'application/octet-stream' });
                        this.LoadExcel(selfileinfo.CFILE)
                        GetExportDatas(datas).then(rst=>{
                            console.log(selfileinfo.CNAME+'数据集信息:');
                            console.log(rst.data.Datas);
                            if(rst.data.Datas.报告文件编号!=undefined&&rst.data.Datas.报告文件编号.length>0&&rst.data.Datas.报告文件编号[0].文件编号!=undefined){
                                selfileinfo.FileCode = rst.data.Datas.报告文件编号[0].文件编号
                            }
                        })
                    }
                }).finally(() => {
                    loadinginstanse.close();
                    selfileinfo.DownloadLoading=false;
                });
            }
            else{
                this.LoadExcel(selfileinfo.CFILE)
            }
        },
        ReloadFile(item){
            console.log(item);
            console.log(this.currFile);
            if(item==this.currFile){
                this.PreviewFile(item.CKEY,true)
            }
        },
        LoadExcel(file) {
            LuckyExcel.transformExcelToLucky(file, (exportJson, luckysheetfile) => {
                if (exportJson.sheets == null || exportJson.sheets.length == 0) {
                    this.$notify.info({
                        title: '提示',
                        message: "读取excel文件内容失败，当前不支持xls文件！"
                    })
                    // alert("读取excel文件内容失败，当前不支持xls文件！");
                    return;
                }

                luckysheet.destroy();
                luckysheet.create({
                    container: 'luckysheet', //luckysheet是容器id
                    showinfobar: false,
                    lang: 'zh', // 设定表格语言
                    data: exportJson.sheets,
                    title: exportJson.info.name,
                    userInfo: exportJson.info.name.creator,
                    showsheetbarConfig: {
                        add: false,
                    },

                });
            });
        },
        /**
         * 上传图片
         */
        UploadPic(item,index) {
        VXETable.readFile({
            types: ['png']
        }).then(file=>{
            // console.log(file.file.name);
            // this.uploadPicUrl = file.file.name
            var datas = new FormData();
            datas.append('file',file.file)
            item.uploadPicLoading = true;
            UploadPic(datas).then(rst=>{
                if(rst.data.Success){
                    console.log('图片上传成功');
                    console.log(item);
                    console.log(index);
                    item.value = rst.data.Datas;
                }else{
                this.$message.error(rst.data.msg);
                }
            }).finally(()=>{
                item.uploadPicLoading = false;
            })
            }).finally(()=>{
            })
        },
        /**
         * 上传Excel
         * @param  file 选中的文件对象(引用类型，方法里面要对里面属性赋值的)
         */
        UploadExcel(fileinfo) {
            if(fileinfo==null||fileinfo.CFILE==null){
                this.$message.error("文件不能为空！")
                return
            }
            fileinfo.SaveLoading = true;
            var datas = new FormData();
            datas.append('file',fileinfo.CFILE)
            this.uploadPicLoading = true;
            UploadExcel(datas).then(rst=>{
                if(rst.data.Success){
                    fileinfo.CURL = rst.data.Datas;
                }else{
                this.$message.error(rst.data.msg);
                }
            }).finally(()=>{
                fileinfo.SaveLoading = false;
            })
        },
        /**
         * 生成出货报告
         */
        async GenerateReportSubmit(){
            if(this.exportLists==null||this.exportLists.length<1){
                this.$message.error(`暂无文件可生成！`);
                return;
            }
        var generrr = this.exportLists.find(x=>x.CFILE==null);
        if(generrr!=undefined){
            this.$message.error(`文件${generrr.CNAME}未生成成功!生成报告需保证文件都生成成功！`);
            return;
        }
        var nosave = this.exportLists.filter(x=>x.CURL=='');
        if(nosave.length>0){
            const res = await VXETable.modal.confirm(`${nosave.length}个文件未确认，是否自动确认！`);
            if(res=="confirm"){
                //如果点击自动确认，遍历后上传
                this.exportLists.forEach(item=>{
                if(item.CURL==''){
                    this.UploadExcel(item)
                }
                })
                this.$message.info("请等待文件的星号都变绿后再次点击提交生成！");
                return
            }
            else{
                return;
            }
        }
        this.GenerateSubmitLoading = true;
        //调用生成报告接口
        console.log('exportLists');
        console.log(this.exportLists);
        console.log('exportParams');
        console.log(this.exportParams);
        
        var postdata = {
            ReportID:this.queryFormData.ReportID,
            SoNO:this.queryFormData.SONO,
            itemId:this.queryFormData.ItemNO,
            Period:this.queryFormData.Period,
            FileList:this.exportLists.map((item)=>{
                return{
                    TempName:item.CNAME,
                    FilePath:item.CURL,
                    TempCode:item.CCODE,
                    FileCode:item.FileCode, 
                    TempID:item.CTEMP_ID
                    }
                }),
            ParamList:this.exportParams
        }
        console.log(postdata);
        GenerateReports(postdata).then(rst=>{
            if(rst.data.Success){
            this.$message.success(rst.data.msg)
            this.Back();
            }
            else{
            this.$message.error(rst.data.msg)
            }
        }).finally(()=>{
            this.GenerateSubmitLoading = false;
        })
        
        },
    }
}
</script>
<style lang="scss">

#GenerateSheetDesign {
    background: white;
    height: calc(100vh - 105px) !important;
    .el-tabs__content {
        overflow: hidden;
        position: relative;
        display: none;
    }
   .fa-caret-left{
    display: none;
   }
   .fa-caret-right{
    display: none;
   }
    .importFileBtn {
        height: 35px;
        padding: 5px;

        /* 主按钮的样式自定义 */
        input[type="file"]::file-selector-button {
            font-size: 16px !important;
            height: 2rem;
            color: #fff;
            border-radius: .25rem;
            border: 1px solid #2a80eb;
            background-color: #2a80eb;
            cursor: pointer;
        }
    }
}
</style>
<style lang="scss" scoped>
#GenerateSheetDesign {
    position: relative;
    height: 100vh;
    :deep(.el-tabs__nav .el-tabs__item:first-child>span) {
        display: inline;
    }
    .TitleContainer{
        display: flex;
        background-color: white;
        width: 100%;
        .filelistcontainer {
            background-color: white;
            overflow-x: auto;
            overflow-y: hidden;
        }   
    } 
     
    .downloadingCla {
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000000;
        position: absolute;
        left: 0px;
        top: 0px;
        bottom: 0px;
        right: 0px;
        background: rgba(255, 255, 255, 0.8);
        text-align: center;
        font-size: 40px;
    }

    .luckysheet_right {
        position: absolute;
        right: 0px;
        background: #fff;
        top: 40px;
        bottom: 2px;
        width: 15%;
        overflow-x: auto;
        
        height: calc(100vh - 145px) !important;
    }

    ::v-deep #luckysheet {
        margin: 0px;
        padding: 0px;
        position: absolute;
        left: 0px;
        top: 40px;
        bottom: 0px;
        width: 85%;

        .luckysheet {
            // 防止内容溢出
            height: calc(100vh - 145px) !important;
            font-size: 12px;
            border: 1px solid #e5e5e5;
            background: #fff;
        }

        .luckysheet-wa-editor {
            height: 32px;
            background: #fafafc;
            padding: 5px 0 3px 10px;
            border-bottom: 1px solid #d4d4d4;
            white-space: wrap !important;
            transition: all .2s;
            overflow-x: auto;
        }

        #luckysheet_info_detail {
            margin: 0;
            padding: 0px 5px;
            height: 50px;
            display: flex;
            align-items: center;
            background: #fff;
            box-shadow: 0 -1px 0 0 #e6e7e8;
            border-bottom: 1px solid #d4d4d4;

            #luckysheet_info_detail_title,
            .luckysheet-share-logo {
                display: none !important;
            }
        }

        .luckysheet-sheet-area {
            // 底部按钮
        }
    }
}
</style>