<template>
    <div class="VRSDetections">
        <div class="box-container-vrs-top">
            <vxe-toolbar class="toolbarCla" ref="xToolbar">
                <template #tools>
                    <el-row style="margin-bottom:10px;width:100%">
                        <el-col :span="5">
                            <span style="color: #333; font-size: 14px">机台类型&ensp;</span>
                            <el-select style="width: 180px;" size="small" v-model="selectDeviceType"
                                @change="GetAll">
                                <el-option v-for="item in deviceType" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>
                        </el-col>

                        <el-col :span="5">
                            <span style="color: #333; font-size: 14px">机台编号&ensp;</span>
                    <el-select style="width: 180px;" size="small" v-model="selectDevice" @change="GetAll">
                        <el-option v-for="item in deviceList" :key="item" :label="item" :value="item">
                        </el-option>
                    </el-select>
                        </el-col>

                        <el-col :span="9">
                            <span style="color: #333; font-size: 14px">&ensp;&ensp;物料编号&ensp;</span>
                    <el-input style="width: 180px;" size="small" v-model="condition" placeholder="查询物料编号"
                        @keyup.enter.native="GetAll" />
                        </el-col>

                        <el-col :span="5" style="display: flex; justify-content: flex-end;align-items: center;">
                            <span style="color: #333; font-size: 14px">&ensp;&ensp;不良名称&ensp;</span>
                    <el-input style="width: 180px;" size="small" v-model="ngCode" placeholder="查询不良名称"
                        @keyup.enter.native="onSearch" />
                            
                    
                        </el-col>

                        

                    </el-row>

                    <el-row style="width:100%">
                        <el-col :span="5">
                            <span style="color: #333; font-size: 14px">&emsp;&emsp;层次&ensp;</span>
                            <el-input style="width: 180px;" size="small" v-model="layer" placeholder="查询层次"
                        @keyup.enter.native="onSearch" />
                        </el-col>
                        <el-col :span="5">
                            <span style="color: #333; font-size: 14px">检验结果&ensp;</span>
                    <el-select style="width: 180px;" size="small" v-model="selectResult" @change="GetAll">
                        <el-option v-for="item in resultList" :label="item" :value="item">
                        </el-option>
                        </el-select>
                        </el-col>
                        <el-col :span="9">
                            <span style="color: #333; font-size: 14px">&ensp;&ensp;检验时间&ensp;</span>

                    <vxe-input v-model="startTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                    &nbsp;-&nbsp;
                    <vxe-input v-model="endTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                    &nbsp;&nbsp;
                    
                        </el-col>

                        <el-col :span="5" style="display: flex; justify-content: flex-end;align-items: center;">
                            <el-button type="primary" size="small" icon="el-icon-search" @click="onSearch">查询</el-button>
                    <el-button type="info" @click="reset" size="small" icon="el-icon-refresh-right">
                        重置
                    </el-button>
                    <el-button type="info" @click="exportXlsx" size="small" icon="el-icon-download">
                        导出
                    </el-button>
                        </el-col>
                    </el-row>
                    

                    
                    

                    <!-- <el-button size="small" icon="el-icon-upload" @click="exportAllDataEvent">导出</el-button> -->
                </template>
            </vxe-toolbar>
        </div>
        <div class="box-container-vrs-bottom">
            <div class="box-container1-vrs">
                <el-card class="box-card-vrs">
                    <el-table :data="tableDataLeft" style="width: 100%;" height="100hv" class="el-table-css-height-vrs"
                        highlight-current-row @row-click="selectRecord" ref="tableDataLeft" show-summary
                        :summary-method="getSummaries">
                        <el-table-column type="index" prop="seq" label="序号" align="center"
                            width="60px"></el-table-column>
                        <el-table-column prop="CDEVICE_NAME" label="机台" align="center" width="90px"></el-table-column>
                        <el-table-column prop="CITEM_NO" label="产品" align="center" width="160px"></el-table-column>
                        <el-table-column prop="CLAYER" label="层次" align="center" width="50px"></el-table-column>
                        <el-table-column prop="CDISPLAY_NAME" label="检验用户" align="center"
                            width="80px"></el-table-column>
                        <el-table-column prop="CTEST_START_TIME" label="检验时间" align="center"
                            width="170px"></el-table-column>
                        <el-table-column prop="CPRINT_CODE" label="序号码" align="center" width="100px" sortable></el-table-column>
                        <el-table-column prop="CTEST_TIME" label="用时/s" align="center" width="80px"></el-table-column>
                        <el-table-column prop="CRESULT" label="检验结果" align="center" width="80px" fixed="right"></el-table-column>
                    </el-table>
                    <vxe-pager align="right" size="small" @page-change="pageChangeBasic" :page-sizes="[
                        { label: `10条/页`, value: 10 },
                        { label: `20条/页`, value: 20 },
                        { label: `50条/页`, value: 50 },
                        { label: `100条/页`, value: 100 },
                        { label: `200条/页`, value: 200 },
                        { label: `500条/页`, value: 500 },
                        { label: `1000条/页`, value: 1000 },
                    ]" :current-page.sync="pageIndex" :page-size.sync="pageSize" :total="totalRow" :layouts="[
                        'PrevPage',
                        'JumpNumber',
                        'NextPage',
                        'Sizes',
                        'Total',
                    ]">
                    </vxe-pager>
                </el-card>
            </div>

            <div class="box-container2-vrs">
                <el-card class="box-card-vrs">
                    <el-table :data="tableDataRight" style="width: 100%" height="100hv" class="el-table-css-height-vrs"
                        v-loading="subLoading" ref="tableDataRight">
                        <el-table-column prop="CDEFECT_NO" label="缺陷序号" align="center"></el-table-column>
                        <el-table-column prop="COORDINATE_X" label="不良坐标X" align="center"></el-table-column>
                        <el-table-column prop="COORDINATE_Y" label="不良坐标Y" align="center"></el-table-column>
                        <el-table-column prop="CPOSITION" label="单元位置" align="center"></el-table-column>
                        <el-table-column prop="CNG_NO" label="不良代码" align="center"></el-table-column>
                        <el-table-column prop="FLAG" label="真假点" align="center">
                            <template #default="{ row }">
                                <span
                                    :style="{ color: row.FLAG === '真点' ? 'brown' : row.FLAG === '假点' ? 'green' : 'inherit' }">
                                    {{ row.FLAG }}
                                </span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="operation" label="操作" align="center">
                            <template #default="{ row }">
                                <el-button v-if="row.FLAG == '真点'" size="mini" type="text"
                                    @click="previewPic(row)">预览图片</el-button>
                            </template>
                        </el-table-column>

                    </el-table>
                    <!-- <vxe-pager align="right" size="small" @page-change="pageChangeBasic" :page-sizes="[
                              { label: `10条/页`, value: 10 },
                              { label: `20条/页`, value: 20 },
                              { label: `50条/页`, value: 50 },
                              { label: `100条/页`, value: 100 },
                              { label: `200条/页`, value: 200 },
                              { label: `500条/页`, value: 500 },
                            ]" :current-page.sync="pageIndexRight" :page-size.sync="pageSizeRight" :total="totalRowRight" :layouts="[
                              'PrevPage',
                              'JumpNumber',
                              'NextPage',
                              'Sizes',
                            ]">
                            </vxe-pager> -->
                </el-card>
            </div>
        </div>

        <vxe-modal v-model="showModal" width="330" height="380" title="预览图片">
            <template #default>
                <el-image style="width: 300px; height: 300px; border-radius: 10px" :src="perviewPicBase64"
                    :preview-src-list="[
                        perviewPicBase64
                    ]">
                    <div slot="error" class="image-slot" style="margin-top: 140px ;margin-left: 120px;">
                        <div class="el-icon-picture-outline">无图片</div>
                    </div>
                </el-image>
            </template>
        </vxe-modal>

    </div>
</template>

<script>
import {
    GetVRSDetectionInfo,
    GetVRSDetectionDtlInfo,
    GetVRSDeviceList,
    GetImg
} from "./Api";
import dayjs from "dayjs";

import * as XLSX from 'xlsx';
import FileSaver from 'file-saver';

import axios from 'axios';

export default {
    name: 'VRSDetections',
    data() {
        return {
            result: "",
            condition: '', // 搜索条件
            tableDataLeft: [], // 左侧表格数据
            tableDataRight: [],// 右侧报警管控表格数据

            selectResult: "全部",
            resultList: ["全部", "合格", "不合格"],

            selectDevice: "全部",
            selectDeviceType: "全部",
            deviceList: [],
            deviceType: ["全部", "外层", "内层"],

            startTime: dayjs().startOf("date").subtract(0, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

            pageIndex: 1,
            pageSize: 50,
            totalRow: 0,

            pageIndexRight: 1,
            pageSizeRight: 1000,
            totalRowRight: 0,

            perviewPicBase64: "",
            showModal: false,
            subLoading: false,

            layer:"",
            ngCode:"",
        }
    },
    created() {
        this.GetAll()
        this.GetDevice()
    },
    updated() {

        this.$nextTick(() => {

            this.$refs.tableDataLeft.doLayout();

        });

    },
    methods: {

        exportXlsx() {

            GetVRSDetectionInfo({
                device: this.selectDevice,
                result: this.selectResult,
                condition: this.condition,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageIndex,
                pageSize: this.totalRow
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    const data = [['序号', '机台', '产品', '层次', '检验用户', '检验时间', '检验用时', '检验结果']]; // 表头

                    let count = 1
                    res.data.Datas.forEach(row => {
                        data.push([count++, row.CDEVICE_NAME, row.CITEM_NO, row.CLAYER, row.CUSER_CREATED, row.CTEST_START_TIME, row.CTEST_TIME, row.CRESULT]);
                    });

                    //console.log(data)

                    const ws = XLSX.utils.aoa_to_sheet(data);
                    const wb = XLSX.utils.book_new();

                    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

                    // 4. 生成文件并保存
                    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
                    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), 'VRS检修信息数据导出.xlsx');
                } else {
                    this.$message.error("导出失败")
                }
            })


        },

        reset() {
            this.selectDeviceType = "全部"
            this.selectDevice = "全部"
            this.selectResult = "全部"
            this.condition = ""
            this.pageIndex = 1
            this.pageSize = 50
            this.GetAll()
        },
        GetAll() {
            GetVRSDetectionInfo({
                deviceType: this.selectDeviceType,
                device: this.selectDevice,
                result: this.selectResult,
                layer: this.layer,
                ngCode: this.ngCode,
                condition: this.condition,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageIndex,
                pageSize: this.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                    this.totalRow = res.data.TotalRows
                }
            })
        },
        GetDevice() {
            GetVRSDeviceList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.deviceList = res.data.Datas
                }
            })
        },

        // 自定义合计方法
        getSummaries(param) {
            const { columns, data } = param;
            const sums = [];

            columns.forEach((column, index) => {
                if (index === 0) {
                    sums[index] = '合计';
                    return;
                }

                if (index === 6) {
                    sums[index] = '不合格率';
                    return;
                }

                if (index === 8) {
                    let count = 0
                    this.tableDataLeft.forEach(a => {
                        if (a.CRESULT == "不合格") {
                            count++
                        }
                    })
                    const avgDiscount = count / data.length;
                    sums[index] = (avgDiscount * 100).toFixed(2) + '%';
                    return;
                }

                const values = data.map(item => Number(item[column.property]));
                if (!values.every(value => isNaN(value))) {
                    // sums[index] = values.reduce((prev, curr) => {
                    //     const value = Number(curr);
                    //     if (!isNaN(value)) {
                    //         return prev + curr;
                    //     } else {
                    //         return prev;
                    //     }
                    // }, 0);
                    sums[index] = '';

                } else {
                    sums[index] = '';
                }
            });

            return sums;
        },

        onSearch() {
            this.pageIndex = 1
            this.GetAll()
        },
        pageChangeBasic() {
            this.GetAll()
        },
        selectRecord(row, column, event) {
            this.subLoading = true
            GetVRSDetectionDtlInfo({
                detectionId: row.CID,
                pageIndex: this.pageIndexRight,
                pageSize: this.pageSizeRight
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRight = res.data.Datas
                    this.totalRowRight = res.data.TotalRows
                }

                this.subLoading = false
            })
        },

        async previewPic(row) {
            this.perviewPicBase64 = ""

            // const res = await axios.get('http://192.168.49.17:6682/api/zl/VRSInfo/GetImg', {
            //     params: { serverImgPath: row.CSERVER_IMG_PATH }
            // });

            // //console.log("@@@", res.data.data.Datas)
            // if (res.data.code == 200 && res.data.data.Success) {
            //     //console.log("###", res.data.Datas)
            //     this.perviewPicBase64 = res.data.data.Datas
            // } else {
            //     this.$message.warning(res.data.data.Content)
            // }

            GetImg({ serverImgPath: row.CSERVER_IMG_PATH }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.perviewPicBase64 = res.data.Datas
                    this.showModal = true
                } else {
                    this.$message.warning(res.data.Datas)
                }
            })
            this.showModal = true
            //console.log("$$$", this.perviewPicBase64)


        },

    }
}
</script>

<style>
.VRSDetections {
    padding: 5px 10px 0px 10px;
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    flex-direction: column;
    height: calc(100vh - 130px);
    background-color: white;
}

.box-container-vrs-top {
    flex: 1;
    margin-bottom: 0px;
}

.box-container-vrs-bottom {
    flex: 14;
    display: flex;
    justify-content: space-between;

}

.box-container1-vrs {
    width: 55%;
    font-size: 14px;
}

.box-container2-vrs {
    width: 44%;
}

.box-card-vrs {
    background-color: white;
    border-radius: 2px;
    /* box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); */
    height: calc(100vh - 250px);
    position: relative;
}

.el-table-css-height-vrs {
    height: calc(100vh - 320px);
    overflow: visible;
    /* overflow:visible !important; */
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