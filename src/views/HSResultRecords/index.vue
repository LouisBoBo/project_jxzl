<template lang="">
    <div class="HSResultRecords">
        <!-- 表头 -->  
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #buttons>        
            <!-- 工单编号 -->
            
          </template>
<template #tools>
            <div style="display:flex;align-items:center;">

            <span>判定结果&ensp;</span>
            <el-select style="width: 180px;" size="small" v-model="selectResult"
                                @change="screenBtn">
                                <el-option v-for="item in results" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>
            <span>&emsp;机台编号&ensp;</span>
            <el-select style="width: 180px;" size="small" v-model="selectDevice"
                                @change="screenBtn">
                                <el-option v-for="item in devices" :key="item" :label="item" :value="item">
                                </el-option>
                            </el-select>

            <el-input 
                style="width: 180px; margin: 0 10px 0 10px" 
                size="small"
                v-model="checkResult"  
                placeholder="输入关键字查询料号"
                @keyup.enter.native="screenBtn"
            />
                  </div>
                  <!-- 时间 -->
                  <div style="display:flex;align-items:center; margin:0 10px 0 0px">
                      <vxe-input
                        v-model="startTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>
                      &nbsp;-&nbsp;
                      <vxe-input
                        v-model="endTime"
                        placeholder="日期和时间选择"
                        type="datetime"
                        transfer
                      ></vxe-input>

                  </div>
            

              <div style="display:flex;align-items:center;">
                      <!-- 测试项目 -->   

                  <div style="display:flex;align-items:center;">
                      <el-button
                          size="small"
                          type="primary"
                          icon="el-icon-search" 
                          @click="screenBtn"
                        >查询</el-button>
                      <el-button 
                          type="info" 
                          @click="reset" 
                          size="small"  
                          icon="el-icon-refresh-right"
                          >重置</el-button>
                      <el-button     
                        size="small"
                        icon="el-icon-upload"
                        @click="exportAllDataEvent"
                      >导出</el-button>
                  </div>  
            </div>        
          </template>
</vxe-toolbar>

<el-table border ref="xTable1"  :data="tableData" :header-cell-style="{'font-weight': 'bold'}" v-loading="loading"
class="el-table-css-height-hs" highlight-current-row style="width:100%" height="100hv">
    
  <el-table-column prop="CITEM_NO" label="料号" width="200px"></el-table-column>
  <el-table-column prop="CLOT_NO" label="批次号" width="240px"></el-table-column>
  <el-table-column prop="CDATETIME_CREATED" label="上传时间" width="200px"></el-table-column>
  <el-table-column prop="CMACHINE_CODE" label="机台编号"></el-table-column>
  <el-table-column prop="DISTANCE_X" label="涨缩X"></el-table-column>
  <el-table-column prop="DISTANCE_Y" label="涨缩Y"></el-table-column>
  <el-table-column prop="CCORDINATE_X" label="坐标X"></el-table-column>
  <el-table-column prop="CCORDINATE_Y" label="坐标Y"></el-table-column>
  <el-table-column prop="CSTAN_X" label="标准坐标X"></el-table-column>
  <el-table-column prop="CSTAN_Y" label="标准坐标Y"></el-table-column>
  <el-table-column prop="CRESULT" label="判定结果">
    <template #default={row}>
            <span>{{row.CRESULT == "NG" ? "不合格" :row.CRESULT == "OK"?"合格":""}}</span>
    </template>
    
  </el-table-column>

</el-table>
<!-- 分页 -->
<vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
    :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :page-sizes="[
                {label: `10条/页`, value:10},
                {label: `20条/页`, value:20},
                {label: `50条/页`, value:50},
                {label: `100条/页`, value:100},
                {label: `200条/页`, value:200},
                {label: `500条/页`, value:500},
                {label: `1000条/页`, value:1000},
            ]" :layouts="[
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





<!-- 文件预览 -->
<vxe-modal v-model="showViewFile" v-if="showViewFile" width="1100" height="900">
    <template #title>
              <span>文件预览</span>
          </template>
    <template #default>
                <iframe :src="rowFile" style="width:100%;height:800px"></iframe> 
          </template>
</vxe-modal>


</div>
</template>
<script>
import {
    GetRecords, 
    GetWarehouseList
} from "./Api";
import debounce from 'lodash/debounce';
import dayjs from "dayjs";
import { getCookie } from "@/util/setStore";
import * as XLSX from 'xlsx';
import moment from "moment";
export default {
    name: "HSResultRecords",
    components: {},
    data() {
        return {
            moment,
            dataValue: [],
            formworkOption: [],
            showModal: false, //弹窗

            IQCTemplates: [],

            itemNo: "",
            checkNo: "",
            checkTemp: "",
            checkResult: "",

            tableData: [], //表单数据
            testC: '',
            statusValue: '',
            listP: "",//流程卡号
            customerCode: '', //客户代码
            workCmo: [],//流程卡号
            classes: '', //班次
            status: '-1',
            statusOptions: [{
                label: '全部',
                value: -1
            },
            {
                label: '待接收',
                value: 0
            }, {
                label: '待检验',
                value: 1
            }, {
                label: '已检验',
                value: 2
            }],
            product: [
                {
                    CID: 1,
                    CSHIFT: "白班"
                }, {
                    CID: 2,
                    CSHIFT: "晚班"
                },], //班次
            pageParams: {
                currentPage: 1,
                pageSize: 50,
                totalResult: 0,
            }, //分页
            typeId: [{
                lable: 1,
                value: '首件'
            }, {
                lable: 2,
                value: '巡检'
            }], //检验类型
            id: 0, //post提交
            title: "",
            explain: "", //文本域
            loading: false,
            loading1: false,
            Records: [], //复选框
            result: '-1',
            showViewFile: false,
            rowFile: '',

            showEdit: false,
            tableData1: [],
            imgData: [],

            //showViewFile:false,
            //rowFile:"",

            startTime: dayjs().startOf("date").subtract(7, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

            type:"",
            types:[{
                label:"全部",
                value:""
            },{
                label:"出库",
                value:"出"
            },{
                label:"入库",
                value:"入"
            }],

            results:["全部", "合格", "不合格"],
            devices:["全部", "1#X-RAY", "2#X-RAY"],
            selectResult:"全部",
            selectDevice:"全部"

        };
    },
    computed: {
        isCilent() {
            return getCookie("client") ? true : false;
        },
        timeDate() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            //   console.log(H, M, D);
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
        this.GetRecords()
        //this.GetAllTemplateFn()
        this.GetWarehouseListFn()
        this.status = this.statusOptions[0].value
    },
    mounted() {
    },
    methods: {

        GetWarehouseListFn() {
            GetWarehouseList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.IQCTemplates = res.data.Datas
                }
            })
        },

        // 获取图片
        GetStandardImg(row) {
            GetStandardImg({ Id: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.imgData = res.data.Datas
                }
            })
        },

        formatDateTime(datetime) {
            return datetime ? dayjs(datetime).format('YYYY-MM-DD') : '';
        },

        downloadImage(row) {
            fetch(row.CIMAGE_PATH)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.blob();
                })
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = row.CIMAGE_NAME;
                    a.style.display = 'none';
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                })
                .catch(error => {
                    console.error('Error downloading image:', error);
                });
        },

        // 文件预览
        viewFileBtn(row) {
            this.showViewFile = true
            this.rowFile = row.CIMAGE_PATH
        },


        isExcelFile(row) {
            const fileName = row.CIMAGE_NAME || '';
            return fileName.endsWith('.xlsx') || fileName.endsWith('.docx') || fileName.endsWith('.xls');
        },
        // 详情
        detailBtn(row) {

        },


        sumNum(list, field) {
            let count = 0
            list.forEach(item => {
                count += Number(item[field])
            })
            return count
        },
        footerMethod({ columns, data }) {
            const sums = []
            columns.forEach((column, columnIndex) => {
                if (columnIndex === 0) {
                    sums.push('和值')
                } else {
                    let sumCell = null
                    switch (column.property) {
                        case 'CSUBMIT_QTY':
                            sumCell = this.sumNum(data, column.property)
                            break
                    }
                    sums.push(sumCell)
                }
            })
            // 返回一个二维数组的表尾合计
            return [sums]
        },

        // 工序下拉
        getForwork: debounce(function (val) {
            GetProcessList({ condition: val }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.formworkOption = res.data.Datas
                }
            })
        }, 300),

        exportAllDataEvent() {
            let params = {
                condition: this.checkResult,
                result: this.selectResult,
                device: this.selectDevice,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: 1,
                pageSize: this.pageParams.totalResult,
            };

            GetRecords(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    const data = [['序号', '机台', '产品', '批次', '上传时间', '涨缩X', '涨缩Y', '坐标X', '坐标Y','标准坐标X','标准坐标Y','判定结果']]; // 表头

                    let count = 1
                    res.data.Datas.forEach(row => {
                        data.push([count++, row.CMACHINE_CODE, row.CITEM_NO, row.CLOT_NO, row.CDATETIME_CREATED, row.DISTANCE_X, row.DISTANCE_Y, row.CCORDINATE_X, row.CCORDINATE_Y, row.CSTAN_X, row.CSTAN_Y, row.CRESULT]);
                    });

                    //console.log(data)

                    const ws = XLSX.utils.aoa_to_sheet(data);
                    const wb = XLSX.utils.book_new();

                    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

                    // 4. 生成文件并保存
                    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
                    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), '浩硕打靶机生产记录数据导出.xlsx');
                } else {
                    this.$message.error(res.data.Content)
                }
            })
            this.loading = false
        },
        getTime(date) {
            if (date == null) {
                return;
            }
            var dateString = new Date(date); // 注意js里面的getMonth是从0开始的
            let H =
                dateString.getHours() < 10
                    ? "0" + dateString.getHours()
                    : dateString.getHours();
            let M =
                dateString.getMinutes() < 10
                    ? "0" + dateString.getMinutes()
                    : dateString.getMinutes();
            let S =
                dateString.getSeconds() < 10
                    ? "0" + dateString.getSeconds()
                    : dateString.getSeconds();
            let FormattedDateTime =
                dateString.getFullYear() +
                "-" +
                (dateString.getMonth() + 1) +
                "-" +
                dateString.getDate() +
                " " +
                H +
                ":" +
                M +
                ":" +
                S;
            return FormattedDateTime;
        },
        setTimeValue() {
            let timeDate = new Date();
            let Y = timeDate.getFullYear();
            let H = timeDate.getHours();
            let M = timeDate.getMonth() + 1;
            let D = timeDate.getDate();
            M = M < 10 ? "0" + M : M;
            D = D < 10 ? "0" + D : D;
            if (this.timeDate === "08:00:00") {
                // this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
                // this.dataValue[1] = `${Y}-${M}-${D} ${
                //   this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
                // }`;

                this.startTime = dayjs().startOf("date").set('hour', 8).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
                this.endTime = dayjs().startOf("date").set('hour', 20).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
            } else {
                // this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
                // this.dataValue[1] = moment(`${Y}-${M}-${D}`).add(+1,'day').format(`YYYY-MM-DD ${this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"}`)
                this.startTime = dayjs().startOf("date").set('hour', 20).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
                this.endTime = dayjs().startOf("date").subtract(-1, 'days').set('hour', 8).set('minute', 0).set('second', 0).format("YYYY-MM-DD HH:mm:ss")
            }
        },

        GetAllTemplateFn() {
            GetAllTemplate().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.allTempalte = res.data.Datas
                }
            })
        },

        showDetail(row) {
            let dictionary = [{
                checkTemplate: "板料检验分组",
                xlsxNo: "zl0014"
            }, {
                checkTemplate: "油墨纸箱检验分组",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "PP检验分组",
                xlsxNo: "zl0015"
            }, {
                checkTemplate: "喷锡",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "物料通用检验分组",
                xlsxNo: "zl0016"
            }, {
                checkTemplate: "铜箔检验分组",
                xlsxNo: "zl0013"
            }]

            let target = dictionary.find(a => a.checkTemplate == row.CCHECK_TEMPLATE)
            let CCODE = ""    //默认模板
            if (target) {
                CCODE = target.xlsxNo
            } else {
                this.$message.warning("未设置默认模板，预览失败");
                return
            }


            const params = {
                Parameter: {
                    "inspectNo": row.CCHECK_NO,
                },
                TemplateNo: CCODE
            };
            ExportPdf(params).then(res => {
                var blob = new Blob([res], { type: "application/pdf" }); // 确保类型为PDF
                var url = URL.createObjectURL(blob);
                this.showViewFile = true
                this.rowFile = url
            }).catch(error => {
                this.$message.error(error);
            });
        },

        // 获取送检记录数据 
        GetRecords() {
            let params = {
                condition: this.checkResult,
                result: this.selectResult,
                device: this.selectDevice,
                startTime: this.startTime,
                endTime: this.endTime,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
            };
            GetRecords(params)
                .then((res) => {
                    console.log(res);
                    if (res.code === 200 && res.data.Success) {
                        this.tableData = res.data.Datas;
                        this.pageParams.totalResult = res.data.TotalRows;
                        this.loading = false
                    } else {
                        this.$message(res.message.msg);
                    }
                    this.loading = false
                })
                .catch((err) => {
                    console.log(err);
                });
        },


        // 重置
        reset() {
            this.orderValue = '' // 工单编号
            this.listP = '' //流程卡号
            this.classes = '' //班次
            this.result = '-1'
            this.testC = '' //测试项目
            this.typeValue = '' //型号
            this.setTimeValue()
            this.$set(this.dataValue)

            this.startTime = dayjs().subtract(7, 'days').format("YYYY-MM-DD")
            this.endTime = dayjs().format("YYYY-MM-DD")

            this.GetRecords()
        },

        // 筛选
        screenBtn() {
            this.loading = true
            this.pageParams.currentPage = 1
            this.GetRecords()
        },
        //分页
        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage;
            this.pageParams.pageSize = val.pageSize;
            this.GetRecords()
        },
    },
};
</script>
<style lang="scss">
.HSResultRecords {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 127px);

    .el-table-css-height-hs {
        height: calc(100vh - 230px);
    }
}
</style>