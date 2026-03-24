<template lang="">
  <div class="InspectListWarefire">
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
      <template #buttons>
        <div style="display: flex; align-items: center; width: 100%">
          <div style="display: flex; align-items: center">
            <span>工序：</span>
            <el-select
              filterable
              style="width: 60%"
              v-model="working"
              size="mini"
              :filter-method="prodCode"
            >
              <el-option
                v-for="item in procedure"
                :key="item.CID"
                :label="item.CPROCESS_NAME"
                :value="item.CID"
              >
              </el-option>
            </el-select>
          </div>

          <!-- 工单编号 -->
          <div style="display: flex; align-items: center">
            <span>工单编号：</span>
            <el-input
              style="width: 60%; margin: 0 5px"
              size="mini"
              v-model="orderValue"
              @keyup.enter.native="screenBtn"
              placeholder="工单编号"
            />
          </div>

          <!-- 时间 -->
          <div style="display: flex; align-items: center">
            <span>时间：</span>
            <el-date-picker
              style="width: 85%"
              size="mini"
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
          </div>
        </div>
      </template>
      <template #tools>
        <div style="display: flex; align-items: center">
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
            <vxe-button
              size="mini"
              icon="el-icon-upload"
              @click="exportAllDataEvent"
              >导出</vxe-button
            >
          </div>
        </div>
      </template>
    </vxe-toolbar>
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
      <template #buttons>
        <!-- 产品型号 -->
        <div style="display: flex; align-items: center">
          <span>型号：</span>
          <el-input
            style="width: 65%; margin: 0 5px"
            size="mini"
            v-model="typeValue"
            @keyup.enter.native="screenBtn"
            placeholder="产品编码/型号"
          />
        </div>

        <!-- 流程卡号 -->
        <div style="display: flex; align-items: center">
          <span>流程卡号：</span>
          <el-input
            style="width: 60%; margin: 0 5px"
            size="mini"
            v-model="listP"
            @keyup.enter.native="screenBtn"
            placeholder="流程卡号"
          />
        </div>

        <!-- 班次 -->
        <div style="display: flex; align-items: center">
          <span>班次：</span>
          <el-select
            filterable
            style="width: 70%"
            size="mini"
            v-model="classes"
          >
            <el-option
              v-for="item in product"
              :key="item.CID"
              :label="item.CSHIFT"
              :value="item.CSHIFT"
            >
            </el-option>
          </el-select>
        </div>
      </template>
    </vxe-toolbar>
    <vxe-table
      border
      ref="xTable1"
      show-overflow
      :data="tableData"
      :export-config="{}"
      :footer-method="footerMethod"
      :loading="loading"
      resizable
      @cell-dblclick="handleTableRow"
      :row-config="{ isHover: true, isCurrent: true }"
      show-footer
    >
      <vxe-column sortable
        field="CINSPECT_CODE"
        title="检验单号"
        width="10%"
      ></vxe-column>
      <vxe-column sortable field="CPROCESS_NAME" title="工序" width="10%"></vxe-column>
      <vxe-column sortable field="CTEMPLATE_NAME" title="送检模板"  width="10%" ></vxe-column>
      <vxe-column sortable field="CMO_LOT" title="流程卡号" width="10%"></vxe-column>
      <vxe-column sortable field="CINSPECT_TYPE" title="检验类型" width="120">
        <template #default="{ row }">
          <span>{{row.CTEST_ITEM_NAME}}</span>
        </template>
      </vxe-column>
      <vxe-column sortable field="CITEM_NO" title="产品型号" width="10%"></vxe-column>
      <vxe-column sortable
        field="CUSTOMER_CODE"
        title="客户代码"
        width="8%"
      ></vxe-column>
      <vxe-column sortable
        field="CSCAN_BARCODE"
        title="工单编号"
        width="10%"
      ></vxe-column>
      <vxe-column sortable field="CSUBMIT_QTY" title="送检数量" width="7%"></vxe-column>
      <vxe-column sortable field="CUNIT" title="单位" width="7%"></vxe-column>
      <vxe-column sortable field="CSUBMIT_TIME" title="送检时间" width="10%">
        <template #default="{ row }">
          <span>{{ getTime(row.CSUBMIT_TIME) }}</span>
        </template>
      </vxe-column>
      <vxe-column sortable
        field="CSUBMIT_USER_NAME"
        title="送检人"
        width="7%"
      ></vxe-column>
      <!-- <vxe-column sortable field="CPOSITION" title="取样位置"  width="7%" ></vxe-column>
              <vxe-column sortable field="CSUBMIT_REQUEST" title="送检要求"  width="7%" ></vxe-column> -->
      <vxe-column sortable
        field="CSUBMIT_REMARK"
        title="送检备注"
        width="7%"
      ></vxe-column>
      <vxe-column sortable title="操作" width="5%" fixed="right">
        <template #default="{ row }">
          <el-button type="text" @click="editAssay(row)">检验</el-button>
        </template>
      </vxe-column>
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

    <!-- 详情弹窗 -->
    <vxe-modal maskClosable='true'  show-zoom resize 
      v-model="showEdit"
      v-if="showEdit"
      width="1200"
      @close="close('form')"
      title="编辑检验记录"
    >
      <template #default>
        <vxe-table
          ref="xTable2"
          border
          align="center"
          height="400"
          show-overflow
          keep-source
          :loading="loading1"
          :column-config="{ resizable: true }"
          :row-config="{ isHover: true }"
          :data="tableData1"
          :edit-config="{ trigger: 'click', mode: 'cell' }"
        >
          <vxe-column sortable
            align="left"
            width="70"
            field="CSEQ"
            title="序号"
            fixed="left"
          >
          </vxe-column>

          <vxe-column sortable
            align="left"
            width="120"
            field="CTEMPLATE_ITEM_NAME"
            title="项目名称"
            fixed="left"
          >
            <template #default="{ row }">
              <span v-if="row.CIS_MUST == 'Y'" style="color: red">*&nbsp;</span>
              <span v-else>&nbsp;&nbsp;</span>
                {{ row.CTEMPLATE_ITEM_NAME }}
            </template>
          </vxe-column>

          <!-- <vxe-column sortable
            align="left"
            width="120"
            field="CTEMPLATE_ITEM_DESC"
            title="项目描述"
            fixed="left"
          >
          </vxe-column> -->

          <vxe-column sortable
            align="left"
            width="110"
            field="CPOSITION"
            title="取样位置"
            fixed="left"
          >
            <template #default="{ row }">
              <span>{{ row.CPOSITION }}</span>
            </template>
          </vxe-column>

          <vxe-column sortable
            align="left"
            width="180"
            field="CSUBMIT_REQUEST"
            title="送检要求"
            fixed="left"
          >
            <template #default="{ row }">
              <vxe-input
                type="text"
                size="small"
                v-model="row.CSUBMIT_REQUEST"
              />
            </template>
          </vxe-column>
          <vxe-column sortable width="200" align="left" field="CINPUT_TYPE" title="录入值">
            <template #default="{ row }">
              <!-- <vxe-input
                @blur="changeInput(row)"
                type="text"
                size="small" 
                v-model="row.CINPUT_VALUE" /> -->
                <div v-if="row.CINPUT_TYPE == 0">
                  <vxe-input
                  @blur="changeInput(row)"
                  type="text"
                  size="small" 
                  v-model="row.CINPUT_VALUE" />
                </div>
                <div v-else-if="row.CINPUT_TYPE == 1"  style='display: flex;flex-wrap: wrap;'>
                    <vxe-input
                    @blur="changeInput(row)"
                    type="text"
                    size="small" 
                    v-model="row.CINPUT_VALUE" />
                </div>
                <div v-else-if="row.CINPUT_TYPE == 4">
                  <el-select
                    v-model="row.CINPUT_VALUE"
                    placeholder="请选择"
                    size="mini"
                    @change="changeInput(row)"
                    >
                    <el-option
                      v-for="item in getOptions(row.CLIST_SOURCE)"
                      :key="item"
                      :label="item"
                      :value="item"
                    >
                    </el-option>
                  </el-select>
                </div>
                <div v-else-if="row.CINPUT_TYPE == 5">
                  <el-select
                    v-model="row.CINPUT_VALUE"
                    filterable
                    size="mini"
                    allow-create
                    default-first-option
                    placeholder="请选择"
                    @change="changeInput(row)"
                  >
                    <el-option
                      v-for="item in getOptions(row.CLIST_SOURCE)"
                      :key="item"
                      :label="item"
                      :value="item"
                    >
                    </el-option>
                  </el-select>
                </div>
                <div v-else-if="row.CINPUT_TYPE == 6">
                  <el-select
                    @change="changeInput(row)"
                    size="mini"
                    v-model="row.CINPUT_VALUE"
                    multiple
                    filterable
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in getOptions(row.CLIST_SOURCE)"
                      :key="item"
                      :label="item"
                      :value="item"
                    >
                    </el-option>
                  </el-select>
                </div>

                <div v-else-if="row.CINPUT_TYPE == 8">
                  <el-radio-group
                    size="mini"
                    v-model="row.CINPUT_VALUE"
                    @change="changeInput(row)"
                  >
                    <el-radio-button
                      v-for="ele in getOptions(row.CLIST_SOURCE)"
                      :label="ele"
                    ></el-radio-button>
                  </el-radio-group>
                </div>

                <div v-else-if="row.CINPUT_TYPE == 2">
                  <el-date-picker
                    @change="changeInput(row)"
                    size="mini"
                    v-model="row.CINPUT_VALUE"
                    type="datetime"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </div>
                <div v-else>
                  <vxe-input
                  @blur="changeInput(row)"
                  type="text"
                  size="small" 
                  v-model="row.CINPUT_VALUE" />
                </div>
            </template>
          </vxe-column>


          <vxe-column sortable
            align="left"
            width="90"
            field="CSTANDARD_MAX_VALUE"
            title="上限"
          >
            <template #default="{ row }">
              <span>{{ row.CSTANDARD_MAX_VALUE }}</span>
            </template>
          </vxe-column>


          
          <vxe-column sortable
            align="left"
            width="90"
            field="CSTANDARD_MIN_VALUE"
            title="下限"
          >
            <template #default="{ row }">
              <span>{{ row.CSTANDARD_MIN_VALUE }}</span>
            </template>
          </vxe-column>


          <vxe-column sortable align="left" width="120" title="上传图片" fixed="right">
            <template #default="{ row }">
              <el-upload
                style="display: inline-block"
                :show-file-list="false"
                :httpRequest="(e) => httpRequest4(e, row)"
                action=""
                ref="upload"
                accept="image/*"
              >
                <el-button type="text" size="mini"
                  >上传图片</el-button
                > </el-upload
              >&nbsp;&nbsp;
              <el-button type="text" size="mini" @click="submitSavaImg(row)"
                >预览</el-button
              >
            </template>
          </vxe-column>
        </vxe-table>

        <div
          style="
            display: flex;
            margin-bottom: 20px;
            justify-content: space-around;
            margin-top: 20px;
          "
        >
          <div style="display: flex; width: 200px; align-items: center">
            <span style="width: 30%">备注：</span>
            <el-input size="mini" v-model="eidtForm.CINSPECT_REMARK" />
          </div>

          <div style="display: flex; width: 200px; align-items: center">
            <span style="width: 35%">判断结果:</span>
            <el-radio-group v-model="CRESULT" @change="getChange">
              <el-radio :label="1">ACC</el-radio>
              <el-radio :label="2">REJ</el-radio>
            </el-radio-group>
          </div>

          <div
            style="
              display: flex;
              align-items: center;
              justify-content: flex-end;
              margin-top: 10px;
            "
          >
            <el-button type="primary" @click="Update">提交</el-button>
            <el-button @click="cancelAssay">取消</el-button>
          </div>
        </div>
      </template>
    </vxe-modal>
    <vxe-modal maskClosable='true'  show-zoom resize  v-model="showEdit1" width="900">
      <template #title>
        <span>{{ "预览图片" }}</span>
      </template>
      <template #default>
        <div style="height: 500px">
          <div v-for="url in imgList" style="position: relative">
            <div
              title="点击删除"
              @click="close_img(url)"
              style="
                font-size: 20px;
                right: 0;
                color: red;
                cursor: pointer;
                z-index: 40;
                position: absolute;
              "
            >
              点击删除
            </div>
            <el-image
              style="
                height: 480px;
                width: 100%;
                margin-bottom: 10px;
                position: relative;
                text-align: center;
                background: #ccc;
                border: 1px solid #ccc;
              "
              :key="url.CIMAGE_PATH"
              :src="url.CIMAGE_PATH"
            >
            </el-image>
          </div>
        </div>
      </template>
    </vxe-modal>
  </div>
</template>
<script>
import {
  GetSubmissionWeb,
  GetSubmissionProcess,
  GetTemplateItemById,
  GetTemplateData,
  Save,
  GetTestItemById,
  GetImages,
  SaveImage,
  UploadImages,
  SaveImages,
  GetStandardImg,
  DeleteStandardImg,
} from "./Api";
import debounce from 'lodash/debounce';
import moment from "moment";
export default {
  name: "InspectListWarefire",
  components: {},
  data() {
    return {
      yulanId: "",
      imgList: [],
      showEdit1: false,
      eidtForm: {},
      dataValue: [],
      showImage: false,
      loading1: false,
      procedure: [], //工序
      working: "", //工序
      orderValue: "", //工单号
      typeValue: "", //产品型号
      keyword: "", //关键词搜索
      tableData: [], //表单数据
      tableData1: [], // 弹窗数据
      showEdit: false, //弹窗
      ptypeList: [
        {
          value: "Y",
          label: "是",
        },
        {
          value: "N",
          label: "否",
        },
      ],
      statusValue: "",
      listP: "", //流程卡号
      workCmo: [], //流程卡号
      templateOption: [],
      classes: "", //班次
      showEdit: false,
      moment,
      CRESULT: 1,
      product: [
        {
          CID: 1,
          CSHIFT: "白班",
        },
        {
          CID: 2,
          CSHIFT: "晚班",
        },
      ], //班次
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 10,
      }, //分页
      id: 0, //post提交
      title: "",
      explain: "", //文本域
      loading: false,
      Records: [], //复选框
      imageList: [],
      newFileList: [],
      dialogVisible: false,
      dialogImageUrl: "",
      disabled: false,
      itemID: "",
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
    this.setTimeValue();
    this.GetSubmissionWeb();
    this.GetSubmissionProcess();
  },
  mounted() {},
  methods: {
    //下拉选择
    getOptions(value) {
      return value.split(";").filter((item) => item !== "") || [];
    },
    //删除图片
    close_img(row) {
      DeleteStandardImg({ Id: row.CID }).then((res) => {
        if (res.code === 200 && res.data.Success) {
          this.$message.success(res.data.Content);
          const param = {
            Id: this.yulanId,
          };
          GetStandardImg(param).then((res) => {
            if (res.code === 200 && res.data.Success) {
              if (res.data.Datas.length > 0) {
                this.imgList = res.data.Datas;
              } else {
                this.imgList = [];
              }
            } else {
              this.$message.error(res.data.Content);
            }
          });
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },
    submitSavaImg(row) {
      this.yulanId = row.CID;
      const param = {
        Id: row.CID,
      };
      GetStandardImg(param).then((res) => {
        if (res.code === 200 && res.data.Success) {
          if (res.data.Datas.length > 0) {
            this.showEdit1 = true;
            this.imgList = res.data.Datas;
          } else {
            this.$message.error("暂无图片");
          }
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },
    httpRequest4(file, row) {
      const formData = new FormData();

      // 将文件对象添加到 FormData 中
      formData.append("formFile", file.file);

      UploadImages(formData).then((res) => {
        if (res.code === 200 && res.data.Success) {
          var params = [
            {
              CPL_LOG_ITEM_ID: row.CID,
              CIMAGE_NAME: file.file.name,
              CIMAGE_PATH:
                "http://" +
                res.data.Datas.CSTORAGE_HOST +
                "/" +
                res.data.Datas.CFILE_PATH,
            },
          ];

          SaveImages(params).then((res) => {
            if (res.code === 200 && res.data.Success) {
              this.$message.success(res.data.Content);
            } else {
              this.$message.error(res.data.Content);
            }
          });
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },

    GetTemplateItemById() {
      GetTemplateItemById({ templateId: this.eidtForm.CTEMPLATE_NAME }).then(
        (res) => {
          if (res.code == 200 && res.data.Success) {
            this.tableData1 = res.data.Datas;
          }
        }
      );
    },

    //  取消
    colesImage() {
      this.showImage = false;
    },

    // 提交图片
    saveImage() {
      SaveImage(
        this.imageList.map((item) => {
          item.CPL_LOG_ITEM_ID = this.itemID;
          return item;
        })
      ).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content);
          this.showImage = false;
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },

    getChange(val) {
      this.CRESULT = val;
    },

    //获取弹窗数据
    GetTestItemById() {
      GetTestItemById({ id: this.eidtForm.CID }).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.tableData1 = res.data.Datas;
        } else {
          this.$message.error(res.message.msg || res.data.Content);
        }
      });
    }, // 点击一整行显示弹窗

    handleTableRow({ row }) {
      this.editAssay(row);
    },

    // 检验按钮
    editAssay(row) {
      this.eidtForm = Object.assign({}, row);
      this.showEdit = true;
      this.GetTemplateData();
      this.GetTestItemById();
    },

    //  获取弹窗模板下拉数据
    GetTemplateData() {
      let params = {
        condition: "",
        number: 50,
      };
      GetTemplateData(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.templateOption = res.data.Datas;
        }
      });
    },

    filterTemplate(val) {
      let params = {
        condition: val,
        number: 50,
      };
      GetTemplateData(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.templateOption = res.data.Datas;
        }
      });
    },

    // 取消
    cancelAssay() {
      this.showEdit = false;
      this.eidtForm = {};
      this.tableData1 = [];
    },

    // 提交
    Update() {

      // 循环遍历每个对象
      this.tableData1.forEach((item,index) => {
          let standardMin = item.CSTANDARD_MIN_VALUE ? Number(item.CSTANDARD_MIN_VALUE) : null
          let standardMax = item.CSTANDARD_MAX_VALUE ? Number(item.CSTANDARD_MAX_VALUE) : null;
          let inputValue = item.CINPUT_VALUE ? Number(item.CINPUT_VALUE) : null;
           if(item.CIS_MUST==='Y'){

             if ((standardMin !== null && standardMax !== null) && inputValue === null) {
               this.$message.error(`第${index+1}行录入值不能为空`)
               throw new Error('');
              } else if ((standardMin !== null && standardMax !== null) && (inputValue < standardMin || inputValue > standardMax)) {
                this.$message.error(`第${index+1}行录入值不在范围内`)
                throw new Error('');
              }
            }
      });
       
      let data = {
        InspectInfo: {
          CID: this.eidtForm.CID,
          CINSPECT_REMARK: this.eidtForm.CINSPECT_REMARK,
          CRESULT: this.CRESULT,
        },
        InspectItems: this.tableData1,
      };
       
      Save(data).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content);
          this.showEdit = false;
          this.eidtForm = {};
          this.tableData1 = [];
          this.GetSubmissionWeb();
        } else {
          this.$message.error(res.data.Content);
        }
      });
    },
    sumNum(list, field) {
      let count = 0;
      list.forEach((item) => {
        count += Number(item[field]);
      });
      return count;
    },
    footerMethod({ columns, data }) {
      const sums = [];
      columns.forEach((column, columnIndex) => {
        if (columnIndex === 0) {
          sums.push("和值");
        } else {
          let sumCell = null;
          switch (column.property) {
            case "CSUBMIT_QTY":
              sumCell = this.sumNum(data, column.property);
              break;
          }
          sums.push(sumCell);
        }
      });
      // 返回一个二维数组的表尾合计
      return [sums];
    },

    close() {
      this.showEdit = false;
      this.eidtForm = {};
      this.tableData1 = [];
    },

    exportAllDataEvent() {
      this.loading = true;
      let params = {
        orderNo: this.orderValue, //工单编号
        processId: this.working == "" ? 0 : this.working,
        moLot: this.listP,
        itemNo: this.typeValue,
        // testName:this.testC,
        shift: this.classes,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
        startDt: this.dataValue[0],
        endDt: this.dataValue[1],
      };
      GetSubmissionWeb(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          res.data.Datas.forEach((item) => {
            if (item.CSUBMIT_TIME == null) {
              item.CSUBMIT_TIME = "";
            } else {
              item.CSUBMIT_TIME = this.getTime(item.CSUBMIT_TIME);
            }
          });
          this.$refs.xTable1.exportData({
            filename: "送检记录",
            type: "xlsx",
            isHeader: true,
            isFooter: true,
            data: res.data.Datas,
          });
          this.loading = false;
        } else {
          this.$message.error(res.data.Content);
        }
      });
      this.loading = false;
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
      let timeDate = new Date();
      let Y = timeDate.getFullYear();
      let H = timeDate.getHours();
      let M = timeDate.getMonth() + 1;
      let D = timeDate.getDate();
      M = M < 10 ? "0" + M : M;
      D = D < 10 ? "0" + D : D;
      if (this.timeDate === "08:00:00") {
        this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
        this.dataValue[1] = `${Y}-${M}-${D} ${
          this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
        }`;
      } else {
        this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`;
        this.dataValue[1] = moment(`${Y}-${M}-${D}`)
          .add(+1, "day")
          .format(
            `YYYY-MM-DD ${
              this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
            }`
          );
      }
    },
    delBtn(row) {
      let index = this.tableData1.findIndex((item) => item.CSEQ === row.CSEQ);
      this.tableData1.splice(index, 1);
    },
    // 获取列表数据
    GetSubmissionWeb() {
      let params = {
        orderNo: this.orderValue, //工单编号
        processId: this.working == "" ? 0 : this.working,
        moLot: this.listP,
        itemNo: this.typeValue,
        // testName:this.testC,
        shift: this.classes,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
        startDt: this.dataValue[0],
        endDt: this.dataValue[1],
      };
      GetSubmissionWeb(params)
        .then((res) => {
          if (res.code === 200 && res.data.Success) {
            this.tableData = res.data.Datas;
            this.pageParams.totalResult = res.data.TotalRows;
            this.loading = false;
          } else {
            this.$message(res.message.msg);
          }
          this.loading = false;
        })
        .catch((err) => {});
    },

    // 工序
    GetSubmissionProcess() {
      let params = {
        condition: this.working,
        number: 20,
      };
      GetSubmissionProcess(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.procedure = res.data.Datas;
        } else {
          this.$message.error("获取数据失败");
        }
      });
    },

    // 模糊搜索
    prodCode: debounce(function(val) {
        let params = {
            condition: val,
            number: 20,
        }
        GetSubmissionProcess(params).then((res) => {
            if (res.code == 200 && res.data.Success) {
                this.procedure = res.data.Datas
            } else {
                this.$message.error(res.data.Content)
            }
        })
      }, 300),
    // 录入值改变
    changeInput(row){
      console.log(row)
      let standardMin = row.CSTANDARD_MIN_VALUE ? Number(row.CSTANDARD_MIN_VALUE) : null
      let standardMax = row.CSTANDARD_MAX_VALUE ? Number(row.CSTANDARD_MAX_VALUE) : null;
      let inputValue = row.CINPUT_VALUE ? Number(row.CINPUT_VALUE) : null;
      if ((standardMin !== null && standardMax !== null) && inputValue === null) {
          this.$message.error(`第${index+1}行录入值不在范围内`)
      } else if ((standardMin !== null && standardMax !== null) && (inputValue < standardMin || inputValue > standardMax)) {
          this.$message.error(`第${index+1}行录入值不在范围内`)
      }
    },

    // 重置
    reset() {
      this.working = ""; //工序
      this.orderValue = ""; // 工单编号
      this.listP = ""; //流程卡号
      this.classes = ""; //班次
      this.typeValue = ""; //型号
      this.GetSubmissionWeb();
      this.setTimeValue();
      this.$set(this.dataValue);
    },

    // 筛选
    screenBtn() {
      this.loading = true;
      this.GetSubmissionWeb();
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage = val.currentPage;
      this.pageParams.pageSize = val.pageSize;
      this.GetSubmissionWeb();
    },
  },
};
</script>
<style lang="scss">
.InspectListWarefire {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 359px);
  }
  .vxe-table--render-default .vxe-body--column > .vxe-cell {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 3;
  }

  .vxe-body--column {
    cursor: move;
    font-size: 12px;
  }
}
</style>
