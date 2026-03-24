<template lang="">
  <div
    class="LowerBoardRecord"
  >
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">

      <template #tools>

        <div style="display:flex;align-items:center">
            <span>关键字：</span>
            <el-input
              clearable
              style="width: 65%; margin: 0 5px"
              size="mini"
              v-model="keywords"
              placeholder="输入关键字查询"
              @keyup.enter.native="screenBtn"
            />
          </div>


          <span>时间：</span>
            <el-date-picker
                size="mini"
                style="width:350px;margin-right:5px"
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
         
          <div style="display: flex; align-items: center">
            <vxe-button
              size="mini"
              status="primary"
              content="查询"
              icon="el-icon-search"
              @click="screenBtn"
            ></vxe-button>
            <vxe-button
              status="info"
              content="重置"
              @click="reset"
              size="mini"
              icon="el-icon-refresh-right"
            ></vxe-button>

        </div>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      ref="xTable1"
      :data="tableData"
      show-overflow
      resizable
      :row-config="{ isHover: true, isCurrent: true }"
      :export-config="{}"

      :loading="loading"
    >
      <vxe-column field="CPART_NAMEA" title="料号" width="120"></vxe-column>
      <vxe-column field="CPART_SUMA" title="板数"  width="120"></vxe-column>
      <vxe-column field="CSNST_A" title="电锡设时"  width="120"></vxe-column>
      <vxe-column field="CSNPT_A" title="电锡时间"  width="120"></vxe-column>
      <vxe-column field="CSNCAH_A" title="电锡C-AH"  width="120"></vxe-column>
      <vxe-column field="CSNSAH_A" title="电锡S-AH"  width="120"></vxe-column>
      <vxe-column field="CCUST_A" title="电铜设时"  width="120"></vxe-column>
      <vxe-column field="CCUPT_A" title="电铜时间"  width="120"></vxe-column>
      <vxe-column field="CCUCAH_A" title="电铜C-AH"  width="120"></vxe-column>
      <vxe-column field="CCUSAH_A" title="电铜S-AH"  width="120"></vxe-column>
      <vxe-column field="CSNNO" title="电锡槽"  width="120"></vxe-column>
      <vxe-column field="CCUNO" title="电铜槽"  width="120"></vxe-column>
      <vxe-column field="CPART_AB" title="A/B靶"  width="120"></vxe-column>
      <vxe-column field="CFB_NO" title="飞靶号"  width="120"></vxe-column>
      <vxe-column field="C1T" title="8#时间"  width="120"></vxe-column>
      <vxe-column field="C2T" title="9#时间"  width="120"></vxe-column>
      <vxe-column field="C3T" title="酸1时间"  width="120"></vxe-column>
      <vxe-column field="C4T" title="除油时间"  width="120"></vxe-column>
      <vxe-column field="C5T" title="14#时间"  width="120"></vxe-column>
      <vxe-column field="C6T" title="15#时间"  width="120"></vxe-column>
      <vxe-column field="C7T" title="微蚀时间"  width="120"></vxe-column>
      <vxe-column field="C8T" title="17#时间"  width="120"></vxe-column>
      <vxe-column field="C9T" title="18#时间"  width="120"></vxe-column>
      <vxe-column field="C10T" title="19#时间"  width="120"></vxe-column>
      <vxe-column field="C11T" title="20#时间"  width="120"></vxe-column>
      <vxe-column field="C12T" title="酸2时间"  width="120"></vxe-column>
      <vxe-column field="CUNLOAD_TIME" title="下板时间"  width="120"></vxe-column>
      <vxe-column field="CINLOAD_TIME" title="上板时间"  width="120"></vxe-column>
    
      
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
   
    
  </div>
</template>
<script>
import {
  GetAll,

} from "./Api";
import moment from "moment";

export default {
  name: "LowerBoardRecord",
  components: {},
  data() {
    return {
      moment,
      dataValue1: [],
      dataValue: [],
      tableData: [], //表单数据
      loading: false,
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 10,
      
      }, //分页
      keywords:'',
    };
  },
  computed: {
    timeDate() {
        let timeDate = new Date();
        let Y = timeDate.getFullYear();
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
    this.GetAll();
  },
  mounted() {},
  methods: {

    // 列表
    GetAll() {
      let params = {
        condition: this.keywords,
        startTime:moment(this.dataValue[0]).format('YYYY-MM-DD HH:mm:ss'),
        endTime:moment(this.dataValue[1]).format('YYYY-MM-DD HH:mm:ss'),
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetAll(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableData = res.data.Datas;
          this.pageParams.totalResult = res.data.TotalRows * 1
          this.loading = false;
        } else {
          this.$message.error(res.data.Content);
        }
        this.loading = false;
      });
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

      // 默认时间设置
      setTimeValue() {
          if (this.timeDate === "08:00:00") {
            this.dataValue[0] = moment().subtract(3,'days').format('YYYY-MM-DD 08:00:00')
            this.dataValue[1] = moment().format('YYYY-MM-DD 20:00:00')
          }else{
            this.dataValue[0] = moment().subtract(3,'days').format('YYYY-MM-DD 20:00:00')
            this.dataValue[1] = moment().format('YYYY-MM-DD 08:00:00')
          }
      },
 

    // 重置
    reset() {
      this.loading = true;
      this.keywords = "";
      this.setTimeValue()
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
.LowerBoardRecord {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 275px);
  }
}

</style>
