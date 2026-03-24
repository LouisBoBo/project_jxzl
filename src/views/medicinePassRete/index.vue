<template lang="">
    <div :class="isCilent ? 'medicinePassRete medicinePassRete1' : 'medicinePassRete'">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #tools>
                <div style="margin:0 20px">
                    <el-select 
                        size="mini"
                        v-model="scrapType"
                        clearable 
                        placeholder="请选择">
                        <el-option key="1" label="常规分析" value="1"></el-option>
                        <el-option key="2" label="开线前分析" value="2"></el-option>
                    </el-select>
                </div>
                <div style="margin:0 20px">
                    <el-select
                        filterable
                        clearable                   
                        size="mini"
                        placeholder="请选择药水缸"
                        v-model="medicineTank"
                        @focus="GetMtLikeData('')"
                        :filter-method="GetMtLikeData"
                    >
                    <el-option
                        v-for="item in medicineTankOption"
                        :key="item.CID"
                        :label="item.CMEDICINE_TANK_NAME"
                        :value="item.CID"
                        >
                    </el-option>
                </el-select>
                </div>
                <div class="block" style="margin-right:10px">
                    <span>&nbsp;&nbsp;开始时间：</span>
                    <el-date-picker
                        size="mini"
                        v-model="startTime"
                        format="yyyy-MM-dd"
                        value-format="yyyy-MM-dd"
                        type="datetime"
                        placeholder="选择日期时间">
                    </el-date-picker>
                    <span>&nbsp;&nbsp;&nbsp;&nbsp;结束时间：</span>
                    <el-date-picker
                        size="mini"
                        v-model="endTime"
                        format="yyyy-MM-dd"
                        value-format="yyyy-MM-dd"
                        type="datetime"
                        placeholder="选择日期时间">
                    </el-date-picker>
                </div>
                         
                <div style="text-align: right">
                    <vxe-button
                        status="primary"
                        size="mini"
                        icon="el-icon-search"
                        @click="screenBtn"
                    >查询</vxe-button>
                    <vxe-button     
                        size="mini"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                    >导出</vxe-button>
                </div>

            </template>
        </vxe-toolbar>
        <el-tabs type="border-card">
            <el-tab-pane label="药水分析数据">
                <vxe-table
                    ref="tableData"
                    :data="tableData" 
                    :loading="loading"
                    align="center" 
                    resizable
                    height="300"
                    show-overflow
                    
                >
                    <vxe-column width="120" v-for="(item,index) in list" :key="index" :title="item.label" :field="item.value" />
                </vxe-table>
            </el-tab-pane>
        </el-tabs>
        <el-tabs type="border-card">
            <el-tab-pane label="药水分析合格率">
                <div id="single" ref="chart" style="width: 100%;height:250px;padding-top: 10px"></div>
            </el-tab-pane>
        </el-tabs>
        
    </div>
</template>

<script>
    import { GetPassRate, GetMtLikeData } from './Api'
    import moment from "moment";
    //import * as echarts from 'echarts';
    const ExcelJS = require('exceljs');
    import { getCookie } from "@/util/setStore";
    export default {
        name: 'medicinePassRete',
        data(){
            return {
                moment,
                scrapType:'1',
                startTime: moment().subtract(30,'days').format('YYYY-MM-DD'),
                endTime: moment().format('YYYY-MM-DD'),
                medicineTank:'', //车间
                medicineTankOption:[], //车间下拉
                tableData:[],
                list: [],           
                loading: true
            }
        },
        computed: {
            isCilent() {
               return getCookie("client") ? false : true;
            },
        },
        created() {
            this.GetPassRate()
        },
        mounted() {
           
        },
        methods: {

            //   获取车间
            GetMtLikeData(val){
                let params = {
                    condition:val,
                    number:200
                }
                GetMtLikeData(params).then(res=>{
                    if(res.code == 200 && res.data.Success){
                        this.medicineTankOption = res.data.Datas
                    }
                })
            },
             //导出
             exportAllDataEvent(){
                if(this.tableData.length == 0){
                    this.$message.info('当前时间段没有数据可导出！')
                    return
                }
                // 创建一个新的工作簿
                const workbook = new ExcelJS.Workbook();
                // 创建一个工作表
                const worksheet = workbook.addWorksheet('Data');
                // 添加表格数据到工作表
                const columnA = worksheet.getColumn('A');
                columnA.width = 20;
               let arr = this.tableData.map(({ _X_ROW_KEY, ...rest }) => rest)
                worksheet.addTable({
                    name: 'MyTable',
                    ref: 'A1',
                    totalsRow: false,
                    headerRow: true,    
                    columns:this.list.map(item=>{
                        return { name:item.name}
                       }),
                    rows:arr.map(item=>Object.values(item)),
                });
               
                const chart = this.$echarts.getInstanceByDom(this.$refs.chart) // 获取图表实例
                const base64Image = chart.getDataURL({
                    pixelRatio: 2, // 导出图片的分辨率比例，默认为1，即图片的分辨率为屏幕分辨率的一倍
                    backgroundColor: '#fff' // 导出图片的背景色
                })

                let image = workbook.addImage({ // 添加图片
                    base64: base64Image, // 图片的base64编码
                    extension: 'png'  // 图片的扩展名
                })

                worksheet.addImage(image,'A10:T30'); // 将图片添加到工作表中

                workbook.xlsx.writeBuffer().then(function (buffer) { // 生成excel文件的二进制数据
                    saveAs.saveAs(new Blob([buffer], {  // 生成Blob对象
                    type: 'application/octet-stream'  // 指定文件的MIME类型
                    }), '药水分析.xlsx');  // 指定文件名
                })     
            },
            //获取数据
            GetPassRate(){
                this.loading = true
                let params = {
                    assayType:this.scrapType ,
                    medicineTankId:this.medicineTank == '' ? '0' : this.medicineTank,
                    startTime: this.startTime,
                    endTime: this.endTime
                }
                GetPassRate(params).then(res => {
                    if(res.code == 200 && res.data.Success){
                        this.loading = false
                        let medicineObj = {}
                        let medicineObj1 = {}
                        let medicineObj2 = {}
                        let medicineObj3 = {}
                        let head = [{label: '日期',value: 'name',name:'日期'}]
                        
                        medicineObj['name'] = '分析次数'
                        medicineObj1['name'] = '合格次数'
                        // medicineObj2['name'] = '目标(%)'
                        medicineObj3['name'] = '合格率(%)'
                        res.data.Datas.forEach(item => {
                            medicineObj[`${item.CASSAY_TIME}`] = item.CSUM_QTY
                            medicineObj1[`${item.CASSAY_TIME}`] = item.CQTY1
                            // medicineObj2[`${item.CASSAY_TIME}`] =Number(item.CTARGET)* 100
                            medicineObj3[`${item.CASSAY_TIME}`] = item.CRATE
                            head.push({label: item.CASSAY_TIME,value: item.CASSAY_TIME, name:item.CASSAY_TIME})
                        })


                        this.tableData = [medicineObj,medicineObj1,medicineObj3]
                        this.list = head

                        let xdata = res.data.Datas.map(row =>{
                            return row.CASSAY_TIME
                        })

                        // let bardata = res.data.Datas.map(row =>{
                        //     return  Number(row.CTARGET) * 100
                        // })

                        let linedata = res.data.Datas.map(row =>{
                            return row.CRATE
                        })

        

                        const myChart = this.$echarts.init(this.$refs.chart);
                        let option = {
                            tooltip: {
                                trigger: 'axis',
                                formatter: function(params) {
                                    return params[0].name +  ': ' + params[0].value + '%';
                                }
                            },
                            legend: {
                                data: ['合格率']
                            },
                            grid: {
                                left: '3%',
                                right: '4%',
                                bottom: '3%',
                                containLabel: true
                            },
                            toolbox: {
                                feature: {
                                    saveAsImage: {}
                                }
                            },
                            xAxis: {
                                type: 'category',
                                boundaryGap: false,
                                data: xdata
                            },
                            yAxis: [{
                                type: 'value',
                                axisLabel: {
                                    formatter: '{value}%'
                                }
                            }],
                            series: [
                            // {
                            //     name: '目标',
                            //     type: 'line',
                            //     data: bardata,
                            //     tooltip: {
                            //         formatter: '{b}: {c}%'
                            //     },
                            // },
                            {
                                name: '合格率',
                                type: 'line',
                                data: linedata,
                                label: {
                                    show: true, // 设置为 true 显示 label
                                    position: 'top' // 可以设置 label 的位置，比如 'top', 'bottom', 'inside'
                                },
                                tooltip: {
                                    formatter: '{b}: {c}%'
                                },
                            }]
                        };

                        myChart.setOption(option);

                        setTimeout(() => {
                            // 由于网格布局拖拽放大缩小图表不能自适应，这里设置一个定时器使得echart加载为一个异步过程
                            this.$nextTick(() => {
                                myChart.resize();
                            });
                        }, 0);

                    } else{
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },


            //   时间格式化
       getTime(date) {
            if (date == null) {
            return;
            }
            var dateString = new Date(date); // 注意js里面的getMonth是从0开始的
            let FormattedDateTime =
            `${dateString.getFullYear()}-${(dateString.getMonth() + 1)}-${dateString.getDate()} 08:00:00` 
            return FormattedDateTime;
       },
            //查询
            screenBtn(){
                this.GetPassRate()
            },
        },
    }
</script>

<style lang="scss">
    .medicinePassRete {  
        padding: 5px 10px 0px 10px;
        background: #fff;
        margin: 10px;
        height: calc(100vh - 127px);
        overflow: scroll;
        //用表格高度去撑起
        .vxe-table--body-wrapper {
            height: calc(100vh - 266px);
        }
    }


    .medicinePassRete1 {  

        height: calc(100vh - 127px);

        //用表格高度去撑起
        .vxe-table--body-wrapper {
            height: calc(100vh - 266px);
        }
    }
</style>