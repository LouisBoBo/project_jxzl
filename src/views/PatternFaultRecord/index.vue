<template lang="">
  <div
    class="PatternFaultRecord"
  >

           <el-tabs v-model="cur" type="border-card" @tab-click="changeTab">
            <el-tab-pane  label="生产记录" name="production">
                <vxe-toolbar class="toolbarCla" ref="xToolbar" style="margin-top:-8px">
<template #tools>

                    <el-input style="width: 180px;margin-right: 10px" size="small" v-model="conditionLeft" placeholder="关键字查询"
                        @keyup.enter.native="GetAll" />

                    <vxe-input v-model="startTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                    &nbsp;-&nbsp;
                    <vxe-input v-model="endTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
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
<el-table ref="xTable" :data="tableData" height="100hv" class="el-table-css-height-td" highlight-current-row
    style="width: 100%" >
  <el-table-column prop="MACH_CODE" label="设备代码" width="120" align="center" fixed="left" />
  <el-table-column prop="CREATION_TIME" label="上传时间" width="180" align="center" />

  <el-table-column prop="MATERIAL_NUMBER" label="料号" width="180" align="center" />
  <el-table-column prop="BOARD_COUNT" label="板数" width="80" align="center" />
  <el-table-column prop="TIN_ELECTROLYSIS_SETTING_TIME" label="电锡设时" width="100" align="center" />
  <el-table-column prop="TIN_ELECTROLYSIS_TIME" label="电锡时间" width="100" align="center" />
  <el-table-column prop="TIN_ELECTROLYSIS_C_AH" label="电锡C-AH" width="100" align="center" />
  <el-table-column prop="TIN_ELECTROLYSIS_S_AH" label="电锡S-AH" width="100" align="center" />
  <el-table-column prop="COPPER_ELECTROLYSIS_SETTING_TIME" label="电铜设时" width="100" align="center" />
  <el-table-column prop="COPPER_ELECTROLYSIS_TIME" label="电铜时间" width="100" align="center" />
  <el-table-column prop="COPPER_ELECTROLYSIS_C_AH" label="电铜C-AH" width="100" align="center" />
  <el-table-column prop="COPPER_ELECTROLYSIS_S_AH" label="电铜S-AH" width="100" align="center" />
  <el-table-column prop="TIN_ELECTROLYSIS_TANK" label="电锡槽" width="100" align="center" />
  <el-table-column prop="COPPER_ELECTROLYSIS_TANK" label="电铜槽" width="100" align="center" />
  <el-table-column prop="A_B_TARGET" label="A/B靶" width="80" align="center" />
  <el-table-column prop="FLYING_TARGET_SERIAL_NUMBER" label="飞靶流水号" width="120" align="center" />
  <el-table-column prop="WATER_WASH_TIME_8" label="8#水洗时间" width="110" align="center" />
  <el-table-column prop="WATER_WASH_TIME_9" label="9#水洗时间" width="110" align="center" />
  <el-table-column prop="ACID_1_TIME" label="酸1时间" width="100" align="center" />
  <el-table-column prop="DEGREASING_TIME" label="除油时间" width="100" align="center" />
  <el-table-column prop="WATER_WASH_TIME_14" label="14#水洗时间" width="110" align="center" />
  <el-table-column prop="WATER_WASH_TIME_15" label="15#水洗时间" width="110" align="center" />
  <el-table-column prop="MICROETCHING_TIME" label="微蚀时间" width="100" align="center" />
  <el-table-column prop="WATER_WASH_TIME_17" label="17#水洗时间" width="110" align="center" />
  <el-table-column prop="WATER_WASH_TIME_18" label="18#水洗时间" width="110" align="center" />
  <el-table-column prop="WATER_WASH_TIME_19" label="19#水洗时间" width="110" align="center" />
  <el-table-column prop="WATER_WASH_TIME_20" label="20#水洗时间" width="110" align="center" />
  <el-table-column prop="ACID_2_TIME" label="酸2时间" width="100" align="center" />
  <el-table-column prop="LOADING_TIME" label="上板时间" width="180" align="center" />
  <el-table-column prop="UNLOADING_TIME" label="下板时间" width="180" align="center" />
  
</el-table>

<vxe-pager align="right" size="small" @page-change="pageChangeLeft" :page-sizes="[
                        { label: `10条/页`, value: 10 },
                        { label: `20条/页`, value: 20 },
                        { label: `50条/页`, value: 50 },
                        { label: `100条/页`, value: 100 },
                        { label: `200条/页`, value: 200 },
                        { label: `500条/页`, value: 500 },
                        { label: `1000条/页`, value: 1000 },
                    ]" :current-page.sync="pageParams.currentPage" :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
                        'PrevPage',
                        'JumpNumber',
                        'NextPage',
                        'Sizes',
                        'Total',
                    ]">
</vxe-pager>

</el-tab-pane>

<el-tab-pane label="报警信息" name="alarm">
  <vxe-toolbar class="toolbarCla" ref="xToolbar" style="margin-top:-8px">
    <template #tools>
                    <el-input style="width: 180px;margin-right: 10px" size="small" v-model="conditionRight" placeholder="关键字查询"
                        @keyup.enter.native="GetAlarm" />

                    <vxe-input v-model="startTimeRight" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                    &nbsp;-&nbsp;
                    <vxe-input v-model="endTimeRight" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                    &nbsp;&nbsp;
                <el-button 
                    type="primary" 
                    size="small" 
                    icon="el-icon-search" 
                    @click="onSubmitAlarm"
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
  <el-table ref="xTable1" :data="tableDataAlarm" height="100hv" class="el-table-css-height-td" highlight-current-row
     style="width: 100%">
    
  <el-table-column prop="CDEVICE_NAME" label="设备代码" width="110" align="center" />
  <el-table-column prop="CERROR_MESSAGE" label="报警信息"  align="center" />
  <el-table-column prop="CORDER_NO" label="报警类型" width="110" align="center" />
  <el-table-column prop="CDATETIME_CREATED" label="报警时间"  align="center" />

  </el-table>

  <vxe-pager align="right" size="small" @page-change="pageChangeLeft" :page-sizes="[
                        { label: `10条/页`, value: 10 },
                        { label: `20条/页`, value: 20 },
                        { label: `50条/页`, value: 50 },
                        { label: `100条/页`, value: 100 },
                        { label: `200条/页`, value: 200 },
                        { label: `500条/页`, value: 500 },
                        { label: `1000条/页`, value: 1000 },
                    ]" :current-page.sync="pageParams.currentPage" :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
                        'PrevPage',
                        'JumpNumber',
                        'NextPage',
                        'Sizes',
                        'Total',
                    ]">
</vxe-pager>

</el-tab-pane>
</el-tabs>

</div>
</template>
<script>
import {
  GetGEProductRecords,
  GetGEAlarmRecords,
} from "./Api";
import moment from "moment";
import dayjs from "dayjs";
export default {
  name: "PatternFaultRecord",
  components: {},
  data() {
    return {
      moment,
      startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

      startTimeRight: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTimeRight: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

      tableData: [], //表单数据
      loading: false,
      pageParams: {
        currentPage: 1,
        pageSize: 50,
        totalResult: 0,
      }, //分页
      keywords: '',

      cur: "production",

      tableData: [],
      conditionLeft: "",

      tableDataAlarm: [],
      conditionRight: "",
    };
  },
  computed: {


  },
  created() {
    this.GetAll();
  },
  mounted() { },
  methods: {

    // 列表
    GetAll() {
      this.onSubmit()
    },

    GetAlarm(){
      this.onSubmitAlarm()
    },

    changeTab(){
      this.pageParams.currentPage = 1
      
      if (this.cur == "production"){
        this.onSubmit()
      }else{
        this.onSubmitAlarm()
      }
    },

    onSubmit(){
      let params = {
        condition: this.conditionLeft,
        startTime: this.startTime,
        endTime: this.endTime,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetGEProductRecords(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableData = res.data.Datas;
          this.pageParams.totalResult = res.data.TotalRows;
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },

    onSubmitAlarm(){
      let params = {
        condition: this.conditionRight,
        startTime: this.startTimeRight,
        endTime: this.endTimeRight,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetGEAlarmRecords(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableDataAlarm = res.data.Datas;
          this.pageParams.totalResult = res.data.TotalRows;
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },

    pageChangeLeft(){
      if (this.cur == "production"){
        this.onSubmit()
      }else{
        this.onSubmitAlarm()
      }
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


    // 重置
    reset() {
      this.conditionLeft = "";
      this.startTime = dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
      this.endTime =  dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),
      this.pageParams.currentPage = 1;
      this.GetAll();
    },
    // 筛选
    screenBtn() {
      this.pageParams.currentPage = 1;
      this.GetAll();
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage = val.currentPage;
      this.pageParams.pageSize = val.pageSize;
      this.GetAll();
    },
  },
};
</script>
<style lang="scss">
.PatternFaultRecord {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);

  .vxe-table--body-wrapper {
    height: calc(100vh - 275px);
  }

  .el-table-css-height-td {
    height: calc(100vh - 285px);
  }
}
</style>
