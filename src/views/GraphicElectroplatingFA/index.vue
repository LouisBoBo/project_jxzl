<!-- 包装规则 -->
<template>
  <div class="GraphicElectroplatingFA">
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
      <template #buttons>
        <el-button type="primary" size="small" icon="el-icon-plus" @click="addProject">新增</el-button>
      </template>
      <template #tools>
        <span style="color: #333; font-size: 14px">状态&ensp;</span>
        <el-select style="width: 180px; margin: 0 10px" v-model="auditStatus" size="small" clearable placeholder="请选择">
          <el-option key="1" label="全部" value="-9"></el-option>
          <el-option key="2" label="待审核" value="0"></el-option>
          <el-option key="3" label="已审核" value="1"></el-option>
        </el-select>

        <span style="color: #333; font-size: 14px">关键词&ensp;</span>
        <el-input style="width: 180px; margin: 0 10px" size="small" v-model="name" placeholder="请输入"
          @keyup.enter.native="onSubmit" />
        <span class="demonstration">日期&ensp;</span>
        <el-date-picker style="width: 250px; margin-right: 10px" size="small" v-model="dataValue"
          value-format="yyyy-MM-dd" :clearable="false" align="right" type="daterange" range-separator="至"
          start-placeholder="开始日期" end-placeholder="结束日期">
        </el-date-picker>

        <el-button type="primary" size="small" icon="el-icon-search" @click="onSubmit">查询</el-button>

        <el-button type="info"  @click="reset" size="small" icon="el-icon-refresh-right">重置</el-button>
        <el-button size="small" icon="el-icon-upload" @click="exportAllDataEvent">导出</el-button>
      </template>
    </vxe-toolbar>

    <vxe-table border ref="xTable1" align="center" show-overflow resizable
      :row-config="{ isHover: true, isCurrent: true }" :data="tableData">
      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
      <vxe-column sortable field="CDISPLAY_NAME" title="提交人" min-width="120"></vxe-column>
      <vxe-column sortable field="CDATETIME_CREATED" title="提交时间" min-width="120">
        <template #default="{ row }">
          <span>{{ getTime(row.CDATETIME_CREATED) }}</span>
        </template>
      </vxe-column>
      <vxe-column sortable field="CITEM_NO" title="产品编号" min-width="120"></vxe-column>
      <vxe-column sortable field="CLINE" title="生产线别" width="100"></vxe-column>
      <vxe-column sortable field="CDATE" title="日期" width="140">
        <template #default="{ row }">
          {{ getDate(row.CDATE) }}
        </template>
      </vxe-column>
      <vxe-column sortable field="CSAMPLE_QTY" title="取样数量" width="100"></vxe-column>
      <vxe-column sortable field="CLEN" title="长" width="80"></vxe-column>
      <vxe-column sortable field="CWIDE" title="宽" width="80"></vxe-column>
      <vxe-column sortable field="CSIZE" title="尺寸" width="80"></vxe-column>
      <vxe-column sortable field="CTHICKNESS" title="压合/成品板厚" width="140"></vxe-column>
      <vxe-column sortable field="CDRILL_BIT" title="钻孔最小孔径" width="140"></vxe-column>
      <vxe-column sortable field="CCOPPER_THICKNESS" title="来料底铜厚度" width="140"></vxe-column>
      <vxe-column sortable field="CBD_COPPER_THICKNESS" title="板电孔铜厚度" width="140"></vxe-column>
      <vxe-column sortable field="CCS_CCOPER" title="C/S面受镀面积" width="140"></vxe-column>
      <vxe-column sortable field="CSS_CCOPER" title="S/S面受镀面积" width="140"></vxe-column>
      <vxe-column sortable field="CMIN_LINE_SPACE" title="干膜最小线隙" min-width="140"></vxe-column>
      <vxe-column sortable field="CMIN_LINE_WIDE" title="干膜最小线宽" min-width="140"></vxe-column>
      <vxe-column sortable field="CK_CCOPER" title="孔内单点铜厚" min-width="140"></vxe-column>
      <vxe-column sortable field="CAGV_CCOPER" title="平均铜厚" min-width="130"></vxe-column>
      <vxe-column sortable field="CM_CCOPER" title="表面最小铜厚" min-width="140"></vxe-column>
      <vxe-column sortable field="CTIN_THICKNESS" title="抗碱蚀层锡厚" min-width="140"></vxe-column>
      <vxe-column sortable field="CTIN_THICKNESS" title="审核状态" min-width="140">
        <template #default="{ row }">
          {{ row.CAUDIT_STATUS == 0 ? '待审核' : (row.CAUDIT_STATUS == 1 ? '通过' : (row.CAUDIT_STATUS == 2 ? '驳回' : '')) }}
        </template>
      </vxe-column>
      <vxe-column sortable field="CAUDIT_USER_NAME" title="审核人" min-width="140"></vxe-column>
      <vxe-column sortable field="CAUDIT_TIME" title="审核时间" min-width="140"></vxe-column>
      <vxe-column sortable align="center" title="操作" fixed="right" width="100">
        <template #default="{ row }">
          <!-- <el-button type="text" @click="xianqin(row)">查看详情</el-button> -->
          <el-button type="text" @click="edit(row)">编辑</el-button>
          <!-- <el-button type="text" style="color: #f56c6c" @click="delets(row)" v-if="row.CAUDIT_STATUS != 1">删除</el-button> -->
        </template>
      </vxe-column>
    </vxe-table>

    <vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
      :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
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
    <!-- 弹窗 -->
    <!-- showFooter -->

    <vxe-modal v-model="showModal" v-if="showModal" size="mini" width="90%" height="620" :title="title" show-zoom
      showFooter fullscreen>
      <template #default>
        <div>
          <el-button size="mini" v-if="title == '编辑'" style="display:flex;margin-bottom:10px;" icon="el-icon-upload"
            @click="exportToPDF">导出</el-button>
          <div ref="popupContent">
            <vxe-form :data="ruleForm" ref="ruleForm" :rules="rules" :span="12">
              <vxe-form-item title="产品编号:" :span="8" field="CITEM_NO" :item-render="{}">
                <template #default="{ data }">
                  <el-select :filter-method="getProductData" filterable @change="onChange" placeholder="请选择产品"
                    size="mini" v-model="data.CITEM_NO">
                    <el-option v-for="item in product" :key="item.CITEM_NO" :label="item.CITEM_NAME"
                      :value="item.CITEM_NO">
                    </el-option>
                  </el-select>
                </template>
              </vxe-form-item>
              <vxe-form-item title="生产线别:" :span="8" field="CLINE" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input v-model="data.CLINE" size="mini" placeholder="请输入名称" clearable></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item title="日期:" :span="8" field="CDATE" :item-render="{}">
                <template #default="{ data }">
                  <el-date-picker v-model="data.CDATE" format="yyyy-MM-dd" value-format="yyyy-MM-dd" type="date"
                    style="width: 100%" size="mini" placeholder="选择日期">
                  </el-date-picker>
                  <!-- <vxe-input v-model="data.CDATE" size="mini" placeholder="请输入名称" clearable></vxe-input> -->
                </template>
              </vxe-form-item>

              <vxe-form-item title="取样数量:" :span="8" field="CSAMPLE_QTY" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input v-model="data.CSAMPLE_QTY" style="width: 120px" type="number" min="0" size="mini"
                    placeholder="取样数量" clearable></vxe-input>PNL
                </template>
              </vxe-form-item>
              <vxe-form-item title="料号尺寸:" :span="16" field="CSIZE" :item-render="{}">
                <template #default="{ data }">
                  长：
                  <vxe-input style="width: 120px" type="number" min="0" v-model="data.CLEN" size="mini"
                    placeholder="拼板长" clearable></vxe-input>mm &nbsp;&nbsp; ×宽：
                  <vxe-input style="width: 120px" type="number" min="0" v-model="data.CWIDE" size="mini"
                    placeholder="拼板宽" clearable></vxe-input>mm &nbsp;&nbsp;=尺寸：
                  <vxe-input style="width: 120px" type="number" min="0" v-model="data.CSIZE" size="mini"
                    placeholder="拼板面积" clearable></vxe-input>m2/PNL
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    A.产品信息
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="压合/成品板厚:" :span="6" field="CTHICKNESS" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" v-model="data.CTHICKNESS" style="width: 120px" min="0" size="mini"
                    placeholder="压合/成品板厚" clearable></vxe-input>mm
                </template>
              </vxe-form-item>
              <vxe-form-item title="钻孔最小孔径:" field="CDRILL_BIT" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CDRILL_BIT"></vxe-input>mm
                </template>
              </vxe-form-item>
              <vxe-form-item title="来料底铜厚度:" field="CCOPPER_THICKNESS" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CCOPPER_THICKNESS"></vxe-input>um
                </template>
              </vxe-form-item>
              <vxe-form-item title="板电孔铜厚度:" field="CBD_COPPER_THICKNESS" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CBD_COPPER_THICKNESS"></vxe-input>um
                </template>
              </vxe-form-item>

              <vxe-form-item title="C/S面受镀面积:" field="CCS_CCOPER" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CCS_CCOPER"></vxe-input>%
                </template>
              </vxe-form-item>
              <vxe-form-item title="S/S面受镀面积:" field="CSS_CCOPER" placeholder="" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" placeholder="铜面积ss百分比" style="width: 120px" size="mini" :min="0"
                    v-model="data.CSS_CCOPER"></vxe-input>%
                </template>
              </vxe-form-item>

              <vxe-form-item title="干膜最小线隙:" field="CMIN_LINE_SPACE" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CMIN_LINE_SPACE"></vxe-input>mil
                </template>
              </vxe-form-item>
              <vxe-form-item title="干膜最小线宽:" field="CMIN_LINE_WIDE" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CMIN_LINE_WIDE"></vxe-input>mil
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    B.产品要求
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="孔内单点铜厚:" field="CK_CCOPER" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CK_CCOPER"></vxe-input>um
                </template>
              </vxe-form-item>
              <vxe-form-item title="平均铜厚:" field="CAGV_CCOPER" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CAGV_CCOPER"></vxe-input>um
                </template>
              </vxe-form-item>
              <vxe-form-item title="表面最小铜厚:" field="CM_CCOPER" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CM_CCOPER"></vxe-input>um
                </template>
              </vxe-form-item>
              <vxe-form-item title="抗碱蚀层锡厚:" field="CTIN_THICKNESS" :span="6" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    v-model="data.CTIN_THICKNESS"></vxe-input>um
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    一、挂板方式
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="挂板数量:" :span="6" field="CPLANK_QTY" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_GBFS ? true : false" :min="0"
                    v-model="data.CPLANK_QTY"></vxe-input>PNL/每飞巴
                </template>
              </vxe-form-item>
              <vxe-form-item title="电镀挂板夹边:" :span="6" field="CELEC_SIDE" :item-render="{}">
                <template #default="{ data }">
                  <el-radio-group v-model="data.CELEC_SIDE">
                    <el-radio label="长边">长边</el-radio>
                    <el-radio label="短边">短边</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="电镀窗口:" :span="6" field="CELEC_WINDOW" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_GBFS ? true : false" :min="0"
                    v-model="data.CELEC_WINDOW"></vxe-input>mm
                </template>
              </vxe-form-item>

              <vxe-form-item v-if="title == '编辑'" title="检测人:" :span="6" field="CINSPECT_GBFS" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled="emptyObj.CINSPECT_GBFS ? true : false"
                    v-model="data.CINSPECT_GBFS"></vxe-input>

                </template>
              </vxe-form-item>
              <vxe-form-item title="备注:" :span="18" field="CELEC_SIDE" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-textarea  style="width: 100%" size="mini" :autosize="{ minRows: 2, maxRows: 4 }"
                  v-model="data.CELEC_SIDE"></vxe-textarea> -->
                  <span>1、图电挂板时钻带尾孔方向朝上，C/S面朝向上板人员方向，S/S面朝向电镀铜缸方向；</span>
                  <span>
                    2、若未有特别说明，飞靶两端板边的陪镀边条长度需与生产板等长；
                  </span>
                </template>
              </vxe-form-item>



              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button v-if="!emptyObj.CINSPECT_GBFS && title == '编辑'" status="primary"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData1">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    二、电镀参数
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="镀铜电流密度" :span="12" field="CDTDLMD" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0" @change="changeCDTDLMD"
                    v-model="data.CDTDLMD"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              
              <vxe-form-item title="镀锡电流密度" :span="12" field="CDXDLMD" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" @change="changeCDXDLMD" :min="0"
                    v-model="data.CDXDLMD"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              <vxe-form-item title="镀铜电镀时间" :span="12" field="CDTDDSJ" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="60" v-model="data.CDTDDSJ"></vxe-input>&ensp;秒(s)
                </template>
              </vxe-form-item>
              <vxe-form-item title="镀锡电镀时间" :span="12" field="CDXDDSJ" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="60" v-model="data.CDXDDSJ"></vxe-input>&ensp;秒(s)
                </template>
              </vxe-form-item>

              <vxe-form-item title="C/S面参数" :span="12" field="CDTCSCS_AREA" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDTCSCS_AREA"></vxe-input>&ensp;平方英尺×&ensp;
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDTCSCS_ASF"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              <vxe-form-item title="C/S面参数" :span="12" field="CDXCSCS_ASF" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDXCSCS_AREA"></vxe-input>&ensp;平方英尺×&ensp;
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDXCSCS_ASF"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              <vxe-form-item title="S/S面参数" :span="12" field="CDTSSCS_AREA" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDTSSCS_AREA"></vxe-input>&ensp;平方英尺×&ensp;
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDTSSCS_ASF"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              <vxe-form-item title="S/S面参数" :span="12" field="CDXSSCS_AREA" :item-render="{}" title-width="100px" title-align="right">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" v-model="data.CDXSSCS_AREA"></vxe-input>&ensp;平方英尺×&ensp;
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_DDCS ? true : false" :min="0"
                    v-model="data.CDXSSCS_ASF"></vxe-input>&ensp;安培/平方英尺(ASF)
                </template>
              </vxe-form-item>
              <vxe-form-item title="制作" :span="12" field="CCREATOR" :item-render="{}" title-width="90px" title-align="right">
                <template #default="{ data }">
                  <vxe-input style="width: 100%" size="mini" :disabled="emptyObj.CINSPECT_DDCS ? true : false"
                    v-model="data.CCREATOR"></vxe-input>
                </template>
              </vxe-form-item>

              <vxe-form-item title="检测人" v-if="title == '编辑'" :span="12" field="CINSPECT_DDCS" :item-render="{}" title-align="right">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled="emptyObj.CINSPECT_DDCS ? true : false"
                    v-model="data.CINSPECT_DDCS"></vxe-input>

                </template>
              </vxe-form-item>
              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button v-if="!emptyObj.CINSPECT_DDCS && title == '编辑'" status="primary"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData2">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    三、切片表铜/孔铜厚度测量（单位:um）
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="24" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <div style="text-align: right">
                      <vxe-button v-if="!emptyObj.CINSPECT_KTHD" status="primary" style="margin-bottom: 10px"
                        size="mini" @click="addQPBT('QPBT')">添加行</vxe-button>
                    </div>
                    <vxe-table border ref="xTable2" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="QPBT" height="auto">
                      <vxe-column sortable type="seq" title="切片编号" width="80"></vxe-column>
                      <vxe-colgroup title="表面铜厚">
                        <vxe-column sortable field="CBMTH1" title="1" min-width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CBMTH1"></vxe-input>
                          </template>

                        </vxe-column>
                        <vxe-column sortable field="CBMTH2" title="2" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CBMTH2"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CBMTH3" title="3" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CBMTH3"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CBMTH4" title="4" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CBMTH4"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="孔内铜厚">
                        <vxe-column sortable field="CKNTHA" title="A" min-width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKNTHA"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKNTHB" title="B" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKNTHB"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKNTHC" title="C" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKNTHC"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKNTHD" title="D" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKNTHD"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKNTHE" title="E" width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_QPBT ? true : false" size="mini"
                              v-model="row.CKNTHE"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKNTHF" title="F" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKNTHF"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>

                      <vxe-colgroup title="孔粗测量">
                        <vxe-column sortable field="CKCCL1" title="Ⅰ" min-width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKCCL1"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CKCCL2" title="Ⅱ" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CKCCL2"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>

                      <vxe-colgroup title="表面铜厚">
                        <vxe-column sortable field="CDXCL1" title="ⅰ" min-width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CDXCL1"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CDXCL2" title="ⅱ" width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                              v-model="row.CDXCL2"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-column sortable fixed="right" field="" title="操作" min-width="100">
                        <template #default="{ row }">
                          <el-button type="text" style="color: red" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                            @click="deleteRow(row, 'QPBT')">删除</el-button>
                        </template>
                      </vxe-column>
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="判定:" :span="12" field="CRESULT_QPBT" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_QPBT"></vxe-input> -->
                  <el-radio-group v-model="data.CRESULT_QPBT" :disabled="emptyObj.CINSPECT_QPBT ? true : false">
                    <el-radio label="ACC">ACC</el-radio>
                    <el-radio label="REJ">REJ</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="检测人:" v-if="title == '编辑'" :span="12" field="CINSPECT_QPBT" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled="emptyObj.CINSPECT_QPBT ? true : false"
                    v-model="data.CINSPECT_QPBT"></vxe-input>
                </template>
              </vxe-form-item>



              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="display: flex;width: 100%">
                    <div style="
                    width: calc(50% - 0.5em);
                    margin-right: 0.5em;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                      CMI测量孔内铜（单位:um）
                    </div>
                    <div style="
                    width: calc(50% - 0.5em);
                    margin-left: 0.5em;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                      X-ray测量锡厚（单位:um）
                    </div>
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="12" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <div style="text-align: right">
                      <vxe-button v-if="!emptyObj.CINSPECT_KTHD" status="primary" style="margin-bottom: 10px"
                        size="mini" @click="addQPBT('KTHD')">添加行</vxe-button>
                    </div>
                    <vxe-table border ref="xTable3" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="KTHD" height="auto">
                      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
                      <vxe-column sortable field="CCLKJ" title="测量孔径" min-width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CCLKJ"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CT_DATA1" title="Data1" width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CT_DATA1"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CT_DATA2" title="Data2" width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CT_DATA2"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CT_DATA3" title="Data3" width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CT_DATA3"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CT_DATA4" title="Data4" width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CT_DATA4"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CT_DATA5" title="Data5" width="100">
                        <template #default="{ row }">
                          <vxe-input size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            v-model="row.CT_DATA5"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable fixed="right" field="" title="操作" min-width="100">
                        <template #default="{ row }">
                          <el-button type="text" style="color: red" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                            @click="deleteRow(row, 'KTHD')">删除</el-button>
                        </template>
                      </vxe-column>
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="12" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <div style="text-align: right">
                      <vxe-button status="primary" style="margin-bottom: 10px" size="mini"
                        v-if="!emptyObj.CINSPECT_KTHD" @click="addQPBT('XHCL')">添加行</vxe-button>
                      <!-- <vxe-button  icon="el-icon-plus" @click="addProject">新增</vxe-button> -->
                    </div>
                    <vxe-table border ref="XHCL" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="XHCL" height="auto">
                      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
                      <vxe-column sortable field="CX_DATA1" title="Data1" width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_KTHD ? true : false" size="mini"
                            v-model="row.CX_DATA1"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CX_DATA2" title="Data2" width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_KTHD ? true : false" size="mini"
                            v-model="row.CX_DATA2"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CX_DATA3" title="Data3" width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_KTHD ? true : false" size="mini"
                            v-model="row.CX_DATA3"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CX_DATA4" title="Data4" width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_KTHD ? true : false" size="mini"
                            v-model="row.CX_DATA4"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CX_DATA5" title="Data5" width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_KTHD ? true : false" size="mini"
                            v-model="row.CX_DATA5"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable fixed="right" field="" title="操作" min-width="100">
                        <template #default="{ row }">
                          <el-button type="text" :disabled="emptyObj.CINSPECT_KTHD ? true : false" style="color: red"
                            @click="deleteRow(row, 'XHCL')">删除</el-button>
                        </template>
                      </vxe-column>
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="判定:" :span="12" field="CRESULT_KTHD" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_KTHD"></vxe-input> -->
                  <el-radio-group v-model="data.CRESULT_KTHD" :disabled="emptyObj.CINSPECT_KTHD ? true : false">
                    <el-radio label="ACC">ACC</el-radio>
                    <el-radio label="REJ">REJ</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="检测人:" :span="12" v-if="title == '编辑'" field="CINSPECT_KTHD" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled="emptyObj.CINSPECT_KTHD ? true : false"
                    v-model="data.CINSPECT_KTHD"></vxe-input>
                </template>
              </vxe-form-item>
              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button status="primary" v-if="!emptyObj.CINSPECT_KTHD && title == '编辑'"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData3">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    四、阻抗测试结果（单位:Ω）
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="24" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <div style="text-align: right">
                      <vxe-button v-if="!emptyObj.CINSPECT_ZKCS" status="primary" style="margin-bottom: 10px"
                        size="mini" @click="addQPBT('ZKCS')">添加行</vxe-button>
                    </div>
                    <vxe-table border ref="ZKCS" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="ZKCS" height="auto">
                      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
                      <vxe-column sortable field="CLEVEL" title="层别" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CLEVEL"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CSTANDARD" title="标准" min-width="150">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CSTANDARD"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CTOLERANCE" title="公差" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CTOLERANCE"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CMEASURED" title="实测" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CMEASURED"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CRESULT" title="判定" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CRESULT"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CREMARK" title="备注" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled='emptyObj.CINSPECT_ZKCS ? true : false' size="mini"
                            v-model="row.CREMARK"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable fixed="right" field="" title="操作" width="100">
                        <template #default="{ row }">
                          <el-button :disabled='emptyObj.CINSPECT_ZKCS ? true : false' type="text" style="color: red"
                            @click="deleteRow(row, 'ZKCS')">删除</el-button>
                        </template>
                      </vxe-column>
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="判定:" :span="12" field="CRESULT_ZKCS" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_ZKCS"></vxe-input> -->
                  <el-radio-group v-model="data.CRESULT_ZKCS" :disabled='emptyObj.CINSPECT_ZKCS ? true : false'>
                    <el-radio label="ACC">ACC</el-radio>
                    <el-radio label="REJ">REJ</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="检测人:" v-if="title == '编辑'" :span="12" field="CINSPECT_ZKCS" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled='emptyObj.CINSPECT_ZKCS ? true : false'
                    v-model="data.CINSPECT_ZKCS"></vxe-input>
                </template>
              </vxe-form-item>

              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button v-if="!emptyObj.CINSPECT_ZKCS && title == '编辑'" status="primary"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData4">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    五、蚀刻后线宽、线隙测量（单位:mm）
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="线宽、线隙管控公差:" :span="12" field="CXK_TOLERANCE" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini" :min="0"
                    :disabled="emptyObj.CINSPECT_SKXK ? true : false" v-model="data.CXK_TOLERANCE"></vxe-input>mm
                </template>
              </vxe-form-item>
              <vxe-form-item title="IC、BGA公差:" :span="12" field="CIC_TOLERANCE" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input type="number" style="width: 120px" size="mini"
                    :disabled="emptyObj.CINSPECT_SKXK ? true : false" :min="0"
                    v-model="data.CIC_TOLERANCE"></vxe-input>mm
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="24" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <!-- <div style="text-align: right">
                    <vxe-button
                      status="primary"
                      style="margin-bottom: 10px"
                      size="mini"
                      @click="addQPBT('SKXK')"
                      >添加行</vxe-button
                    >
                  </div> -->
                    <vxe-table border ref="SKXK" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="SKXK" height="auto">
                      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
                      <vxe-column sortable field="CLAYER" title="面次" min-width="100">
                        <!-- <template #default="{ row }">
                        <vxe-input
                        size="mini"
                        v-model="row.CLAYER"
                      ></vxe-input
                      >
                        </template> -->
                      </vxe-column>
                      <vxe-colgroup title="最小线宽">
                        <vxe-column sortable field="CZXXK_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CZXXK_YQ"></vxe-input>
                          </template></vxe-column>
                        <vxe-column sortable field="CZXXK_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CZXXK_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="最小线隙">
                        <vxe-column sortable field="CZXXX_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CZXXX_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CZXXX_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CZXXX_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="IC宽度">
                        <vxe-column sortable field="CICKD_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CICKD_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CICKD_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CICKD_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="IC间隙">
                        <vxe-column sortable field="CICJX_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CICJX_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CICJX_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input size="mini" :disabled="emptyObj.CINSPECT_SKXK ? true : false"
                              v-model="row.CICJX_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="BGA宽度">
                        <vxe-column sortable field="CBGAKD_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CBGAKD_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CBGAKD_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CBGAKD_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="BGA间隙">
                        <vxe-column sortable field="CBGAJX_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CBGAJX_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CBGAJX_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CBGAJX_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>
                      <vxe-colgroup title="光标点宽度">
                        <vxe-column sortable field="CGBDKD_YQ" title="要求" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CGBDKD_YQ"></vxe-input>
                          </template>
                        </vxe-column>
                        <vxe-column sortable field="CGBDKD_SC" title="实测" min-width="100">
                          <template #default="{ row }">
                            <vxe-input :disabled="emptyObj.CINSPECT_SKXK ? true : false" size="mini"
                              v-model="row.CGBDKD_SC"></vxe-input>
                          </template>
                        </vxe-column>
                      </vxe-colgroup>

                      <!-- <vxe-column sortable fixed="right" field="" title="操作" width="100">
                      <template #default="{ row }">
                        <el-button
                          type="text"
                          style="color: red"
                          @click="deleteRow(row)"
                          >删除</el-button
                        >
                      </template>
                    </vxe-column> -->
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="判定:" :span="12" field="CRESULT_SKXK" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_SKXK"></vxe-input> -->
                  <el-radio-group v-model="data.CRESULT_SKXK" :disabled="emptyObj.CINSPECT_SKXK ? true : false">
                    <el-radio label="ACC">ACC</el-radio>
                    <el-radio label="REJ">REJ</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="检测人:" v-if="title == '编辑'" :span="12" field="CINSPECT_SKXK" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" size="mini" :disabled="emptyObj.CINSPECT_SKXK ? true : false"
                    v-model="data.CINSPECT_SKXK"></vxe-input>
                </template>
              </vxe-form-item>

              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button status="primary" v-if="!emptyObj.CINSPECT_SKXK && title == '编辑'"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData5">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="24" title-width="0" :item-render="{}">
                <template #default="{ data }">
                  <div style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  ">
                    六、蚀刻后孔径测量（单位:mm）
                  </div>
                </template>
              </vxe-form-item>
              <vxe-form-item title="" :span="24" field="" :item-render="{}">
                <template #default="{ data }">
                  <div style="width: 100%" class="vxeTable">
                    <div style="text-align: right">
                      <span> 当该产品有压接孔、孤立元件孔时必须优先检测； </span>
                      <vxe-button v-if="!emptyObj.CINSPECT_SKKJ" status="primary" style="margin-bottom: 10px"
                        size="mini" @click="addQPBT('SKKJ')">添加行</vxe-button>
                    </div>
                    <vxe-table border ref="SKKJ" align="center" show-overflow resizable
                      :row-config="{ isHover: true, isCurrent: true }" :data="SKKJ" height="auto">
                      <vxe-column sortable type="seq" title="序号" width="80"></vxe-column>
                      <vxe-column sortable field="CPRODUCT" title="成品" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CPRODUCT"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CDRILL_BIT" title="钻咀" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CDRILL_BIT"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CTOLERANCE" title="公差" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CTOLERANCE"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CMEASURED" title="实测" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CMEASURED"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CRESULT" title="判定" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CRESULT"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable field="CREMARK" title="备注" min-width="100">
                        <template #default="{ row }">
                          <vxe-input :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                            v-model="row.CREMARK"></vxe-input>
                        </template>
                      </vxe-column>
                      <vxe-column sortable fixed="right" field="" title="操作" width="100">
                        <template #default="{ row }">
                          <el-button type="text" :disabled="emptyObj.CINSPECT_SKKJ ? true : false" style="color: red"
                            @click="deleteRow(row, 'SKKJ')">删除</el-button>
                        </template>
                      </vxe-column>
                    </vxe-table>
                  </div>
                </template>
              </vxe-form-item>

              <vxe-form-item title="判定:" :span="12" field="CRESULT_SKKJ" :item-render="{}">
                <template #default="{ data }">
                  <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_SKKJ"></vxe-input> -->
                  <el-radio-group v-model="data.CRESULT_SKKJ" :disabled="emptyObj.CINSPECT_SKKJ ? true : false">
                    <el-radio label="ACC">ACC</el-radio>
                    <el-radio label="REJ">REJ</el-radio>
                  </el-radio-group>
                </template>
              </vxe-form-item>
              <vxe-form-item title="检测人:" v-if="title == '编辑'" :span="12" field="CINSPECT_SKKJ" :item-render="{}">
                <template #default="{ data }">
                  <vxe-input style="width: 120px" :disabled="emptyObj.CINSPECT_SKKJ ? true : false" size="mini"
                    v-model="data.CINSPECT_SKKJ"></vxe-input>
                </template>
              </vxe-form-item>

              <!-- <vxe-form-item title="审核:" :span="8" field="CAUDIT_STATUS" :item-render="{}">
              <template #default="{ data }">
                <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CAUDIT_STATUS"></vxe-input>
              </template>
            </vxe-form-item> -->

              <vxe-form-item title="" :span="8" field="CWEIGHT_PER_SET" :item-render="{}">
                <template #default="{ data }">
                  表单编号：ZL-PD-PAT-03-01 A
                </template>
              </vxe-form-item>

              <vxe-form-item title="" :span="8" field="CWEIGHT_PER_SET" :item-render="{}">
                <template #default="{ data }">
                  保存期限：汽车板16年，非汽车板3年
                </template>
              </vxe-form-item>

              <vxe-form-item :span="24" :item-render="{}">
                <template #default="{ data }">
                  <div style="text-align: right">
                    <vxe-button status="primary" v-if="!emptyObj.CINSPECT_SKKJ && title == '编辑'"
                      style="margin-bottom: 10px" size="mini" @click="UpdateData6">保存</vxe-button>
                  </div>
                </template>
              </vxe-form-item>

            </vxe-form>
          </div>
        </div>
      </template>


      <template #footer>
        <div style="text-align: right; margin-top: 10px; margin-right: 20px">
          <vxe-button type="reset" @click="cancel" style="text-align: right">取消</vxe-button>
          <vxe-button type="submit" status="primary" @click="submitForm('ruleForm', false)"
            text-align="right">确定</vxe-button>
        </div>
      </template>
    </vxe-modal>
  </div>
</template>
<script>
import {
  GetTxddData,
  UpdateData,
  GetTxddDetail,
  DeleteData,
  AddData,
  GetItemList,
  GetTxddMi,
  UpdateData1,
  UpdateData2,
  UpdateData3,
  UpdateData4,
  UpdateData5,
  UpdateData6
} from "./Api";
import moment from "moment";
import * as XLSX from "xlsx";
import canvasDatagrid from "canvas-datagrid";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default {
  name: "GraphicElectroplatingFA",

  data() {
    return {
      name: "", //搜索框
      showModal: false, //弹窗
      tableData: [], //表单数据
      product: [], //表单数据
      showEdit: false, //弹窗
      rowObj: {},
      dataValue: [],
      pageParams: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
      }, //分页
      ruleForm: {
        CITEM_NO: "",
        CLINE: null,
        CDATE: null,
        CSAMPLE_QTY: null,
        CLEN: null,
        CWIDE: null,
        CSIZE: null,
        CTHICKNESS: null,
        CDRILL_BIT: null,
        CCOPPER_THICKNESS: null,
        CBD_COPPER_THICKNESS: null,
        CCS_CCOPER: null,
        CSS_CCOPER: null,
        CMIN_LINE_SPACE: null,
        CMIN_LINE_WIDE: null,
        CK_CCOPER: null,
        CAGV_CCOPER: null,
        CM_CCOPER: null,
        CTIN_THICKNESS: null,
        CPLANK_QTY: null,
        CELEC_SIDE: null,
        CELEC_WINDOW: null,
        CDTDLMD: null,
        CDXDLMD: null,
        CDTDDSJ: null,
        CDXDDSJ: null,
        CDTCSCS_AREA: null,
        CDTCSCS_ASF: null,
        CDTSSCS_AREA: null,
        CDTSSCS_ASF: null,
        CDXCSCS_AREA: null,
        CDXCSCS_ASF: null,
        CDXSSCS_AREA: null,
        CDXSSCS_ASF: null,
        CCREATOR: null,
        CRESULT_QPBT: null,
        CINSPECT_QPBT: null,
        CRESULT_KTHD: null,
        CINSPECT_KTHD: null,
        CRESULT_ZKCS: null,
        CINSPECT_ZKCS: null,
        CRESULT_SKXK: null,
        CINSPECT_SKXK: null,
        CRESULT_SKKJ: null,
        CINSPECT_SKKJ: null,
        CAUDIT_STATUS: null,
        CAUDIT_USER: null,
        CAUDIT_TIME: null,
        CXK_TOLERANCE: null,
        CIC_TOLERANCE: null,
        CINSPECT_GBFS: null,
        CINSPECT_DDCS: null,
      },
      QPBT: [
      ],
      KTHD: [
      ],
      XHCL: [
      ],
      ZKCS: [

      ],
      SKXK: [
        {
          CLAYER: 'C/S',
          CZXXK_YQ: null,
          CZXXK_SC: null,
          CZXXX_YQ: null,
          CZXXX_SC: null,
          CICKD_YQ: null,
          CICKD_SC: null,
          CICJX_YQ: null,
          CICJX_SC: null,
          CBGAKD_YQ: null,
          CBGAKD_SC: null,
          CBGAJX_YQ: null,
          CBGAJX_SC: null,
          CGBDKD_YQ: null,
          CGBDKD_SC: null,
        },
        {
          CLAYER: 'S/S',
          CZXXK_YQ: null,
          CZXXK_SC: null,
          CZXXX_YQ: null,
          CZXXX_SC: null,
          CICKD_YQ: null,
          CICKD_SC: null,
          CICJX_YQ: null,
          CICJX_SC: null,
          CBGAKD_YQ: null,
          CBGAKD_SC: null,
          CBGAJX_YQ: null,
          CBGAJX_SC: null,
          CGBDKD_YQ: null,
          CGBDKD_SC: null,
        },
      ],
      SKKJ: [
      ],
      rules: {
        CITEM_NO: [{ required: true, message: "请选择产品编码", trigger: "change" }],
        CSAMPLE_QTY: [{ required: true, message: "请输入取样数量", trigger: "change" }],

        CDTDLMD: [{ required: true, message: "请输入镀铜电流密度", trigger: "change" }],
        CDXDLMD: [{ required: true, message: "请输入镀锡电流密度", trigger: "change" }],

        CDTDDSJ: [{ required: true, message: "请输入镀铜电镀时间", trigger: "change" }],
        CDXDDSJ: [{ required: true, message: "请输入镀锡电镀时间", trigger: "change" }],

        CDTCSCS_AREA: [{ required: true, message: "请输入C/S面参数", trigger: "change" }],
        CDXCSCS_ASF: [{ required: true, message: "请输入C/S面参数", trigger: "change" }],

        CDTSSCS_AREA: [{ required: true, message: "请输入S/S面参数", trigger: "change" }],
        CDXSSCS_AREA: [{ required: true, message: "请输入S/S面参数", trigger: "change" }],
      },
      loading: false,
      title: "",
      emptyObj: {},
      flag: true,
      auditStatus: '-9'
    };
  },

  created() {
    this.dataValue = [
      moment().subtract(1, "days").format("YYYY-MM-DD"),
      moment().format("YYYY-MM-DD"),
    ];
    this.GetItemList()
    // this.getProductData()
    // this.$nextTick(() => {
    //     // 手动将表格和工具栏进行关联
    //     });
  },
  mounted() {
    this.onSubmit();
  },
  methods: {

    exportToPDF() {
      const popupContent = this.$refs.popupContent;

      // 计算弹窗内容的实际高度（包括滚动部分）
      popupContent.scrollTop = 0;
      const modalHeight = popupContent.scrollHeight;
      const modalWidth = popupContent.scrollWidth;

      // 使用 html2canvas 生成整个弹窗的截图
      setTimeout(() => {
        html2canvas(popupContent, {
          scrollY: -window.scrollY, // 修复滚动条位置
          scale: 1, // 缩放比例
          useCORS: true, // 允许跨域图片
          dpi: window.devicePixelRatio * 300, // 根据设备分辨率设置 DPI
          windowHeight: modalHeight + 200, // 指定窗口高度，以捕获整个内容
          windowWidth: modalWidth,
        }).then(canvas => {
          // 创建一个 jsPDF 实例
          const pdf = new jsPDF('p', 'mm', 'a4');
          const imgData = canvas.toDataURL('image/jpeg', 1);
          const imgWidth = 190; // 设置PDF宽度
          const pageHeight = pdf.internal.pageSize.height;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          let heightLeft = imgHeight;

          let position = 0;

          pdf.addImage(imgData, 'JPEG', 10, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;

          while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 10, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
          }

          // 保存 PDF 文件
          pdf.save('图形电镀FA试板.pdf');
        });
      }, 300);
    },



    // downloadBase64Image(base64String, filename) {
    //     // 将 Base64 字符串转换为 Blob
    //     var byteString = atob(base64String.split(',')[1]);
    //     var mimeString = base64String.split(',')[0].split(':')[1].split(';')[0];
    //     var ab = new ArrayBuffer(byteString.length);
    //     var ia = new Uint8Array(ab);
    //     for (var i = 0; i < byteString.length; i++) {
    //         ia[i] = byteString.charCodeAt(i);
    //     }
    //     var blob = new Blob([ab], { type: mimeString });
    //     // 创建一个临时的 URL
    //     var url = URL.createObjectURL(blob);
    //     // 创建一个隐藏的 <a> 元素并设置属性
    //     var a = document.createElement('a');
    //     a.style.display = 'none';
    //     a.href = url;
    //     a.download = filename;
    //     document.body.appendChild(a);
    //     a.click();
    //     document.body.removeChild(a);
    //     URL.revokeObjectURL(url);
    // },

    getValue() {
      this.ruleForm.CREAL_MAX_STANDARD =
        Number(this.ruleForm.CMAX_STANDARD) +
        Number(this.ruleForm.CMAX_TOLERANCE);
      this.ruleForm.CREAL_MIN_STANDARD =
        Number(this.ruleForm.CMIN_STANDARD) -
        Number(this.ruleForm.CMIN_TOLERANCE);
    },
    xianqin(row) {
      this.title = "查看详情";

      this.GetTxddDetail(row)
    },

    changeCDTDLMD(val) {
      this.ruleForm.CDTCSCS_ASF = val.value
      this.ruleForm.CDTSSCS_ASF = val.value
    },

    changeCDXDLMD(val) {
      this.ruleForm.CDXCSCS_ASF = val.value
      this.ruleForm.CDXSSCS_ASF = val.value
    },

    changeCDTCSCS_AREA(val) {
      this.ruleForm.CDXCSCS_AREA = val.value
    },

    changeCDTSSCS_AREA(val) {
      this.ruleForm.CDXSSCS_AREA = val.value
    },
    // 保存挂板方式
    UpdateData1() {
      if (!this.ruleForm.CINSPECT_GBFS) {
        this.$message.error('请输入检测人')
        return
      }
      let data = {
        "CID": this.ruleForm.CID,
        "CPLANK_QTY": this.ruleForm.CPLANK_QTY,
        "CELEC_SIDE": this.ruleForm.CELEC_SIDE,
        "CELEC_WINDOW": this.ruleForm.CELEC_WINDOW,
        "CINSPECT_GBFS": this.ruleForm.CINSPECT_GBFS,
      }
      UpdateData1(data).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },

    // 电镀参数提交
    UpdateData2() {
      if (!this.ruleForm.CINSPECT_DDCS) {
        this.$message.error('请输入检测人')
        return
      }

      UpdateData2(this.ruleForm).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },

    UpdateData3() {
      if (!this.ruleForm.CINSPECT_KTHD) {
        this.$message.error('请输入检测人')
        return
      }
      if (!this.ruleForm.CINSPECT_QPBT) {
        this.$message.error('请输入检测人')
        return
      }
      let data = {
        "CID": this.ruleForm.CID,
        "CRESULT_QPBT": this.ruleForm.CRESULT_QPBT,
        "CINSPECT_QPBT": this.ruleForm.CINSPECT_QPBT,
        "CRESULT_KTHD": this.ruleForm.CRESULT_KTHD,
        "CINSPECT_KTHD": this.ruleForm.CINSPECT_KTHD,
        "QPBT": this.QPBT,
        "KTHD": this.KTHD,
        "XHCL": this.XHCL
      }
      UpdateData3(data).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },

    UpdateData4() {
      if (!this.ruleForm.CINSPECT_ZKCS) {
        this.$message.error('请输入检测人')
        return
      }
      let data = {
        "CID": this.ruleForm.CID,
        "CRESULT_ZKCS": this.ruleForm.CRESULT_ZKCS,
        "CINSPECT_ZKCS": this.ruleForm.CINSPECT_ZKCS,
        "ZKCS": this.ZKCS
      }
      UpdateData4(data).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },


    UpdateData5() {
      if (!this.ruleForm.CINSPECT_SKXK) {
        this.$message.error('请输入检测人')
        return
      }
      let data = {
        "CID": this.ruleForm.CID,
        "CXK_TOLERANCE": this.ruleForm.CXK_TOLERANCE,
        "CIC_TOLERANCE": this.ruleForm.CIC_TOLERANCE,
        "CRESULT_SKXK": this.ruleForm.CRESULT_SKXK,
        "CINSPECT_SKXK": this.ruleForm.CINSPECT_SKXK,
        "SKXK": this.SKXK
      }
      UpdateData5(data).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },

    UpdateData6() {
      if (!this.ruleForm.CINSPECT_SKKJ) {
        this.$message.error('请输入检测人')
        return
      }
      let data = {
        "CID": this.ruleForm.CID,
        "CRESULT_SKKJ": this.ruleForm.CRESULT_SKKJ,
        "CINSPECT_SKKJ": this.ruleForm.CINSPECT_SKKJ,
        "SKKJ": this.SKKJ
      }
      UpdateData6(data).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showModal = false
          this.GetTxddData()
        } else {
          this.$message.error(res.data.Content)
        }
      })
    },

    onChange(e) {
      this.ruleForm.CTHICKNESS = ""
      this.ruleForm.CDRILL_BIT = ""
      this.ruleForm.CCOPPER_THICKNESS = ""
      this.ruleForm.CBD_COPPER_THICKNESS = ""
      this.ruleForm.CCS_CCOPER = ""
      this.ruleForm.CSS_CCOPER = ""
      this.ruleForm.CMIN_LINE_SPACE = ""
      this.ruleForm.CMIN_LINE_WIDE = ""
      this.ruleForm.CK_CCOPER = ""
      this.ruleForm.CAGV_CCOPER = ""
      this.ruleForm.CM_CCOPER = ""
      this.ruleForm.CELEC_SIDE = ""
      this.ruleForm.CDTCSCS_AREA = ""
      this.ruleForm.CDXCSCS_AREA = ""
      GetTxddMi({ itemNo: e }).then(res => {
        console.log(res, '000')
        if (res.code == 200 && res.data.Success) {
          if (res.data.Datas.length > 0) {
            res.data.Datas.forEach(item => {
              switch (item.CPARAM_NAME) {
                case "成品板厚":
                  this.ruleForm.CTHICKNESS = item.CPARAM_VALUE
                  break;
                case "最小钻咀":
                  this.ruleForm.CDRILL_BIT = item.CPARAM_VALUE
                  break;
                case "板材铜厚":
                  this.ruleForm.CCOPPER_THICKNESS = item.CPARAM_VALUE
                  break;
                case "拼版长":
                  this.ruleForm.CLEN = item.CPARAM_VALUE
                  break;
                case "拼版宽":
                  this.ruleForm.CWIDE = item.CPARAM_VALUE
                  break;
                case "拼版面积":
                  this.ruleForm.CSIZE = item.CPARAM_VALUE
                  break;
                case "铜面积SS面百分比":
                  this.ruleForm.CSS_CCOPER = item.CPARAM_VALUE
                  break;
                case "板电孔铜厚度":
                  this.ruleForm.CBD_COPPER_THICKNESS = item.CPARAM_VALUE
                  break;
                case "铜面积CS面百分比":
                  this.ruleForm.CCS_CCOPER = item.CPARAM_VALUE
                  break;
                case "铜面积ss面百分比":
                  this.ruleForm.CSS_CCOPER = item.CPARAM_VALUE
                  break;
                case "最小线距":
                  this.ruleForm.CMIN_LINE_SPACE = item.CPARAM_VALUE
                  break;
                case "最小线宽":
                  this.ruleForm.CMIN_LINE_WIDE = item.CPARAM_VALUE
                  break;
                case "孔铜":
                  this.ruleForm.CK_CCOPER = item.CPARAM_VALUE
                  break;
                case "平均铜厚":
                  this.ruleForm.CAGV_CCOPER = item.CPARAM_VALUE
                  break;
                case "面铜":
                  this.ruleForm.CM_CCOPER = item.CPARAM_VALUE
                  break;
                case "电镀夹边":
                  this.ruleForm.CELEC_SIDE = item.CPARAM_VALUE
                  break;
                case "电镀面积CS面":
                  this.ruleForm.CDTCSCS_AREA = item.CPARAM_VALUE
                  this.ruleForm.CDXCSCS_AREA = item.CPARAM_VALUE

                  break;
                case "电镀面积SS面":
                  this.ruleForm.CDTSSCS_AREA = item.CPARAM_VALUE
                  this.ruleForm.CDXSSCS_AREA = item.CPARAM_VALUE
                  break;
              }
            })
          }
        } else {
          this.$message.error(res.data.Content)
        }
      })

    },
    GetTxddDetail(row) {
      GetTxddDetail({ id: row.CID }).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.ruleForm = JSON.parse(JSON.stringify(row));
          this.QPBT = res.data.Datas.QPBT || []
          this.KTHD = res.data.Datas.KTHD || []
          this.XHCL = res.data.Datas.XHCL || []
          this.ZKCS = res.data.Datas.ZKCS || []
          this.SKXK = res.data.Datas.SKXK || [
            {
              CLAYER: 'C/S',
              CZXXK_YQ: null,
              CZXXK_SC: null,
              CZXXX_YQ: null,
              CZXXX_SC: null,
              CICKD_YQ: null,
              CICKD_SC: null,
              CICJX_YQ: null,
              CICJX_SC: null,
              CBGAKD_YQ: null,
              CBGAKD_SC: null,
              CBGAJX_YQ: null,
              CBGAJX_SC: null,
              CGBDKD_YQ: null,
              CGBDKD_SC: null,
            },
            {
              CLAYER: 'S/S',
              CZXXK_YQ: null,
              CZXXK_SC: null,
              CZXXX_YQ: null,
              CZXXX_SC: null,
              CICKD_YQ: null,
              CICKD_SC: null,
              CICJX_YQ: null,
              CICJX_SC: null,
              CBGAKD_YQ: null,
              CBGAKD_SC: null,
              CBGAJX_YQ: null,
              CBGAJX_SC: null,
              CGBDKD_YQ: null,
              CGBDKD_SC: null,
            },
          ],
            this.SKKJ = res.data.Datas.SKKJ || []
          this.showModal = true;
        } else {
          this.$message.error(res.message.msg)
        }
      })
    },
    // 模糊搜索产品编码获取数据 
    GetItemList() {
      let params = {
        condition: "",
        number: 100,
      };
      GetItemList(params).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.product = res.data.Datas;
        } else {
          this.$message.error(res.message.msg);
        }
      });
    },

    getProductData(val) {
      GetItemList({
        condition: val || "",
        number: 100,
      }).then((res) => {
        if (res.code == 200 && res.data.Success) {
          this.product = res.data.Datas;
        } else {
          this.$message.error(res.message.msg);
        }
      });
    },
    //新增
    addProject() {
      this.flag = true;
      this.emptyObj = {}
      this.title = "新增";
      this.ruleForm = {
        CITEM_NO: "",
        CLINE: null,
        CDATE: moment().format("YYYY-MM-DD"),
        CSAMPLE_QTY: null,
        CLEN: null,
        CWIDE: null,
        CSIZE: null,
        CTHICKNESS: null,
        CDRILL_BIT: null,
        CCOPPER_THICKNESS: null,
        CBD_COPPER_THICKNESS: null,
        CCS_CCOPER: null,
        CSS_CCOPER: null,
        CMIN_LINE_SPACE: null,
        CMIN_LINE_WIDE: null,
        CK_CCOPER: null,
        CAGV_CCOPER: null,
        CM_CCOPER: null,
        CTIN_THICKNESS: null,
        CPLANK_QTY: null,
        CELEC_SIDE: null,
        CELEC_WINDOW: null,
        CDTDLMD: null,
        CDXDLMD: null,
        CDTDDSJ: null,
        CDXDDSJ: null,

        CDTCSCS_AREA: null,
        CDTCSCS_ASF: null,
        CDTSSCS_AREA: null,
        CDTSSCS_ASF: null,
        CDXCSCS_AREA: null,

        CDXCSCS_ASF: null,
        CDXSSCS_AREA: null,
        CDXSSCS_ASF: null,

        CCREATOR: null,

        CRESULT_QPBT: null,
        CINSPECT_QPBT: null,
        CRESULT_KTHD: null,
        CINSPECT_KTHD: null,
        CRESULT_ZKCS: null,
        CINSPECT_ZKCS: null,

        CRESULT_SKXK: null,
        CINSPECT_SKXK: null,
        CRESULT_SKKJ: null,
        CINSPECT_SKKJ: null,

        CAUDIT_STATUS: null,

        CAUDIT_USER: null,
        CAUDIT_TIME: null,
        CXK_TOLERANCE: null,
        CIC_TOLERANCE: null,
      };
      this.QPBT = []
      this.KTHD = []
      this.XHCL = []
      this.ZKCS = []
      this.SKXK = [
        {
          CLAYER: 'C/S',
          CZXXK_YQ: null,
          CZXXK_SC: null,
          CZXXX_YQ: null,
          CZXXX_SC: null,
          CICKD_YQ: null,
          CICKD_SC: null,
          CICJX_YQ: null,
          CICJX_SC: null,
          CBGAKD_YQ: null,
          CBGAKD_SC: null,
          CBGAJX_YQ: null,
          CBGAJX_SC: null,
          CGBDKD_YQ: null,
          CGBDKD_SC: null,
        },
        {
          CLAYER: 'S/S',
          CZXXK_YQ: null,
          CZXXK_SC: null,
          CZXXX_YQ: null,
          CZXXX_SC: null,
          CICKD_YQ: null,
          CICKD_SC: null,
          CICJX_YQ: null,
          CICJX_SC: null,
          CBGAKD_YQ: null,
          CBGAKD_SC: null,
          CBGAJX_YQ: null,
          CBGAJX_SC: null,
          CGBDKD_YQ: null,
          CGBDKD_SC: null,
        },
      ],
        this.SKKJ = []
      this.showModal = true;
    },

    // 导出
    exportAllDataEvent() {
      let params = {
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        condition: this.name,
        pageIndex: 1,
        pageSize: this.pageParams.totalResult,

      }
      GetTxddData(params).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.$refs.xTable1.exportData({
            filename: '图形电镀FA试板',
            type: 'xlsx',
            isHeader: true,
            isFooter: true,
            data: res.data.Datas
          })
        }
      })

    },


    getTime(date) {
      if (date == null) {
        return;
      }
      var dateString = new Date(date);
      // 注意js里面的getMonth是从0开始的
      let Y = dateString.getFullYear()
      let M = (dateString.getMonth() + 1) < 10 ? '0' + (dateString.getMonth() + 1) : (dateString.getMonth() + 1)
      let D = dateString.getDate() < 10 ? '0' + dateString.getDate() : dateString.getDate()
      let H = dateString.getHours() < 10 ? '0' + dateString.getHours() : dateString.getHours()
      let Min = dateString.getMinutes() < 10 ? '0' + dateString.getMinutes() : dateString.getMinutes()
      let S = dateString.getSeconds() < 10 ? '0' + dateString.getSeconds() : dateString.getSeconds()
      let FormattedDateTime =
        Y +
        "-" +
        M +
        "-" +
        D +
        " " +
        H +
        ":" +
        Min +
        ":" +
        S
      return FormattedDateTime;
    },
    // 
    GetTxddData() {
      let params = {
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        auditStatus: this.auditStatus,
        condition: this.name,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetTxddData(params)
        .then((res) => {
          console.log(res);
          if (res.code === 200 && res.data.Success) {
            this.tableData = res.data.Datas
            this.pageParams.totalResult = res.data.TotalRows * 1
            this.loading = false;
          } else {
            this.loading = false;
            this.$message(res.data.Content || res.message.msg);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getDate(value) {
      if (!value) {
        return ''
      } else {
        return moment(value).format("YYYY-MM-DD")
      }
    },

    delets(row) {
      this.$confirm("此操作将删除该数据, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          DeleteData({ CID: row.CID }).then((res) => {
            if (res.code == 200 && res.data.Success) {
              this.$message({
                type: "success",
                message: "删除成功!",
              });
              this.GetTxddData();
            } else {
              this.$message.error("删除数据失败");
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },

    // 提交
    submitForm(formName, show) {
      this.$refs[formName].validate((valid) => {
        if (!valid) {
          if (this.flag) {
            this.ruleForm.QPBT = this.QPBT
            this.ruleForm.KTHD = this.KTHD
            this.ruleForm.XHCL = this.XHCL
            this.ruleForm.ZKCS = this.ZKCS
            this.ruleForm.SKXK = this.SKXK
            this.ruleForm.SKKJ = this.SKKJ
            AddData(this.ruleForm).then((res) => {
              if (res.code === 200 && res.data.Success) {
                this.showModal = show || false;
                this.$message.success(res.data.Content);
                this.GetTxddData();
              } else {
                this.$message.error(res.data.Content);
              }
            });
          } else {
            this.ruleForm.QPBT = this.QPBT
            this.ruleForm.KTHD = this.KTHD
            this.ruleForm.XHCL = this.XHCL
            this.ruleForm.ZKCS = this.ZKCS
            this.ruleForm.SKXK = this.SKXK
            this.ruleForm.SKKJ = this.SKKJ
            UpdateData(this.ruleForm).then((res) => {
              if (res.code === 200 && res.data.Success) {
                this.showModal = false;
                this.$message.success(res.data.Content);
                this.GetTxddData();
              } else {
                this.$message.error(res.data.Content);
              }
            });
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    edit(row) {
      this.title = "编辑";
      this.emptyObj = Object.assign({}, row)
      this.GetTxddDetail(row)
      this.flag = false;
      // this.showModal = true;
      //this.rowObj=row
    },
    // 关闭
    cancel() {
      this.showModal = false;
    },
    // 关闭
    addQPBT(type) {
      let ObjArr = {
        'QPBT': {
          CBMTH1: null,
          CBMTH2: null,
          CBMTH3: null,
          CBMTH4: null,
          CKNTHA: null,
          CKNTHB: null,
          CKNTHC: null,
          CKNTHD: null,
          CKNTHE: null,
          CKNTHF: null,
          CKCCL1: null,
          CKCCL2: null,
          CDXCL1: null,
          CDXCL2: null,
        },
        'KTHD': {
          CCLKJ: null,
          CT_DATA1: null,
          CT_DATA2: null,
          CT_DATA3: null,
          CT_DATA4: null,
          CT_DATA5: null,
        },
        'XHCL': {
          CX_DATA1: null,
          CX_DATA2: null,
          CX_DATA3: null,
          CX_DATA4: null,
          CX_DATA5: null,
        },
        'ZKCS': {
          CLEVEL: null,
          CSTANDARD: null,
          CTOLERANCE: null,
          CMEASURED: null,
          CRESULT: null,
          CREMARK: null,
        },
        // 'SKXK':{
        //   CZXXK_YQ_CS: null,
        //   CZXXK_SC_CS: null,
        //   CZXXK_YQ_SS: null,
        //   CZXXK_SC_SS: null,
        //   CZXXX_YQ_CS: null,
        //   CZXXX_SC_CS: null,
        //   CZXXX_YQ_SS: null,
        //   CZXXX_SC_SS: null,
        //   CICKD_YQ_CS: null,
        //   CICKD_SC_CS: null,
        //   CICKD_YQ_SS: null,
        //   CICKD_SC_SS: null,
        //   CICJX_YQ_CS: null,
        //   CICJX_SC_CS: null,
        //   CICJX_YQ_SS: null,
        //   CICJX_SC_SS: null,
        //   CBGAKD_YQ_CS: null,
        //   CBGAKD_SC_CS: null,
        //   CBGAKD_YQ_SS: null,
        //   CBGAKD_SC_SS: null,
        //   CBGAJX_YQ_CS: null,
        //   CBGAJX_SC_CS: null,
        //   CBGAJX_YQ_SS: null,
        //   CBGAJX_SC_SS: null,
        //   CGBDKD_YQ_CS: null,
        //   CGBDKD_SC_CS: null,
        //   CGBDKD_YQ_SS: null,
        //   CGBDKD_SC_SS: null,
        // },
        'SKKJ': {
          CPRODUCT: null,
          CDRILL_BIT: null,
          CTOLERANCE: null,
          CMEASURED: null,
          CRESULT: null,
          CREMARK: null,
        },
      }
      this[type].push(ObjArr[type]);
    },
    deleteRow(row, type) {
      //删除数组this[type] _X_ROW_KEY属性相等的元素
      this[type] = this[type].filter((item) => {
        return item._X_ROW_KEY !== row._X_ROW_KEY;
      });

    },

    //查询
    onSubmit() {
      this.loading = true;
      this.GetTxddData();
    },
    //重置
    reset() {
      this.name = "";
      this.loading = true;
      this.auditStatus = '-9'
      this.dataValue = [
        moment().subtract(1, "days").format("YYYY-MM-DD"),
        moment().format("YYYY-MM-DD"),
      ];
      this.GetTxddData();
    },
    //分页
    pageChange() {
      this.loading = true;

      this.GetTxddData();
    },
  },
};
</script>
<style lang="scss" scoped>
.GraphicElectroplatingFA {
  padding: 5px 10px 10px 10px;
  background: #fff;
  height: calc(100vh - 140px);

  :deep(.vxe-form .vxe-form--item) {
    padding: 5px 0.5em;
  }

  //用表格高度去撑起
  .vxe-table--body-wrapper {
    height: calc(100vh - 270px);
  }

  //用表格高度去撑起
  :deep(.vxe-table--body-wrapper) {
    height: calc(100vh - 295px);
  }

  :deep(.vxe-form--item-inner) {
    width: 100%;
  }

  :deep(.vxe-form--item-content) {
    width: 100%;
  }

  .vxeTable {
    :deep(.vxe-table--body-wrapper) {
      height: auto !important;
    }
  }

  // .vxe-table--render-default .vxe-body--column>.vxe-cell {
  //   overflow: hidden;
  //   text-overflow: ellipsis;
  //   white-space: nowrap;
  //   line-height: 3;
  // }

  .vxe-body--column {
    font-size: 12px;
  }

  .el-form-item__error {
    line-height: 5px;
  }
}
</style>
