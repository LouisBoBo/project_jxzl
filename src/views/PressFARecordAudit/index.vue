<template>
  <div class="PressFARecordAudit">
    <vxe-toolbar>
      <template #buttons>
        <el-button 
              icon="el-icon-check"
              type="primary" 
              size="small" 
              @click="adopt">
              通过
          </el-button>

          <el-button 
              icon="el-icon-close"
              type="danger" 
              size="small" 
              @click="refuse">
              驳回
          </el-button>
      </template>
      <template #tools>
        <span style="color: #333; font-size: 12px">关键词：</span>
        <el-input
          class="searchInput"
          size="small"
          style="width: 180px"
          v-model="formData.condition"
          @keyup.enter.native="onSubmit"
          placeholder="请输入关键词"
        ></el-input>
        <span>日期时间 ：</span>
        <el-date-picker
          style="width: 250px; margin-right: 10px"
          size="small"
          v-model="dataValue"
          value-format="yyyy-MM-dd"
          :clearable="false"
          align="right"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        >
        </el-date-picker>
      
        <el-button
          type="primary"
          title="查询"
          size="small"
          icon="el-icon-search"
          @click="onSubmit"
          >查询</el-button
        >
       <el-button
          type="primary"
          title="重置"
          size="small"
          icon="el-icon-refresh-right"
          @click="reset"
          >重置</el-button
        > <!-- 
        <el-button size="small" icon="el-icon-upload" @click="exportAllDataEvent"
          >导出</el-button
        > -->
      </template>
    </vxe-toolbar>

    <vxe-table
      ref="xTable1"
      border
      align="center"
      show-overflow
      keep-source
      :loading="loading"
      :column-config="{ resizable: true }"
      :row-config="{ isHover: true }"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="55"></vxe-column>
      <vxe-column
        field="CITEM_NO"
        min-width="180"
        sortable
        title="生产型号"
      ></vxe-column>
      <vxe-column
        field="CDATE"
        min-width="150"
        sortable
        title="日期"
      ></vxe-column>
      <vxe-column
        field="CPP_SUPPLIER"
        min-width="80"
        sortable
        title="PP供应商"
      ></vxe-column>
      <vxe-column
        field="CPBKS"
        min-width="100"
        sortable
        title="排版块数"
      ></vxe-column>
      <vxe-column field="CTB_SPEC" min-width="80" sortable title="铜箔规格">
      </vxe-column>
      <vxe-column
        field="CYB_PROGRAM"
        min-width="80"
        sortable
        title="压板程式"
      ></vxe-column>
      <vxe-column field="CCREATOR1" min-width="120" sortable title="记录人">
      </vxe-column>
      <vxe-column
        field="CIPQC_SURE1"
        min-width="80"
        sortable
        title="IPQC确认"
      ></vxe-column>
      <vxe-column min-width="120" title="操作">
          <template #default="{ row }">
            <el-button type="text"  @click="EditBtn(row)">详情</el-button>
            <!-- <el-button type="text" style="color: red" @click="delBtn(row)">删除</el-button> -->
          </template>
        </vxe-column>
    </vxe-table>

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


    <!-- 编辑弹窗 -->
    <vxe-modal
      v-model="showEdit"
      title="详情"
      width="100%"
      height="100%"
      resize
      destroy-on-close
    >
      <template #default>
        <div>
          <div>
            <vxe-form :data="EditData">
              <vxe-form-item
                field="name"
                title="日期:"
                :span="12"
                :item-render="{}"
                v-model="EditData.CDATE"
              >
                <template>
                  <span>{{EditData.CDATE }}</span>
                  <!-- <vxe-input :value="EditData.CDATE"> </vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="nickname"
                title="生产型号:"
                :span="12"
                :item-render="{}"
               
              >
                <template #default="{data}">
                  <span>{{EditData.CITEM_NO }}</span>
                  <!-- <vxe-select
                    filterable
                   v-model="data.CITEM_NO"
                  >
                    <vxe-option
                      v-for="item in ItemList"
                      :key="item.CITEM_NO"
                      :value="item.CITEM_NO"
                      :label="item.CITEM_NAME"
                    ></vxe-option>
                  </vxe-select> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="role"
                title="PP供应商及规格："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CPP_SUPPLIER}}</span>
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="sex"
                title="排版块数/层数："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CPBKS}}</span>
                  <!-- <vxe-input
                    v-model="EditData.CPBKS"
                    placeholder="请输入排版块数/层数"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="铜箔规格："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CTB_SPEC}}</span>
                  <!-- <vxe-input
                    v-model="EditData.CTB_SPEC"
                    
                    placeholder="铜箔规格"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="压板程式："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CYB_PROGRAM}}</span>

                  <!-- <vxe-input
                    v-model="EditData.CYB_PROGRAM"
                    
                    placeholder="压板程式"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="记录人："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CCREATOR1}}</span>

                  <!-- <vxe-input
                    v-model="EditData.CCREATOR1"
                    
                    placeholder="请输入记录人"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="IPQC确认："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CIPQC_SURE1}}</span>

                  <!-- <vxe-input
                    v-model="EditData.CIPQC_SURE1"
                    
                    placeholder="请输入IPQC确认"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="X方向靶距标准值"
                :span="6"
                :item-render="{}"
                title-align="center"
              >
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="涨缩值"
                title-width="200%"
                :span="18"
                :item-render="{}"
                title-align="center"
              >
              </vxe-form-item>

              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>

                  <vxe-input
                    v-model="EditData.CX_TARGET"
                    disabled
                    placeholder="A板靶标间距X"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET1"
                    disabled
                    placeholder="涨缩值1"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET2"
                    disabled
                    placeholder="涨缩值2"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET3"
                    disabled
                    placeholder="涨缩值3"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET4"
                    disabled
                    placeholder="涨缩值4"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET5"
                    disabled
                    placeholder="涨缩值5"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CX_TARGET6"
                    disabled
                    placeholder="涨缩值6"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="Y方向靶距标准值"
                :span="6"
                :item-render="{}"
              >
              </vxe-form-item>
              <vxe-form-item
                field="age"
                title="涨缩值"
                title-width="200%"
                :span="18"
                :item-render="{}"
                title-align="center"
              >
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET"
                    disabled
                    placeholder="A板靶标间距Y"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET1"
                    disabled
                    placeholder="涨缩值1"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET2"
                    disabled
                    placeholder="涨缩值2"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET3"
                    disabled
                    placeholder="涨缩值3"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET4"
                    disabled
                    placeholder="涨缩值4"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET5"
                    disabled
                    placeholder="涨缩值5"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item field="age" :span="3" :item-render="{}">
                <template>
                  <vxe-input
                    v-model="EditData.CY_TARGET6"
                    disabled
                    placeholder="涨缩值6"
                    :span="3"
                  ></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="记录人："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CCREATOR2}}</span>
                  <!-- <vxe-input
                    disabled
                    v-model="EditData.CCREATOR2"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="IPQC确认："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CIPQC_SURE2}}</span>
                  <!-- <vxe-input
                    v-model="EditData.CIPQC_SURE2"
                    placeholder="请输入IPQC确认"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="可靠性实验"
                :span="24"
                :item-render="{}"
                title-align="center"
              ></vxe-form-item>
              <vxe-form-item
                field="name"
                title="爆板"
                :span="4"
                :item-render="{}"
                #default="{data }"
              >
                <vxe-radio-group v-model="data.CIS_BB" disabled>
                  <vxe-radio label="Y" content="有"></vxe-radio>
                  <vxe-radio label="N" content="无"></vxe-radio>
                </vxe-radio-group>
              </vxe-form-item>

              <vxe-form-item
                field="name"
                title="白点织纹"
                :span="4"
                :item-render="{}"
                #default="{data}"
              >
                <vxe-radio-group v-model="data.CIS_BDZW" disabled> 
                  <vxe-radio label="Y" content="有"></vxe-radio>
                  <vxe-radio label="N" content="无"></vxe-radio>
                </vxe-radio-group>
              </vxe-form-item>

              <vxe-form-item
                field="name"
                title="气泡折痕"
                :span="4"
                :item-render="{}"
                #default="{data}"
              >
                <vxe-radio-group v-model="data.CIS_QPZH" disabled>
                  <vxe-radio label="Y" content="有"></vxe-radio>
                  <vxe-radio label="N" content="无"></vxe-radio>
                </vxe-radio-group>
              </vxe-form-item>

              <vxe-form-item
                field="name"
                title="其他品质异常"
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{ EditData.CERROR }}</span>
                  <!-- <vxe-input
                    v-model="EditData.CERROR"
                    placeholder="请输入其他品质异常"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
            </vxe-form>
          </div>
          <div >
            <vxe-form>
              <vxe-form-item span="21"></vxe-form-item>
              <!-- <vxe-form-item >
                <el-button
                  type="primary"
                  title="新增数据"
                  size="medium"
                  icon="vxe-icon-add"
                  @click="AddData2"
                  >新增数据</el-button>
              </vxe-form-item> -->
            </vxe-form>
          </div>
          <div>
            <vxe-table
              ref="xTable"
              border
              align="center"
              show-overflow
              keep-source
              :loading="loading"
              :column-config="{ resizable: true }"
              :row-config="{ isHover: true }"
              :data="Details"
              height="200"
              
            >
              <vxe-column type="seq" width="55" title="序号"></vxe-column>
              <vxe-colgroup title="介质厚度">
                <vxe-column min-width="180" title="MI要求厚度及公差" #default="{row}">
                  <span>{{ row.CJZHD_MI }}</span>
                  <!-- <vxe-input v-model="row.CJZHD_MI" placeholder="请输入MI要求数据" disabled></vxe-input> -->
                </vxe-column>
                <vxe-column  min-width="150"  title="实测结果" #default="{row}">
                  <span>{{ row.CJZHD_RESULT }}</span>
                  <!-- <vxe-input v-model="row.CJZHD_RESULT" placeholder="请输入结果" disabled></vxe-input> -->
                </vxe-column>
              </vxe-colgroup>
              <vxe-colgroup title="压板厚度">
                <vxe-column  min-width="180"  title="MI要求厚度及公差" #default="{row}">
                  <span>{{ row.CYBHD_MI }}</span>
                  <!-- <vxe-input v-model="row.CYBHD_MI" placeholder="请输入MI要求数据" disabled></vxe-input> -->
                </vxe-column>
                <vxe-column min-width="150"  title="实测结果" #default="{row}">
                  <span>{{ row.CYBHD_RESULT }}</span>
                  <!-- <vxe-input v-model="row.CYBHD_RESULT" placeholder="请输入结果"></vxe-input> -->
                </vxe-column>
              </vxe-colgroup>
              <vxe-colgroup title="内层芯板厚度">
                <vxe-column  min-width="180"  title="MI要求厚度及公差" #default="{row}">
                  <span>{{ row.CNCXBHD_MI }}</span>
                  <!-- <vxe-input v-model="row.CNCXBHD_MI" placeholder="请输入MI要求数据"></vxe-input> -->
                </vxe-column>
                <vxe-column  min-width="150"  title="实测结果" #default="{row}">
                  <span>{{ row.CNCXBHD_RESULT }}</span>
                  <!-- <vxe-input v-model="row.CNCXBHD_RESULT" placeholder="请输入结果"></vxe-input> -->
                </vxe-column>
              </vxe-colgroup>
              <!-- <vxe-column min-width="120" title="操作">
                  <template #default="{ row }">
                    <el-button type="text" style="color: red" @click="delBtn2(row)">删除</el-button>
                  </template>
                </vxe-column> -->
            </vxe-table>
          </div>
          <div>
            <vxe-form :data="EditData">
              <vxe-form-item
                field="name"
                title="记录人："
                :span="12"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CCREATOR3 }}</span>
                  
                  <!-- <vxe-input
                    v-model="EditData.CCREATOR3"
                    placeholder="请输入记录人"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="结论"
                :span="24"
                :item-render="{}"
                #default="{data}"
              >
                <vxe-radio-group v-model="data.CRESULT" disabled>
                  <vxe-radio label="合格" content="合格"></vxe-radio>
                  <vxe-radio label="不合格" content="不合格"></vxe-radio>
                </vxe-radio-group>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="审核"
                :span="2"
                :item-render="{}"
              >
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="生产部"
                :span="6"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CAUDIT_PRODUCE }}</span>
                  <!-- <vxe-input
                    v-model="EditData.CAUDIT_PRODUCE"
                    placeholder="请输入"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="品质部"
                :span="6"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CAUDIT_QUALITY }}</span>
                  <!-- <vxe-input
                    v-model="EditData.CAUDIT_QUALITY"
                    placeholder="请输入"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
                field="name"
                title="工艺部"
                :span="6"
                :item-render="{}"
              >
                <template>
                  <span>{{EditData.CAUDIT_PROCESS }}</span>
                  <!-- <vxe-input
                    v-model="EditData.CAUDIT_PROCESS"
                    placeholder="请输入"
                  ></vxe-input> -->
                </template>
              </vxe-form-item>
              <vxe-form-item
              field="name"
              title="表单编号：ZL-PD-PRE-04-09 "
              :span="24"
              :item-render="{}"
            >
            </vxe-form-item>
            <vxe-form-item
              field="name"
              title="保存期限：汽车板16年，非汽车板3年"
              :span="24"
              :item-render="{}"
            >
            </vxe-form-item>
            <!-- <vxe-form-item align="center" title-align="left" :span="24">
              <template #default>
                <vxe-button type="submit" @click="Update">保存</vxe-button>
                <vxe-button type="reset" @click="close2">取消</vxe-button>
              </template>
            </vxe-form-item> -->
            </vxe-form>    
          </div>
        </div>
      </template>
    </vxe-modal>


    <vxe-modal v-model="showModal1" v-if="showModal1" width="700" :title="title">
        <template #default> 
            <div>
                <h3 style="color:#4d7a05;" v-if="title=='通过'"> 审核通过</h3>          
                <h3 style="color:#d9001b;" v-else> 审核驳回</h3>          
            </div>  
            <vxe-textarea 
                v-model="explain" 
                placeholder="请输入审核说明"
                size="medium" 
                maxlength="600"
                showWordCount
                resize="none"
                rows="10" 
                cols="90"
            ></vxe-textarea>
            <div style="text-align:right;margin-top:10px; margin-right:20px">
                <el-button 
                    type="primary" 
                    @click="submitForm" 
                    text-align="right"
                >提交</el-button>
                <el-button 
                    type="reset" 
                    @click="showModal1 = false" 
                    style="text-align:right"
                >取消</el-button>              
            </div>     
        </template>
    </vxe-modal>
  </div>
</template>

<script>
import {
  AddYhyj,
  GetShootItemData,
  AnalysisExcelFile,
  GetItemList,
  GetDetails,
  DeleteYhyj,
  UpdateYhyj,
  AuditYhyj
} from "./Api";
import { VXETable } from "vxe-table";
import moment from "moment";
import { getCookie } from "@/util/setStore";
export default {
  name: "PressFARecordAudit",

  data() {
    return {
      //新增数据详情
      NewData: {
        CITEM_NO: "", //生产型号
        CDATE: "", //日期
        CPP_SUPPLIER: "", //PP供应商
        CPBKS: "", //排版块数
        CTB_SPEC: "", //铜箔规格
        CYB_PROGRAM: "", //压板程式
        CCREATOR1: "", //记录人
        CIPQC_SURE1: "", //IPQC确认
        CY_TARGET: "", //A板靶标间距X
        CX_TARGET1: "", //涨缩值
        CX_TARGET2: "", //
        CX_TARGET3: "", //
        CX_TARGET4: "", //
        CX_TARGET5: "", //
        CX_TARGET6: "", //
        CX_TARGET: "", //A板靶标间距Y
        CY_TARGET1: "", //涨缩值
        CY_TARGET2: "", //
        CY_TARGET3: "", //
        CY_TARGET4: "", //
        CY_TARGET5: "", //
        CY_TARGET6: "", //
        CCREATOR2: "", //记录人
        CIPQC_SURE2: "", //IPQC确认
        CIS_BB: "", //爆板
        CIS_BDZW: "", //白点织纹
        CIS_QPZH: "", //气泡折痕
        CERROR: "", //其他品质异常
        CCREATOR3: "", //记录人
        CRESULT: "", //结论
        CAUDIT_PRODUCE: "", //审核生产部
        CAUDIT_QUALITY: "", //审核品质部
        CAUDIT_PROCESS: "", //审核工艺部
      },
      //用于重置新增数据
      NewData1: {
        CITEM_NO: "", //生产型号
        CDATE: "", //日期
        CPP_SUPPLIER: "", //PP供应商
        CPBKS: "", //排版块数
        CTB_SPEC: "", //铜箔规格
        CYB_PROGRAM: "", //压板程式
        CCREATOR1: "", //记录人
        CIPQC_SURE1: "", //IPQC确认
        CY_TARGET: "", //A板靶标间距X
        CX_TARGET1: "", //涨缩值
        CX_TARGET2: "", //
        CX_TARGET3: "", //
        CX_TARGET4: "", //
        CX_TARGET5: "", //
        CX_TARGET6: "", //
        CX_TARGET: "", //A板靶标间距Y
        CY_TARGET1: "", //涨缩值
        CY_TARGET2: "", //
        CY_TARGET3: "", //
        CY_TARGET4: "", //
        CY_TARGET5: "", //
        CY_TARGET6: "", //
        CCREATOR2: "", //记录人
        CIPQC_SURE2: "", //IPQC确认
        CIS_BB: "", //爆板
        CIS_BDZW: "", //白点织纹
        CIS_QPZH: "", //气泡折痕
        CERROR: "", //其他品质异常
        CCREATOR3: "", //记录人
        CRESULT: "", //结论
        CAUDIT_PRODUCE: "", //审核生产部
        CAUDIT_QUALITY: "", //审核品质部
        CAUDIT_PROCESS: "", //审核工艺部
      },
      //新增的MI要求厚度及公差数据
      newdata1:{
      CJZHD_MI:"",
      CJZHD_RESULT:"",
      CYBHD_MI:"",
      CYBHD_RESULT:"",
      CNCXBHD_MI:"",
      CNCXBHD_RESULT:""},
      EditData:{},//要编辑的数据
      CID1:'',//点击行的CID值
      showAdd: false,//新增弹窗
      showEdit: false,//编辑弹窗
      Details: [],//获取的MI要求厚度及公差数据信息
      data1: [],//存放新增的MI要求厚度及公差数据
      data2: [],//用于重置data的数据
      loading: true,
      dataValue: [],//起止时间
      name: "",
      form: {
        CFILE_BASE64: "",
        CFILE_NAME: "",
        CDAY: "",
        CSHIFFT: "白班",
      },
      rules: {
        CFILE_BASE64: [
          { required: true, message: "请选择文件", trigger: "blur" },
        ],
      },
      formData: {
        condition: "",
        startTime: "",
        endTime: "",
      },
      title: "",
      tableData: [],
      ItemList: [],
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
      },
      showModal1:false,
      explain:'',
    }
  },
  mounted() {
    this.dataValue = [
      moment().subtract(1, "days").format("YYYY-MM-DD"),
      moment().format("YYYY-MM-DD"),
    ];
    this.NewData.CDATE=this.getTime(new Date())
    this.NewData1.CDATE=this.getTime(new Date())
    // this.dataValue=[this.getTime(new Date()),this.getTime(new Date())]
    this.getBusinessList();
  },
  created() {
    this.$nextTick(() => {
      // 手动将表格和工具栏进行关联
      //   this.$refs.xTable.connect(this.$refs.xToolbar1);
    });
  },

  methods: {

      // 通过
      adopt() {
          const records = this.$refs.xTable1.getCheckboxRecords()
          if(records.length==0){
              return this.$message.error('请选择数据')
          } else {
              this.explain = ''
              this.showModal1 = true
              this.title = '通过'
          }      
      },

      // 驳回
      refuse() {
          const records = this.$refs.xTable1.getCheckboxRecords()
          if(records.length==0){
              return this.$message.error('请选择驳回数据')
          } else {
              this.explain = ''
              this.showModal1 = true
              this.title = '驳回'
          } 
      },


        // 提交
        submitForm(){
            const records = this.$refs.xTable1.getCheckboxRecords()  
            if (this.title == '通过') {
                AuditYhyj(
                    records.map(item=>({
                    "CID":item.CID,
                    "CAUDIT_STATUS":1,
                    "CAUDIT_DESC":this.explain
                }))).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content || '通过成功')
                        this.getBusinessList()
                        this.showModal1 = false
                    } else {
                        this.$message.error(res.data.Content || '通过失败')
                    }
                })
            }

            if (this.title == '驳回') {
                AuditYhyj(
                    records.map(item=>({
                    "CID":item.CID,
                    "CAUDIT_STATUS":2,
                    "CAUDIT_DESC":this.explain
                }))).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content || '驳回成功')
                        this.getBusinessList()
                        this.showModal1 = false
                    } else {
                        this.$message.error(res.data.Content || '驳回失败')
                    }
                })
            }
        },

    //编辑详情
    EditBtn(row){
      this.showEdit =true;
      this.EditData =row
      this.CID1=row.CID
      let data ={
        id:this.CID1
      }
      GetDetails(data)
      .then((res) => {
            if (res.code == 200 && res.data.Success) {
               res.data.Datas.map(item => {
              this.Details.push({
                CJZHD_MI:item.CJZHD_MI,
                CJZHD_RESULT:item.CJZHD_RESULT,
                CYBHD_MI:item.CYBHD_MI,
                CYBHD_RESULT:item.CYBHD_RESULT,
                CNCXBHD_MI:item.CNCXBHD_MI,
                CNCXBHD_RESULT:item.CNCXBHD_RESULT})
              });             
            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
            }
          });
    },
    //删除数据行
    delBtn(row){
    console.log(row)
      let data ={
        CID:row.CID
      }
      DeleteYhyj(data)
      .then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "删除成功",
                type: "success",
              });
              (this.pageParams.currentPage = 1), this.getBusinessList();
              this.showAdd = false;
            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
            }
          });
    },
    //删除数据行
    delBtn2(row){
      this.Details = this.Details.filter(item => item !== row);
      console.log(this.Details)
    },
    AddData(){
      console.log('1234')
      this.data1.push({...this.newdata1})
    },
    AddData2(){
      console.log('1234')
      this.Details.push({...this.newdata1})
    },
    //更新数据
    Update(){
      let data={
        CID:this.CID1,
        CITEM_NO:this.EditData.CITEM_NO, //生产型号
        CDATE: this.EditData.CDATE, //日期
        CPP_SUPPLIER: this.EditData.CPP_SUPPLIER, //PP供应商
        CPBKS: this.EditData.CPBKS, //排版块数
        CTB_SPEC: this.EditData.CTB_SPEC, //铜箔规格
        CYB_PROGRAM: this.EditData.CYB_PROGRAM, //压板程式
        CCREATOR1: this.EditData.CCREATOR1, //记录人
        CIPQC_SURE1: this.EditData.CIPQC_SURE1, //IPQC确认
        CY_TARGET: this.EditData.CY_TARGET, //A板靶标间距X
        CX_TARGET1: this.EditData.CX_TARGET1, //涨缩值
        CX_TARGET2: this.EditData.CX_TARGET2, //
        CX_TARGET3: this.EditData.CX_TARGET3, //
        CX_TARGET4: this.EditData.CX_TARGET4, //
        CX_TARGET5: this.EditData.CX_TARGET5, //
        CX_TARGET6: this.EditData.CX_TARGET6, //
        CX_TARGET: this.EditData.CX_TARGET, //A板靶标间距Y
        CY_TARGET1: this.EditData.CY_TARGET1, //涨缩值
        CY_TARGET2: this.EditData.CY_TARGET2, //
        CY_TARGET3: this.EditData.CY_TARGET3, //
        CY_TARGET4: this.EditData.CY_TARGET4, //
        CY_TARGET5: this.EditData.CY_TARGET5, //
        CY_TARGET6: this.EditData.CY_TARGET6, //
        CCREATOR2: this.EditData.CCREATOR2, //记录人
        CIPQC_SURE2: this.EditData.CIPQC_SURE2, //IPQC确认
        CIS_BB: this.EditData.CIS_BB, //爆板
        CIS_BDZW: this.EditData.CIS_BDZW, //白点织纹
        CIS_QPZH: this.EditData.CIS_QPZH, //气泡折痕
        CERROR: this.EditData.CERROR, //其他品质异常
        CCREATOR3: this.EditData.CCREATOR3, //记录人
        CRESULT: this.EditData.CRESULT, //结论
        CAUDIT_PRODUCE: this.EditData.CAUDIT_PRODUCE, //审核生产部
        CAUDIT_QUALITY: this.EditData.CAUDIT_QUALITY, //审核品质部
        CAUDIT_PROCESS: this.EditData.CAUDIT_PROCESS, //审核工艺部
        YAYJ_MI:this.Details//详细数据
      }
      UpdateYhyj(data).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              (this.pageParams.currentPage = 1), this.getBusinessList();
              this.showEdit = false;
              this.Details=[...this.data2];// 重新赋值为初始数据
            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
              this.NewData = Object.assign({}, this.NewData1); // 重新赋值为初始数据
              this.data1 = Object.assign({}, this.data2); // 重新赋值为初始数据
              

            }
          });
    },
    addProject(){
      this.showAdd=true;
    },
    AddYhyj(){
      
      let data={
        CITEM_NO:this.NewData.CITEM_NO, //生产型号
        CDATE: this.NewData.CDATE, //日期
        CPP_SUPPLIER: this.NewData.CPP_SUPPLIER, //PP供应商
        CPBKS: this.NewData.CPBKS, //排版块数
        CTB_SPEC: this.NewData.CTB_SPEC, //铜箔规格
        CYB_PROGRAM: this.NewData.CYB_PROGRAM, //压板程式
        CCREATOR1: this.NewData.CCREATOR1, //记录人
        CIPQC_SURE1: this.NewData.CIPQC_SURE1, //IPQC确认
        CY_TARGET: this.NewData.CY_TARGET, //A板靶标间距X
        CX_TARGET1: this.NewData.CX_TARGET1, //涨缩值
        CX_TARGET2: this.NewData.CX_TARGET2, //
        CX_TARGET3: this.NewData.CX_TARGET3, //
        CX_TARGET4: this.NewData.CX_TARGET4, //
        CX_TARGET5: this.NewData.CX_TARGET5, //
        CX_TARGET6: this.NewData.CX_TARGET6, //
        CX_TARGET: this.NewData.CX_TARGET, //A板靶标间距Y
        CY_TARGET1: this.NewData.CY_TARGET1, //涨缩值
        CY_TARGET2: this.NewData.CY_TARGET2, //
        CY_TARGET3: this.NewData.CY_TARGET3, //
        CY_TARGET4: this.NewData.CY_TARGET4, //
        CY_TARGET5: this.NewData.CY_TARGET5, //
        CY_TARGET6: this.NewData.CY_TARGET6, //
        CCREATOR2: this.NewData.CCREATOR2, //记录人
        CIPQC_SURE2: this.NewData.CIPQC_SURE2, //IPQC确认
        CIS_BB: this.NewData.CIS_BB, //爆板
        CIS_BDZW: this.NewData.CIS_BDZW, //白点织纹
        CIS_QPZH: this.NewData.CIS_QPZH, //气泡折痕
        CERROR: this.NewData.CERROR, //其他品质异常
        CCREATOR3: this.NewData.CCREATOR3, //记录人
        CRESULT: this.NewData.CRESULT, //结论
        CAUDIT_PRODUCE: this.NewData.CAUDIT_PRODUCE, //审核生产部
        CAUDIT_QUALITY: this.NewData.CAUDIT_QUALITY, //审核品质部
        CAUDIT_PROCESS: this.NewData.CAUDIT_PROCESS, //审核工艺部
        YAYJ_MI:this.data1//详细数据
      }
      AddYhyj(data).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              (this.pageParams.currentPage = 1), this.getBusinessList();
              this.showAdd = false;
              // this.NewData = Object.assign({}, this.NewData1); // 重新赋值为初始数据
              // this.data1 = Object.assign({}, this.data2); // 重新赋值为初始数据
              this.NewData ={...this.NewData1}; // 重新赋值为初始数据
              this.data1 = [...this.data2]; // 重新赋值为初始数据
            } else {
              this.$message({
                message: res.message.msg || res.data.Content,
                type: "error",
              });
              this.NewData = Object.assign({}, this.NewData1); // 重新赋值为初始数据
              this.data1 = Object.assign({}, this.data2); // 重新赋值为初始数据
            }
          });
    },
    print() {
      console.log("000000");
      console.log(this.NewData.CPP_SUPPLIER);
    },
    getTime(date) {
      if (date == null) {
        return;
      }
      var dateString = new Date(date); // 注意js里面的getMonth是从0开始的
      let FormattedDateTime =
        dateString.getFullYear() +
        "-" +
        (dateString.getMonth() + 1) +
        "-" +
        dateString.getDate();
      return FormattedDateTime;
    },
    //分页
    pageChange(val) {
      this.loading = true;
      this.pageParams.currentPage = val.currentPage;
      this.pageParams.pageSize = val.pageSize;
      this.getBusinessList();
    },
    //请求app权限
    getBusinessList() {
      //获取数据列表
      GetShootItemData({
        condition: this.formData.condition,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
      })
        .then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.tableData = res.data.Datas;
            this.pageParams.totalResult = res.data.TotalRows * 1
          } else {
            this.$message({
              message: res.message.msg || res.data.Content,
              type: "error",
            });
          }
          this.loading = false;
        })
        .catch((err) => {
          this.loading = false;
        });
      //获取生产型号列表
      GetItemList()
        .then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.ItemList = res.data.Datas;
          } else {
            this.$message({
              message: res.message.msg || res.data.Content,
              type: "error",
            });
          }
          this.loading = false;
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    exportAllDataEvent() {
      if (this.pageParams.totalResult == 0) {
        this.$message.error("没有数据导出");
        this.loading = false;
        return;
      }
      this.loading = true;
      let params = {
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        condition: this.formData.condition,
        pageIndex: 1,
        pageSize: this.pageParams.totalResult,
      };
      GetShootItemData(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.$refs.xTable.exportData({
            filename: "打靶机报表",
            type: "xlsx",
            isHeader: true,
            isFooter: true,
            data: res.data.Datas,
            columnFilterMethod: (row) => {
              if (row.$columnIndex == 0) {
                return false;
              }
              return true;
            },
          });
          this.loading = false;
        } else {
          this.$message.error(res.data.Content);
        }
      });
      this.loading = false;
    },

    cancel(formName) {
      this.$refs[formName].resetFields();
      this.showAdd = false;
    },
    close() {
      this.showAdd = false;
      this.NewData ={...this.NewData1}; // 重新赋值为初始数据
      this.data1 = [...this.data2]; // 重新赋值为初始数据
    },
    close2() {
      this.showEdit = false;
      this.Details =[...this.data2]; // 重新赋值为初始数据
    },
    
    onSubmit() {
      this.loading = true;
      this.pageParams.currentPage = 1;
      this.getBusinessList();
    },
    onRemove() {
      this.form.CFILE_NAME = "";
      this.form.CFILE_BASE64 = "";
    },
    // getProductData(val) {
    //   console.log("cs")
    //     GetItemList({
    //       condition: val,
    //     }).then((res) => {
    //       if (res.code == 200 && res.data.Success) {
    //         this.ItemList = res.data.Datas;
    //         //this.produce=val
    //       } else {
    //         this.$message.error(res.message.msg);
    //       }
    //     });
    //   },

    async readFileAndConvertToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function (e) {
          // e.target.result 将包含文件的Base64编码
          const base64Data = e.target.result;
          resolve(base64Data);
        };

        reader.onerror = function (error) {
          reject(error);
        };

        // 读取文件为DataURL，也就是Base64编码
        reader.readAsDataURL(file);
      });
    },
    //重置
    reset() {
      this.formData.condition = "";
      (this.pageParams.currentPage = 1),
      (this.dataValue = [
        moment().subtract(1, "days").format("YYYY-MM-DD"),
        moment().format("YYYY-MM-DD"),
      ]);
      this.NewData.CDATE=this.getTime(new Date())
      this.NewData1.CDATE=this.getTime(new Date())
      this.getBusinessList();
    },
    // submitForm(formName) {
    //   this.$refs[formName].validate((valid) => {
    //     if (valid) {
    //       AnalysisExcelFile(this.form).then((res) => {
    //         if (res.code == 200 && res.data.Success) {
    //           this.$message({
    //             message: "保存成功",
    //             type: "success",
    //           });
    //           (this.pageParams.currentPage = 1), this.getBusinessList();
    //           this.showEdit = false;
    //         } else {
    //           this.$message({
    //             message: res.message.msg || res.data.Content,
    //             type: "error",
    //           });
    //         }
    //       });
    //     } else {
    //       return false;
    //     }
    //   });
    // },
  },

};
</script>
<style lang="scss">
.PressFARecordAudit {
  .el-form-item__error {
    line-height: 5px;
  }
  padding: 5px 10px 0px 10px;
  background: #fff;
  .vxe-table--body-wrapper {
    height: calc(100vh - 268px);
  }
  .vxe-table--render-default .vxe-body--column > .vxe-cell {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 3;
  }
  .dialogContent {
    display: flex;
    height: 28px;
    justify-content: flex-start;
    align-items: center;
  }
}
.PressFARecordAudit1 {
  .vxe-table--body-wrapper {
    height: calc(100vh - 165px);
  }
}
</style>
