<template lang="">
    <div class="VcpStatistic">

        <el-tabs v-model="cur" type="border-card" @tab-click="onSubmit">
            <el-tab-pane  label="日度统计" name="day">
                <vxe-toolbar class="toolbarCla" ref="xToolbar" style="margin-top:-8px">
<template #tools>


                    <vxe-input v-model="startTime" placeholder="日期和时间选择" type="date" transfer></vxe-input>
                    &nbsp;-&nbsp;
                    <vxe-input v-model="endTime" placeholder="日期和时间选择" type="date" transfer></vxe-input>
                    &nbsp;&nbsp;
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
            </template>
</vxe-toolbar>
<el-table ref="xTable" :data="tableData" height="100hv" class="el-table-css-height-vcp" highlight-current-row show-summary
                        :summary-method="getSummaries" style="width: 100%" v-loading="loading">
    <el-table-column prop="Time" label="日期" width="150">
        <template #default={row}>
            {{row.Time.substring(0,10)}}
        </template>
    </el-table-column>
        <el-table-column label="VCP1">
            <el-table-column prop="VCP1-AmpereHour" label="安培时" >
            </el-table-column>
            <el-table-column prop="VCP1-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP2">
            <el-table-column prop="VCP2-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP2-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP3">
            <el-table-column prop="VCP3-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP3-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP4">
            <el-table-column prop="VCP4-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP4-CopperCount" label="理论镀铜量/t" >
            </el-table-column>
        </el-table-column>
        <el-table-column label="合计">
            <el-table-column prop="Total-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="Total-CopperCount" label="理论镀铜量/t" >
            </el-table-column>
        </el-table-column>

</el-table>
            </el-tab-pane>

                        <el-tab-pane  label="月度统计" name="month">
                <vxe-toolbar class="toolbarCla" ref="xToolbar" style="margin-top:-8px">
<template #tools>


                    <vxe-input v-model="startMonth" placeholder="月份选择" type="month" transfer></vxe-input>
                    &nbsp;-&nbsp;
                    <vxe-input v-model="endMonth" placeholder="月份选择" type="month" transfer></vxe-input>
                    &nbsp;&nbsp;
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
            </template>
</vxe-toolbar>
<el-table ref="xTable1" :data="tableDataMonth" height="100hv" class="el-table-css-height-vcp" highlight-current-row show-summary
                        :summary-method="getSummariesMonth" style="width: 100%" v-loading="loading">
    <el-table-column prop="Time" label="月份" width="150">
        <template #default={row}>
            {{row.Time.substring(0,7)}}
        </template>
    </el-table-column>
        <el-table-column label="VCP1">
            <el-table-column prop="VCP1-AmpereHour" label="安培时" >
            </el-table-column>
            <el-table-column prop="VCP1-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP2">
            <el-table-column prop="VCP2-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP2-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP3">
            <el-table-column prop="VCP3-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP3-CopperCount" label="理论镀铜量/t">
            </el-table-column>
        </el-table-column>
        <el-table-column label="VCP4">
            <el-table-column prop="VCP4-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="VCP4-CopperCount" label="理论镀铜量/t" >
            </el-table-column>
        </el-table-column>
        <el-table-column label="合计">
            <el-table-column prop="Total-AmpereHour" label="安培时">
            </el-table-column>
            <el-table-column prop="Total-CopperCount" label="理论镀铜量/t" >
            </el-table-column>
        </el-table-column>

</el-table>
            </el-tab-pane>
        </el-tabs>
        



</div>
</template>
<script>
import {
    getAll,
    getAllMonth
} from "./Api";
import dayjs from "dayjs";
import moment from 'moment'
import debounce from 'lodash/debounce';
export default {
    name: 'VcpStatistic',
    components: {
    },
    data() {
        return {
            loading: true,//表格加载中
            tableData: [],//表格数据

            tableDataMonth:[],
            keywords: '',//搜索框
            showEdit: false,//新增或编辑弹窗

            historyData: {},
            

            startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD"),

            startMonth: dayjs().startOf("date").subtract(90, 'days').format("YYYY-MM"),
            endMonth: dayjs().endOf("date").format("YYYY-MM"),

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

            cur:"day"

        }
    },
    computed: {

    },
    created() {
        this.getAll()
    },
    updated() {

        this.$nextTick(() => {

            this.$refs.xTable.doLayout();
            this.$refs.xTable1.doLayout();
        });

    },
    mounted() {
    },
    methods: {

        // 列表数据
        getAll() {
            if (this.cur == "day"){
                this.loading = true
            let params = {
                startTime: this.startTime,
                endTime: this.endTime,
            }

            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                } else {
                    this.$message.error(res.data.Content)
                    this.loading = false
                }
            })
            }else{
                this.loading = true
            let params = {
                startTime: this.startMonth,
                endTime: this.endMonth,
            }

            getAllMonth(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataMonth = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                } else {
                    this.$message.error(res.data.Content)
                    this.loading = false
                }
            })
            }
            
        },

        getSummaries(param) {
            const { columns, data } = param;
            const sums = [];

            console.log("列", columns)

            columns.forEach((column, index) => {
                if (column.property === "Time") {
                    sums[index] = '合计';
                    return;
                } else if (column.property.includes("CopperCount")){
                    let sum = 0
                    this.tableData.forEach(a => {
                        sum += a[column.property]
                    })
                    sums[index] = sum.toFixed(3)
                    return;
                }else{
                    let sum = 0
                    this.tableData.forEach(a => {
                        sum += a[column.property]
                    })
                    sums[index] = sum
                    return;
                }
                

            });

            return sums;
        },

        getSummariesMonth(param) {
            const { columns, data } = param;
            const sums = [];

            console.log("列", columns)

            columns.forEach((column, index) => {
                if (column.property === "Time") {
                    sums[index] = '合计';
                    return;
                } else if (column.property.includes("CopperCount")){
                    let sum = 0
                    this.tableDataMonth.forEach(a => {
                        sum += a[column.property]
                    })
                    sums[index] = sum.toFixed(3)
                    return;
                }else{
                    let sum = 0
                    this.tableDataMonth.forEach(a => {
                        sum += a[column.property]
                    })
                    sums[index] = sum
                    return;
                }
                

            });

            return sums;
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


    }
}
</script>
<style lang="scss">
.VcpStatistic {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);

    .el-form-item {
        margin: 0;
    }
    .el-table-css-height-vcp{
        height: calc(100vh - 255px);
    }
}
</style>