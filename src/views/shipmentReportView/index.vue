<template>
    <div id="shipmentReportView">
        <div class="TitleContainer" >
            <vxe-button :style="{ position: 'relative', left: '0px', top: '0px', width: '130px', height: '48px' }"
                icon="el-icon-back" type="text" content="返回" @click="Exit" />
            <div :style="{ alignContent: 'center' }">{{ Title }}|{{ currFileName }}</div>
            <div :style="{ alignContent: 'center', marginLeft: 'auto', marginBottom: '10px' }">
                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" content="上传其它文件"
                    placement="top">
                    <vxe-button v-show="AllowUpload" :loading="UploadFileLoading" content="上传其它文件" icon="el-icon-upload" size="mini"
                        status="primary" @click="UploadOtherFiles"></vxe-button>
                </el-tooltip>
                <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" content="保存变更"
                    placement="top">
                    <vxe-button v-show="AllowUpload" :loading="SaveLoading" content="保存变更" icon="el-icon-view" size="mini"
                        status="success" @click="Save"></vxe-button>
                </el-tooltip>
            </div>
        </div>
        <div class="luckeysheetcontainer">
            <div id="luckysheet"></div>
            <!-- <div v-else>
                <el-empty description=""></el-empty>
            </div> -->
        </div>
        <div class="luckysheet_right">
            <vxe-table border resizable ref="FileDataTable" :data="FileLists" highlight-current-row
                @current-change="FileSelect" :row-config="{ useKey: true }" :column-config="{ useKey: true }">
                <vxe-column field="TempName" title="文件" type="html" align="center"></vxe-column>
                <!-- <vxe-column field="FileCode" title="文件编号" type="html" align="center"></vxe-column> -->
                <vxe-column title="操作" fixed="right" align="center">
                    <template #default="{ row }">
                        <div :style="{ display: flex }">
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark"
                                content="预览Bak文件" placement="top">
                                <vxe-button v-show="row.BakFilePath.length > 0" :loading="row.DownLoading" content="Bak"
                                    icon="el-icon-view" mode="text" status="primary"
                                    @click=viewBakFile(row)></vxe-button>
                            </el-tooltip>
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark"
                                content="上传Bak文件" placement="top">
                                <vxe-button v-show="AllowUpload" :loading="row.DownLoading" content="上传Bak"
                                    icon="el-icon-upload" mode="text" status="warning"
                                    @click=uploadBakFile(row)></vxe-button>
                            </el-tooltip>
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark" content="删除"
                                placement="top">
                                <vxe-button v-show="AllowUpload && row.TempID == 0" :loading="row.DownLoading"
                                    content="删除" icon="el-icon-delete" style="color: red;" mode="text" status="error"
                                    @click=DeleteFile(row)></vxe-button>
                            </el-tooltip>
                            <el-tooltip :open-delay="500" :hide-after="5000" class="tooltip" effect="dark"
                                content="查看\下载" placement="top">
                                <vxe-button v-show="AllowUpload && row.TempID == 0" content="查看" icon="el-icon-view"
                                    mode="text" status="success" @click=viewOtherFile(row)></vxe-button>
                            </el-tooltip>
                        </div>
                    </template>
                </vxe-column>
            </vxe-table>
        </div>

    </div>

</template>

<script>
import $ from 'jquery';
import 'jquery-mousewheel';
window.$ = window.jQuery = $;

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
    GetItemInfo, GetSoInfo, GenerateReports
    , GetReports, GetReportDataSource, UpdateReportsFile
    , ExportExcel, UploadPic, UploadExcel, UploadFile
} from "./Api";
import { Loading } from 'element-ui';

import { loadLuckysheet } from '@/util/luckysheet-loader';

export default {
    name: 'shipmentReportView',
    props: ["FileLists", "Title", "Back", "AllowUpload", "ReportInfo"],
    data() {
        return {
            // fileList:[],//文件列表
            currFile: null,//选中文件
            currFileName: "",
            SaveLoading: false,
            UploadFileLoading: false,

            tableData: [],
        }
    },
    mounted() {

    },
    methods: {

    

        Exit() {
            this.Back()
        },
        Save() {
            // console.log(this.FileLists);
            this.SaveLoading = true;
            // console.log(this.FileLists);
            // console.log(this.ReportInfo);
            // this.curReport.CFILES_LISTS = filelists;
            // this.ReportInfo.CFILES = JSON.stringify(this.FileLists);
            UpdateReportsFile({
                CID: this.ReportInfo.CID,
                FileLists: this.FileLists
            }).then(rst => {
                if (rst.data.Success) {
                    this.$message.success(rst.data.msg)
                    this.Back();
                }
                else {
                    this.$message.error(rst.data.msg)
                }
            }).finally(() => {
                this.SaveLoading = false;
            })
        },
        uploadBakFile(row) {
            // this.$alert("功能开发中")
            VXETable.readFile({
                types: ['xlsx']
            }).then(file => {
                var datas = new FormData();
                datas.append('file', file.file)
                row.uploadLoading = true;
                UploadExcel(datas).then(rst => {
                    if (rst.data.Success) {
                        console.log('文件上传成功');
                        // console.log(item);
                        // console.log(index);
                        row.BakFilePath = rst.data.Datas;
                    } else {
                        this.$message.error(rst.data.msg);
                    }
                }).finally(() => {
                    row.uploadLoading = false;
                })
            }).finally(() => {
            })
        },
        viewBakFile(row) {
            this.currFile = row;
            this.currFileName = row.TempName + '_Bak';
            if (row.CBAKFILE == null) {
                //下载文件body
                fetch(row.BakFilePath).then(res => {
                    if (res.ok == true) {
                        return res.blob();
                    } else {
                        throw new Error(`${res.status} ${res.statusText}`);
                    }
                }).then(blob => {
                    console.log(blob);
                    row.CBAKFILE = new File([blob], row.TempName, { type: 'application/octet-stream' });
                    this.LoadExcel(row.CBAKFILE);
                }).catch(err => {
                    this.$message.error(err);
                })
            }
            else {
                this.LoadExcel(row.CBAKFILE);
            }
        },
        FileSelect({ row }) {
            this.currFile = row;
            this.currFileName = row.TempName;
            if (row.FileType != null && row.FileType != "" && row.FileType != "xlsx") {
                // console.log('打开文件');
                // window.open(row.FilePath)
                return;
            } else {

                this.fetchFileFromUrl("http://192.168.49.16:9001" + row.FilePath, '1.xlsx').then(file => {




            let name = file.name;

            LuckyExcel.transformExcelToLucky(file, (exportJson, luckysheetfile) => {

                if (exportJson.sheets == null || exportJson.sheets.length == 0) {
                    this.$notify.info({
                        title: '提示',
                        message: "读取excel文件内容失败，当前不支持xls文件！"
                    })
                    // alert("读取excel文件内容失败，当前不支持xls文件！");

                    return;
                }
                console.log(exportJson.sheets);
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
                        print:false, // '打印'
                    },
                    hook: { // 表格扩展
                        // cellEditBefore: (cell) => {
                        //     console.info(cell, 'cell');
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')


                        // },
                        rangeSelect: (cell) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            console.info(arr.textContent);
                            this.tableData.forEach(element => {
                                if (element.index == this.name)
                                console.log(element);
                                element.id=0
                                   element.Cell = arr.textContent
                                // element.ObjectName = ''

                                // element.Expression = ''

                                // element.Type = ''
                                // element.Field = []

                            });

                        },
                        rangeMoveAfter: (cell) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            console.info(arr.textContent);
                            console.info(cell, 'cell2');
                        },
                        workbookCreateAfter: (cell) => {
                            this.GetBinding(this.data.CID)
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            this.tableData = []

                            console.log(cell);
                           
                            
                            if (cell?.data && cell?.data.length > 0) {
                                cell.data.forEach((element, index) => {
                                    if (element.status == '1') {
                                        this.name = element.index
                                    }
                   
                                    this.tableData.push({
                                        name: element.name,
                                        index: element.index,
                                        Cell: '',
                                        Expression: '',
                                        ListModel: 0,
                                        BucketName: '',
                                        IsPage: false,
                                        ObjectName: '',
                                        Type: '',
                                        Field: [],
                                        id:0,
                                        data: [],
                                        
                                    })
                                });

                                console.log(this.tableData);
                            }


                            console.info(cell, 'cell23', this.tableData);
                        },
                        sheetMoveAfter: (cell) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            console.info(arr.textContent);
                            console.info(cell, 'cell4444');
                        },
                        sheetEditNameBefore: (cell) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            console.info(arr.textContent);
                            console.info(cell, 'cell4444');
                        },
                        sheetDeactivateAfter: (cell) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            console.info(arr.textContent);
                            console.info(cell, 'cell4442324');
                        },
                        sheetActivate: (index,) => {
                            var arr = document.getElementById('luckysheet-helpbox-cell')
                            this.name = index
                        },
                    }
                });

                var shts = luckysheet;
                console.log(shts.getCellValue(0, 2));
            });


        })

                // if (row.CFILE == null) {
                //     console.log("row.FilePath", row.FilePath);
                //     //下载文件body
                //     fetch("http://192.168.49.16:9001" + row.FilePath).then(res => {
                //         if (res.ok == true) {
                //             return res.blob();
                //         } else {
                //             throw new Error(`${res.status} ${res.statusText}`);
                //         }
                //     }).then(blob => {
                //         console.log(blob);

                //         row.CFILE = new File([blob], row.TempName, { type: 'application/octet-stream' });
                //         this.LoadExcel(row.CFILE);

                //     }).catch(err => {
                //         this.$message.error(err);
                //     })
                // }
                // else {
                //     this.LoadExcel(row.CFILE);
                // }
            }
        },
        viewOtherFile(row) {
            window.open(row.FilePath)
        },

        fetchFileFromUrl(url, filename) {
            return fetch(url)
                .then(response => response.blob()) // 将响应转换为Blob
                .then(blob => new File([blob], filename, { type: 'application/octet-stream' })); // 创建File对象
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

                

                //const luckysheet = await loadLuckysheet()
                console.log("luckysheet实例", luckysheet)

                if (window.luckysheet?.destroy) {
                        window.luckysheet.destroy();          // 清理旧实例（有 destroy 再调用）
                }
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
                    hook: { // 表格扩展
                        // cellEditBefore: (cell) => {
                        //     console.info(cell, 'cell');
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')


                        // },
                        // rangeSelect: (cell) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     console.info(arr.textContent);
                        //     this.tableData.forEach(element => {
                        //         if (element.index == this.name)
                        //         console.log(element);
                        //         element.id=0
                        //            element.Cell = arr.textContent
                        //         // element.ObjectName = ''

                        //         // element.Expression = ''

                        //         // element.Type = ''
                        //         // element.Field = []

                        //     });

                        // },
                        // rangeMoveAfter: (cell) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     console.info(arr.textContent);
                        //     console.info(cell, 'cell2');
                        // },
                        // workbookCreateAfter: (cell) => {
                        //     this.GetBinding(this.data.CID)
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     this.tableData = []

                        //     console.log(cell);
                           
                            
                        //     // if (cell?.data && cell?.data.length > 0) {
                        //     //     cell.data.forEach((element, index) => {
                        //     //         if (element.status == '1') {
                        //     //             this.name = element.index
                        //     //         }
                   
                        //     //         this.tableData.push({
                        //     //             name: element.name,
                        //     //             index: element.index,
                        //     //             Cell: '',
                        //     //             Expression: '',
                        //     //             ListModel: 0,
                        //     //             BucketName: '',
                        //     //             IsPage: false,
                        //     //             ObjectName: '',
                        //     //             Type: '',
                        //     //             Field: [],
                        //     //             id:0,
                        //     //             data: [],
                                        
                        //     //         })
                        //     //     });

                        //     //     console.log(this.tableData);
                        //     // }


                        //     console.info(cell, 'cell23', this.tableData);
                        // },
                        // sheetMoveAfter: (cell) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     console.info(arr.textContent);
                        //     console.info(cell, 'cell4444');
                        // },
                        // sheetEditNameBefore: (cell) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     console.info(arr.textContent);
                        //     console.info(cell, 'cell4444');
                        // },
                        // sheetDeactivateAfter: (cell) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     console.info(arr.textContent);
                        //     console.info(cell, 'cell4442324');
                        // },
                        // sheetActivate: (index,) => {
                        //     var arr = document.getElementById('luckysheet-helpbox-cell')
                        //     this.name = index
                        // },
                    }
                });

                //var shts = luckysheet;
            });
        },
        DeleteFile(row) {
            this.$confirm('是否删除?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.FileLists = this.FileLists.filter(item => item !== row);
                this.$message({
                    type: 'success',
                    message: '删除成功!'
                });
            }).catch(() => {
            })
        },
        UploadOtherFiles() {
            VXETable.readFile({
                // types: ['xlsx']
            }).then(file => {
                console.log(file);
                var datas = new FormData();
                datas.append('file', file.file)
                this.UploadFileLoading = true;
                UploadFile(datas).then(async rst => {
                    if (rst.data.Success) {
                        console.log('文件上传成功');
                        var filename = file.file.name;
                        var filepath = rst.data.Datas;
                        console.log(filename);
                        console.log(filepath);

                        var newfile = {
                            FilePath: filepath,
                            TempName: filename,
                            FileType: filename.split('.')[1],
                            BakFilePath: "",
                            CFILE: null,
                            TempCode: "",
                            TempID: 0,
                        }
                        this.FileLists = [...this.FileLists, newfile]

                        console.log(this.FileLists);

                    } else {
                        this.$message.error(rst.data.msg);
                    }
                }).finally(() => {
                    this.UploadFileLoading = false;
                })
            }).finally(() => {
            })
        }
    }
}
</script>
<style lang="scss">
#shipmentReportView {
    background: white;
    height: calc(100vh - 105px) !important;

    .el-tabs__content {
        overflow: hidden;
        position: relative;
        display: none;
    }

    .fa-caret-left {
        display: none;
    }

    .fa-caret-right {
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

    .vxe-table--body-wrapper {
    height: calc(100vh - 315px);
  }
}
</style>
<style lang="scss" scoped>
#shipmentReportView {
    position: relative;
    height: 100vh;

    .luckysheet_right {
        position: absolute;
        right: 0px;
        background: #fff;
        top: 40px;
        bottom: 2px;
        width: 20%;
        overflow-x: auto;
        height: calc(100vh - 155px) !important;
    }

    .TitleContainer {
        display: flex;
        background-color: white;
        width: 100%;
        

        .filelistcontainer {
            background-color: white;
            overflow-x: auto;
            overflow-y: hidden;
        }
    }

    ::v-deep #luckysheet {
        margin: 0px;
        padding: 0px;
        position: absolute;
        left: 0px;
        top: 40px;
        bottom: 0px;
        width: 80%;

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