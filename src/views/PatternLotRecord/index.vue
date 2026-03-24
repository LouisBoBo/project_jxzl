<template lang="">
  <div
    class="PatternLotRecord"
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
      <vxe-column field="CPART_OP" title="操作类型"></vxe-column>
      <vxe-column field="CPART_NAME" title="料号名"></vxe-column>
      <vxe-column field="CC_MJ" title="C面积"></vxe-column>
      <vxe-column field="CS_MJ" title="S面积"></vxe-column>
      <vxe-column field="CSN_DENSITY" title="镀锡密度"></vxe-column>
      <vxe-column field="CSN_T" title="镀锡时间"></vxe-column>
      <vxe-column field="CCU_DENSITY" title="镀铜密度"></vxe-column>
      <vxe-column field="CCU_T" title="镀铜时间"></vxe-column>
      <vxe-column field="CNEWDATE" title="操作时间"></vxe-column>
      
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
  name: "PatternLotRecord",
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
  
  
  },
  created() {
    this.GetAll();
  },
  mounted() {},
  methods: {

    // 列表
    GetAll() {
      let params = {
        condition: this.keywords,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetAll(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableData = res.data.Datas;
          this.pageParams.totalResult = res.data.TotalRows;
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
 

    // 重置
    reset() {
      this.loading = true;
      this.keywords = "";
     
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
.PatternLotRecord {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 275px);
  }
}

</style>
