
<template lang="">
    <div class="singlespc">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #tools>

                <!-- <div style="margin: 0 15px;display:flex;"> -->
                    <span >管控特性：</span>
                    <el-input 
                        v-model="itemCode" 
                        size="small" 
                        style="width:251px;margin: 0 20px;"
                        placeholder="管制特性"
                        >
                       <el-button 
                       slot="append" 
                       size="small"
                       icon="el-icon-search"  
                       @click="changeEvent"></el-button>
                    </el-input>
                <!-- </div> -->
            
                <div>
                    <span>开始：</span>
                    <el-date-picker
                    v-model="startTime"
                    type="date"
                    style="width: 50%"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    size="small"
                    placeholder="选择日期">
                    </el-date-picker>
                </div>

                <div>
                    <span>结束：</span>
                    <el-date-picker
                    v-model="endTime"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    type="date"
                    style="width: 50%"
                    size="small"
                    placeholder="选择日期">
                    </el-date-picker>
                </div>
                <div style="text-align: right">
                    <vxe-button
                        status="primary"
                        size="small"
                        icon="el-icon-search"
                        @click="screenBtn"
                        >查询</vxe-button
                    >

                    <vxe-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                    >导出</vxe-button>

                        <!-- <vxe-button status="info" content="重置" @click="reset" size="small" icon="el-icon-refresh-right"></vxe-button> -->
                </div>
            
            </template>
        </vxe-toolbar>
        <div class="charts">
            <div id="single" ref="chart" style="width: 100%;height:350px;padding-top: 10px"></div>
            <div id="single1" ref="chart1" style="width: 100%;height:300px;padding-top: 20px"></div>
        </div>
      
        <vxe-modal v-model="showmodal" height="700" width="800" @close="close('form')">
            <template #title>
                <span>异常点查看</span>
            </template>
            <template #default>
                <vxe-form
                    :valid-config="{autoPos:true,showMessage:true}" 
                    :data="form"  
                    title-align="right" 
                    title-width="120"
                    @submit="submitEvent"
                    @reset="resetEvent"
                >
                    <vxe-form-item title="设备：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CWC_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="车间：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CPROCESS_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    
                    <vxe-form-item title="管控项目：" span="12"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CITEM_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <!-- <vxe-form-item title="模板或药水缸：" span="12"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CTEMP_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item> -->
                    <vxe-form-item title="录入时间：" span="12"  title-width="140px">
                        <template #default>
                            <span>{{form.dateTime == null ? '':moment(form.dateTime).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="录入值：" span="12"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CINPUT_VALUE" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="值异常原因：" span="24"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CNG_REASON" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>                    
                    <vxe-form-item title="工艺审核人：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CCRAFT_AUDIT_MAN_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="工艺审核时间：" span="8"  title-width="140px">
                        <template #default>
                            <span>{{form.CCRAFT_AUDIT_TIME == null ? '':moment(form.CCRAFT_AUDIT_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="工艺审核状态：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CCRAFT_AUDIT_STATUS_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="IPQA审核人：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CIPQA_AUDIT_MAN_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="IPQA审核时间：" span="8"  title-width="140px">
                        <template #default>
                            <span>{{form.CIPQA_AUDIT_TIME == null ? '':moment(form.CIPQA_AUDIT_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="IPQA审核状态：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CIPQA_AUDIT_STATUS_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品保审核人：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CQA_AUDIT_MAN_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品保审核时间：" span="8"  title-width="140px">
                        <template #default>
                            <span>{{form.CQA_AUDIT_TIME == null ? '':moment(form.CQA_AUDIT_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品保审核状态：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CQA_AUDIT_STATUS_NAME" :disabled="bool == '1'"></vxe-input>
                            <!-- <span style="">{{form.CQA_AUDIT_STATUS_NAME}}</span> -->
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品质工程审核人：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CQUALITY_AUDIT_MAN_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品质工程审核时间：" span="8"  title-width="140px">
                        <template #default>
                            <span>{{form.CQUALITY_AUDIT_TIME == null ? '':moment(form.CQUALITY_AUDIT_TIME).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="品质工程审核状态：" span="8"  title-width="140px">
                        <template #default>
                            <vxe-input readonly v-model="form.CQUALITY_AUDIT_STATUS_NAME" :disabled="bool == '1'"></vxe-input>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="原因分析：" span="24"  title-width="140px">
                        <template #default>
                            <vxe-textarea v-model="form.CREASON_ANALYSIS" :disabled="form.error  ? false : true"></vxe-textarea>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item title="纠正措施：" span="24"  title-width="140px">
                        <template #default>
                            <vxe-textarea v-model="form.CREDRESS_MEASURE" :disabled="form.error  ? false : true"></vxe-textarea>
                        </template>
                    </vxe-form-item>
                    <vxe-form-item align="right" span="24" :item-render="{}">
                        <template #default>
                            <!-- <vxe-button type="reset">取消</vxe-button>
                            <vxe-button type="submit"  status="primary">确定</vxe-button> -->
                        </template>
                    </vxe-form-item>
                </vxe-form>
            </template>
        </vxe-modal>
    </div>
</template>


<script>
    import { 
        Get_IMR_Datas,
        GetEquipments,
        GetProcess,
        GetCharacteristic,
        Get_IMR_Datas1,
        GetSpcNgDataById,
        UpdateNgDatas,
        Get_IMR_Import 
    } from "./Api";
    import emitter from "@/util/mitt";
    import ExcelJS from 'exceljs';
    import moment from "moment";
    export default {
        name: 'singlespc',
        components:{

        },
        data() {
            return {
                moment,
                process: '',
                equip: '',
                regu: '',
                processList:[],
                equipList:[],
                reguList:[],
                keyword:'',
                bool:0,
                startTime: moment().subtract(1,'months').format('YYYY-MM-DD'),
                endTime: moment().format('YYYY-MM-DD'),
                showmodal:false,
                dataValue:[], 
                dataValue1:[],
                itemCode:'',
                type:null,
                form: {
                    CWC_NAME:null,
                    CPROCESS_NAME: null,
                    CTEMP_NAME: null,
                    CITEM_NAME: null,
                    dateTime: null,
                    Value:null,
                    error:null,
                    CINPUT_VALUE: null,
                    CNG_REASON:null,
                    CDIFF_VALUE_NG_REASON: null,
                    CREASON_ANALYSIS:null,
                    CREDRESS_MEASURE:null,
                    CCRAFT_AUDIT_MAN_NAME: null,
                    CCRAFT_AUDIT_TIME: null,
                    CCRAFT_AUDIT_STATUS_NAME: null,
                    CIPQA_AUDIT_MAN_NAME: null,
                    CIPQA_AUDIT_TIME: null,
                    CIPQA_AUDIT_STATUS_NAME: null,
                    CQA_AUDIT_MAN_NAME: null,
                    CQA_AUDIT_TIME: null,
                    CQA_AUDIT_STATUS_NAME: null,
                    CQUALITY_AUDIT_MAN_NAME: null,
                    CQUALITY_AUDIT_TIME: null,
                    CQUALITY_AUDIT_STATUS_NAME: null,
                },
            }
        },
        created() {
           
        },
        beforeRouteEnter(to, from, next) {
            next(vm => {
                // 在 next 的回调函数中执行需要在组件实例创建后才能执行的逻辑
                vm.getQuery();
            });
        },

        beforeRouteLeave(to, from, next) {
            localStorage.removeItem('SPCquery');
            next();
        },
        // 移除监听
        beforeMount (){
          emitter.off('getStandardBulletBox')
        },
        mounted() {
            // 注册监听  标准弹框事件
            emitter.on('getStandardBulletBox',(params)=>{
                this.changeEvent1(params)
            })

        },
        destroyed(){
            emitter.off('getStandardBulletBox')
        },
        methods: {

           getQuery() {
                let query = JSON.parse(localStorage.getItem('SPCquery'))
                if (query && query.CVARIABLE_NAME) {
                    this.itemCode = query.CVARIABLE_NAME
                    this.regu = query.CVARIABLE_ID
                    this.startTime = moment(query.CINPUT_TIME).subtract(15,'days').format('YYYY-MM-DD')
                    this.endTime = moment(query.CINPUT_TIME).add(15,'days').format('YYYY-MM-DD'),
                    this.getData()
                }
            },
            
            changeEvent1(params){
                let {data} = JSON.parse(params)
                console.log(data,'data');
                this.itemCode = data[0].label
                this.regu = data[0].key
                
            },

            changeEvent(){
                this.$actions.setGlobalState({
                    type: "standardBulletBox",// 固定编码
                    fieldName:"Control_NO_Data",
                    title:'管控特性',
                    fullPath:this.$route.fullPath,// 全路由地址
                    sourceKey: "Control_NO_Data"
                });
            },
            //设备下拉框
            GetEquipments(val){
                if(this.process == '') return
                let params = {
                    type:1,
                    processId:this.process,
                    condition:val
                }
                GetEquipments(params).then(res => {
                    if(res.code == 200 && res.data.Success){
                        console.log(res);
                        this.equipList = res.data.Datas
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },

            // 导出
            exportAllDataEvent(){
                if(this.dataValue.length === 0){
                    this.$message.error('当前没有可以导出的数据')
                    return
                }
                const workbook = new ExcelJS.Workbook();
                const worksheet = workbook.addWorksheet('Sheet1');
                    // 定义表头
                const headers = [
                        "设备",
                        "车间",
                        "管控项目",
                        "录入时间",
                        "录入值",
                        "值异常原因",
                        
                    ];
                    worksheet.addRow(headers);
                        // 添加数据行
                    this.dataValue.forEach(row => {
                        const rowData = [
                            row.CWC_NAME,
                            row.CPROCESS_NAME,
                            row.CITEM_NAME,
                            this.getTime(row.dateTime),
                            row.Value,
                            row.error,
                        ];
                        worksheet.addRow(rowData);
                    });
                        // 导出Excel文件
                    workbook.xlsx.writeBuffer()
                        .then(buffer => {
                            const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                            const url = URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = '单值和移动极差.xlsx'; // 指定下载的文件名
                            link.click();
                            URL.revokeObjectURL(url);
                        })
                        .catch(error => {
                            console.error('导出Excel失败', error);
                        });
            },

            getTime(date) {
              if (date == null) {
                return;
              }
              var dateString = new Date(date);
              // 注意js里面的getMonth是从0开始的
              let FormattedDateTime =
                dateString.getFullYear() +
                "-" +
                (dateString.getMonth() + 1) +
                "-" +
                dateString.getDate() +
                " " +
                dateString.getHours() +
                ":" +
                dateString.getMinutes() +
                ":" +
                dateString.getSeconds();

              return FormattedDateTime;
            },


            //工序下拉框
            GetProcess(val){
                let params = {
                    type: 1,
                    condition:val
                }
                GetProcess(params).then(res => {
                    if(res.code == 200 && res.data.Success){
                        console.log(res);
                        this.processList = res.data.Datas
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },

            //管制特性下拉框
            GetCharacteristic(){
                let params = {
                    type: 1,
                    wcId: this.equip == '' ? 0 : this.equip,
                    processId: this.process == '' ? 0 : this.process
                }
                GetCharacteristic(params).then(res => {
                    if(res.code == 200 && res.data.Success){
                        console.log(res);
                        this.reguList = res.data.Datas
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },
            //选择工序
            changeprocess(){
                this.GetCharacteristic()
            },
            //选择设备
            changeequip(){
                this.GetCharacteristic()
            },
            //获取数据
            getData(){
                let params = {

                    Id: this.regu == '' ? 0 : this.regu,
                    startDate: moment(this.startTime).format('YYYY-MM-DD'),
                    endDate: moment(this.endTime).format('YYYY-MM-DD')
                }
                Get_IMR_Datas(params).then((res)=>{
                    if(res.code == 200 && res.data.Success){
                        let linevalue = []
                        if(res.data.Datas.value_data.length >0){
                            res.data.Datas.value_data.forEach(element => {
                                linevalue.push({
                                    value:element.Value,
                                    itemStyle: {
                                        normal:{
                                            color:element.Color == null ?'#000000': `rgb${element.Color}`,
                                            lineStyle:{
                                                color:'#000000'
                                            } 
                                        }
                                    },
                                    error: element.error,
                                    CID: element.CID,
                                })
                            });
                        }
                        const chart = this.$refs.chart;
                        if (chart) {

                            console.log(this.$echarts);
                            const myChart = this.$echarts.init(chart);
                            let  option = {
                                title: {
                                    text:'IMR (单值SPC趋势图)',
                                    subtext: `${res.data.Datas.CPROCESS_NAME}---${res.data.Datas.CWC_NAME}---${res.data.Datas.CTEMP_NAME}---${res.data.Datas.CITEM_NAME} CPK值:${res.data.Datas.CPK}`,
                                    left:'center'
                                },
                                tooltip: {
                                    trigger: 'axis',
                                    formatter:(v)=>{
                                        // console.log(v);
                                        let string = v[0].name
                                        v.forEach(item => {
                                            if(item.seriesName == '数值') {
                                                if(typeof item.data == 'object' && item.data.error != null){
                                                    string = string + `<br> ${item.seriesName}(${item.data.error})   ${item.value}`
                                                } else {
                                                    string = string + `<br><div style="display:flex;justify-content: space-between"><span>${item.seriesName}</span><span>${item.value}</span></div>`
                                                }
                                            }
                                           
                                             
                                        })
                                        return string
                                    },
                                    confine: true,
                                    extraCssText: 'white-space: normal; word-break: break-all;'
                                },
                                legend: {                 
                                    data: [ res.data.Datas.USL ? 'USL:'+res.data.Datas.usl_list[0] :'','UCL:'+res.data.Datas.up_cl[0],'2SL:'+res.data.Datas.up_sl_2[0], 
                                    '1SL:'+res.data.Datas.up_sl[0],'CL:'+res.data.Datas.mI_cl[0], '-1SL:'+res.data.Datas.low_sl[0],
                                    '-2SL:'+res.data.Datas.low_sl_2[0],'LCL:'+res.data.Datas.low_cl[0],res.data.Datas.LSL ? 'LSL:'+res.data.Datas.lsl_list[0] : '','数值'],
                                    orient:'vertical',
                                    top:'3%',
                                    type: 'scroll',
                                    x:'right',
                                    textWrap: false // 禁止图例项文本换行                              
                                },
                                grid: {
                                    left: '3%',
                                    right: '15%',
                                    bottom: '3%',
                                    containLabel: true
                                },
                                toolbox: {
                                    feature: {
                                    // saveAsImage: {}
                                    }
                                },
                                xAxis: {
                                    type: 'category',
                                    boundaryGap: false,
                                    data: res.data.Datas.NameList
                                },
                                yAxis: {
                                    type: 'value',
                                    scale: true,
                                    axisTick:{
                                        show: false
                                    },
                                    splitLine:{
                                        show:false
                                    }
                                },
                                series: [
                                    {
                                        name: 'UCL:'+res.data.Datas.up_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.up_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#FF0033',
                                                lineStyle:{
                                                    color:'#FF0033'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '2SL:'+res.data.Datas.up_sl_2[0],
                                        type: 'line',
                                        data: res.data.Datas.up_sl_2,
                                        itemStyle: {
                                            normal:{
                                                color:'#FFFF66',
                                                lineStyle:{
                                                    color:'#FFFF66',
                                                    type: 'dotted'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '1SL:'+res.data.Datas.up_sl[0],
                                        type: 'line',
                                        data: res.data.Datas.up_sl,
                                        itemStyle: {
                                            normal:{
                                                color:'#CC9999',
                                                lineStyle:{
                                                    color:'#CC9999',
                                                    type: 'dotted'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: 'CL:'+res.data.Datas.mI_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.mI_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#003399',
                                                lineStyle:{
                                                    color:'#003399',
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '-1SL:'+res.data.Datas.low_sl[0],
                                        type: 'line',
                                        data: res.data.Datas.low_sl,
                                        itemStyle: {
                                            normal:{
                                                color:'#cccccc',
                                                lineStyle:{
                                                    color:'#cccccc',
                                                    type: 'dotted'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '-2SL:'+res.data.Datas.low_sl_2[0],
                                        type: 'line',
                                        data: res.data.Datas.low_sl_2,
                                        itemStyle: {
                                            normal:{
                                                color:'#CCCC99',
                                                lineStyle:{
                                                    color:'#CCCC99',
                                                    type: 'dotted'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: 'LCL:'+res.data.Datas.low_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.low_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#FF0033',
                                                lineStyle:{
                                                    color:'#FF0033'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '数值',
                                        type: 'line',
                                        // stack: 'Total',
                                        data: linevalue,
                                        itemStyle: {
                                            normal:{
                                                lineStyle:{
                                                    color:'#000000'
                                                } 
                                            }
                                        },
                                    },
                                    {
                                        name: 'USL:'+res.data.Datas.usl_list[0],
                                        type: 'line',
                                        data: res.data.Datas.usl_list,
                                        itemStyle: {
                                            normal:{
                                                color:'green',
                                                lineStyle:{
                                                    color:'green'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: 'LSL:'+res.data.Datas.lsl_list[0],
                                        type: 'line',
                                        data: res.data.Datas.lsl_list,
                                        itemStyle: {
                                            normal:{
                                                color:'green',
                                                lineStyle:{
                                                    color:'green'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                ]
                            };
                            this.type = 1
                            this.dataValue = res.data.Datas.value_data
                            myChart.setOption(option)
                            myChart.on('click',this.pointclick)
                          
                            setTimeout(() => {
                                //由于网格布局拖拽放大缩小图表不能自适应，这里设置一个定时器使得echart加载为一个异步过程
                                this.$nextTick(() => {
                                    myChart.resize();
                                });

                            
                            }, 0);
                        }

                        
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })

                Get_IMR_Datas1(params).then((res)=>{
                    if(res.code == 200 && res.data.Success){
                        let linevalue = []
                        if(res.data.Datas.value_data.length >0){
                            res.data.Datas.value_data.forEach(element => {
                                linevalue.push({
                                    value:element.Value,
                                    itemStyle: {
                                        normal:{
                                            color: element.Color == null ?'#000000': `rgb${element.Color}`,
                                            lineStyle:{
                                                color:'#000000'
                                            } 
                                        }
                                    },
                                    error: element.error,
                                    CID: element.CID,
                                })
                            });
                        }
                        const chart = this.$refs.chart1;
                        if (chart) {

                            const myChart = this.$echarts.init(chart);
                            let  option = {
                                title: {
                                    text: ``,
                                    left:'center'
                                },
                                tooltip: {
                                    trigger: 'axis',
                                    formatter:(v)=>{
                                        let string = v[0].name
                                        v.forEach(item => {
                                            if(item.seriesName == '数值') {
                                                if(typeof item.data == 'object' && item.data.error != null){
                                                    string = string + `<br> ${item.seriesName}(${item.data.error})  ${item.value}`
                                                } else {
                                                    string = string + `<br><div style="display:flex;justify-content: space-between"><span>${item.seriesName}</span><span>${item.value}</span></div>`
                                                }
                                            }
                                        })
                                        return string
                                    },
                                    confine: true,
                                    extraCssText: 'white-space: normal; word-break: break-all;'
                                },
                                legend: {
                                    data: ['UCL:'+res.data.Datas.up_cl[0],'CL:'+res.data.Datas.mI_cl[0],                           
                                    'LCL:'+res.data.Datas.low_cl[0],'数值'],
                                    orient:'vertical',
                                    y:'center',
                                    x:'right'
                                },
                                grid: {
                                    left: '3%',
                                    right: '15%',
                                    bottom: '3%',
                                    containLabel: true
                                },
                                toolbox: {
                                    feature: {
                                    // saveAsImage: {}
                                    }
                                },
                                xAxis: {
                                    type: 'category',
                                    boundaryGap: false,
                                    data: res.data.Datas.NameList
                                },
                                yAxis: {
                                    type: 'value',
                                    scale: true,
                                    axisTick:{
                                        show: false
                                    },
                                    splitLine:{
                                        show:false
                                    }
                                },
                                series: [
                                    {
                                        name: 'UCL:'+res.data.Datas.up_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.up_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#FF0033',
                                                lineStyle:{
                                                    color:'#FF0033'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                  
                                    {
                                        name: 'CL:'+res.data.Datas.mI_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.mI_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#003399',
                                                lineStyle:{
                                                    color:'#003399',
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                 
                                    {
                                        name: 'LCL:'+res.data.Datas.low_cl[0],
                                        type: 'line',
                                        data: res.data.Datas.low_cl,
                                        itemStyle: {
                                            normal:{
                                                color:'#FF0033',
                                                lineStyle:{
                                                    color:'#FF0033'
                                                } 
                                            }
                                        },
                                        symbol: "none",
                                    },
                                    {
                                        name: '数值',
                                        type: 'line',
                                        // stack: 'Total',
                                        data: linevalue,
                                        itemStyle: {
                                        normal:{
                                            lineStyle:{
                                                color:'#000000'
                                            } 
                                        }
                                    },
                                    }
                                ]
                            };

                            myChart.setOption(option)
                            this.type = 2
                            this.dataValue1 = res.data.Datas.value_data
                            myChart.on('click',this.pointclick1)
                            setTimeout(() => {
                                //由于网格布局拖拽放大缩小图表不能自适应，这里设置一个定时器使得echart加载为一个异步过程
                                this.$nextTick(() => {
                                    myChart.resize();
                                });

                            
                            }, 0);
                        }

                        
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },
            //点击异常点
            pointclick(params){
                    this.bool = 0
                // if(params.data.error != null && params.data.error != '' && params.data.error != undefined){
                    let data = this.dataValue.filter(item=> item.CID === params.data.CID)
                  
                    this.form = JSON.parse(JSON.stringify(...data))
                    this.form.CINPUT_VALUE = this.form.Value
                    this.form.CNG_REASON = this.form.error
                    this.showmodal = true
                    this.GetSpcNgDataById(params.data.CID)
                // }
            },

            pointclick1(params){
                   this.bool = 1
                   let data = this.dataValue1.filter(item=> item.CID === params.data.CID)
                    this.form = JSON.parse(JSON.stringify(...data))
                    this.form.CINPUT_VALUE = this.form.Value
                    this.form.CNG_REASON = this.form.error
                // if(params.data.error != null && params.data.error != '' && params.data.error != undefined){
                    this.showmodal = true
                    this.GetSpcNgDataById(params.data.CID)
                // }
            },
            //
            GetSpcNgDataById(id){
                GetSpcNgDataById({Id:id,type:this.type}).then(res =>{
                    if(res.code == 200 && res.data.Success){
                        this.form = res.data.Datas
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },

            getDaysDifference (date1, date2) {
                const oneDay = 24 * 60 * 60 * 1000 // 一天的毫秒数
                const time1 = new Date(date1).getTime() // 第一个日期的毫秒数
                const time2 = new Date(date2).getTime() // 第二个日期的毫秒数
                const diffDays = Math.round(Math.abs((time2 - time1) / oneDay)) // 两个日期之间的天数差异
                return diffDays
            },

            //查询
            screenBtn(){
                const days = this.getDaysDifference(this.startTime,this.endTime)
                if(days >= 92){
                  this.$message.error('查询时间不能大于三个月')
                  return  
                }

                this.getData()
            },
            //重置
            // reset(){
            //     this.process = 0
            //     this.equip = 0
            //     this.regu = 0
            //     this.keyword=''
            //     this.reguList = []
            //     this.startTime = moment().subtract(1,'months').format('YYYY-MM-DD')
            //     this.endTime = moment().format('YYYY-MM-DD')
            //     this.getData()
            // },
            //异常点提交
            submitEvent(){
                UpdateNgDatas(this.form).then(res =>{
                    if(res.code == 200 && res.data.Success){
                        this.showmodal = false
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.message.msg || res.data.Content)
                    }
                })
            },
            //异常点弹窗关闭
            resetEvent(){
                this.showmodal = false
            },
            close(){
                this.showmodal = false
            }
        },
    }
</script>

<style lang="scss">
.singlespc {  
    padding: 5px 10px 0px 10px;
    background: #fff;
    margin: 10px;
    height: calc(100vh - 130px);
   .charts {
       height: calc(100vh - 240px) !important;
    }
}
</style>