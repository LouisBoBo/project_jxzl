<!-- 包装规则 -->
<template>
  <div class="GraphicElectroplatingFAAudit">
    <!-- 表头 -->
    <vxe-toolbar class="toolbarCla" ref="xToolbar">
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

        <span style="color: #333; font-size: 14px">关键词：</span>
        <el-input
          style="width: 180px; margin: 0 10px"
          size="small"
          v-model="name"
          placeholder="请输入"
          @keyup.enter.native="onSubmit"
        />
        <span class="demonstration">日期：</span>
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
       
        <vxe-button
          status="primary"
          size="small"
          icon="el-icon-search"
          @click="onSubmit"
          >查询</vxe-button
        >
      
        <vxe-button
          status="info"
          content="重置"
          @click="reset"
          size="small"
          icon="el-icon-refresh-right"
        ></vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      ref="xTable1"
      align="center"
      show-overflow
      resizable
      :row-config="{ isHover: true, isCurrent: true }"
      :data="tableData"
    >
      <vxe-column  type="checkbox" width="80"></vxe-column>
      <vxe-column sortable
        field="CITEM_NO"
        title="产品编号"
        min-width="120"
      ></vxe-column>
      <vxe-column sortable  field="CLINE" title="生产线别" width="100">
      </vxe-column>
      <vxe-column sortable
        
        field="CDATE"
        title="日期"
        width="140"
      >
      <template #default="{ row }">
        {{getDate(row.CDATE)}}
        </template>
      </vxe-column>
      <vxe-column sortable
        
        field="CSAMPLE_QTY"
        title="取样数量"
        show-overflow
        width="100"
      >
      </vxe-column>
      <vxe-column sortable
        
        field="CLEN"
        title="长"
        show-overflow
        width="80"
      >
      </vxe-column>
      <vxe-column sortable
        
        field="CWIDE"
        title="宽"
        show-overflow
        width="80"
      >
      </vxe-column>
      <vxe-column sortable
        
        field="CSIZE"
        title="尺寸"
        show-overflow
        width="80"
      >
      </vxe-column>
      <vxe-column sortable
        
        field="CTHICKNESS"
        title="压合/成品板厚"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CDRILL_BIT"
        title="钻孔最小孔径"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CCOPPER_THICKNESS"
        title="来料底铜厚度"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CBD_COPPER_THICKNESS"
        title="板电孔铜厚度"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CCS_CCOPER"
        title="C/S面受镀面积"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CSS_CCOPER"
        title="S/S面受镀面积"
        show-overflow
        width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CMIN_LINE_SPACE"
        title="干膜最小线隙"
        show-overflow
        min-width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CMIN_LINE_WIDE"
        title="干膜最小线宽"
        show-overflow
        min-width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CK_CCOPER"
        title="孔内单点铜厚"
        show-overflow
        min-width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CAGV_CCOPER"
        title="平均铜厚"
        show-overflow
        min-width="130"
      ></vxe-column>
      <vxe-column sortable
        
        field="CM_CCOPER"
        title="表面最小铜厚"
        show-overflow
        min-width="140"
      ></vxe-column>
      <vxe-column sortable
        
        field="CTIN_THICKNESS"
        title="抗碱蚀层锡厚"
        show-overflow
        min-width="140"
      ></vxe-column>
      <vxe-column align="center" title="操作" fixed="right" width="120">
        <template #default="{ row }">
          <!-- <el-button type="text" @click="xianqin(row)">查看详情</el-button> -->
          <el-button type="text" @click="edit(row)">详情</el-button>
          <!-- <el-button type="text" style="color: #f56c6c" @click="delets(row)">删除</el-button> -->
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
    <!-- 弹窗 -->
    <vxe-modal
      v-model="showModal"
      v-if="showModal"
      size="mini"
      width="90%"
      height="620"
      :title="title"
      show-zoom
      showFooter
      fullscreen
      >
      <template #default>
        <div>
          <vxe-form :data="ruleForm" ref="ruleForm" :rules="rules" :span="12">
            <vxe-form-item
              title="产品编号:"
              :span="8"
              field="CITEM_NO"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CITEM_NO }}</span>
             
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="生产线别:"
              :span="8"
              field="CLINE"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CLINE }}</span>
               
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="日期:"
              :span="8"
              field="CDATE"
            >
              <template #default="{ data }">
                <span>{{ getDate(data.CDATE) }}</span>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="取样数量:"
              :span="8"
              field="CSAMPLE_QTY"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{  data.CSAMPLE_QTY }}</span>
             
                PNL
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="料号尺寸:"
              :span="16"
              field="CSIZE"
              :item-render="{}"
            >
              <template #default="{ data }">
                长：
                <span>{{data.CLEN  }}</span>

             
                mm &nbsp;&nbsp; ×宽：

                <span>{{data.CWIDE  }}</span>
              
                mm &nbsp;&nbsp;=尺寸：

                <span>{{data.CSIZE  }}</span>
              
                m2/PNL
              </template>
            </vxe-form-item>
            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  A.产品信息
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="压合/成品板厚:"
              :span="6"
              field="CTHICKNESS"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CTHICKNESS }}</span>
              
                mm
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="钻孔最小孔径:"
              field="CDRILL_BIT"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDRILL_BIT }}</span>
               
                mm
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="来料底铜厚度:"
              field="CCOPPER_THICKNESS"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CCOPPER_THICKNESS }}</span>
             
                um
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="板电孔铜厚度:"
              field="CBD_COPPER_THICKNESS"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CBD_COPPER_THICKNESS }}</span>
              
                um
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="C/S面受镀面积:"
              field="CCS_CCOPER"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CCS_CCOPER }}</span>
              
                %
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="S/S面受镀面积:"
              field="CSS_CCOPER"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CSS_CCOPER }}</span>
              
                %
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="干膜最小线隙:"
              field="CMIN_LINE_SPACE"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CMIN_LINE_SPACE }}</span>
               
                mil
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="干膜最小线宽:"
              field="CMIN_LINE_WIDE"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CMIN_LINE_WIDE }}</span>
              
                mil
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  B.产品要求
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="孔内单点铜厚:"
              field="CK_CCOPER"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CK_CCOPER }}</span>
              
                um
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="平均铜厚:"
              field="CAGV_CCOPER"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CAGV_CCOPER }}</span>
              
                um
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="表面最小铜厚:"
              field="CM_CCOPER"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CM_CCOPER }}</span>
              
                um
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="抗碱蚀层锡厚:"
              field="CTIN_THICKNESS"
              :span="6"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CTIN_THICKNESS }}</span>
             
                um
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  一、挂板方式
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="挂板数量:"
              :span="6"
              field="CPLANK_QTY"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CPLANK_QTY }}</span>
              
                PNL/每飞巴
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="电镀挂板夹边:"
              :span="6"
              field="CELEC_SIDE"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CELEC_SIDE }}</span>
               
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="电镀窗口:"
              :span="6"
              field="CELEC_WINDOW"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CELEC_WINDOW }}</span>
                mm
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="检测人:"
              :span="6"
              field="CINSPECT_GBFS"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CINSPECT_GBFS }}</span>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="备注:"
              :span="24"
              field="CELEC_SIDE"
              :item-render="{}"
            >
              <template #default="{ data }">
                <!-- <vxe-textarea  style="width: 100%" size="mini" :autosize="{ minRows: 2, maxRows: 4 }"
                  v-model="data.CELEC_SIDE"></vxe-textarea> -->
                <span
                  >1、图电挂板时钻带尾孔方向朝上，C/S面朝向上板人员方向，S/S面朝向电镀铜缸方向；</span
                >
                <span>
                  2、若未有特别说明，飞靶两端板边的陪镀边条长度需与生产板等长；
                </span>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  二、电镀参数
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="镀铜电流密度:"
              :span="12"
              field="CDTDLMD"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDTDLMD }}</span>
               
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="镀锡电流密度:"
              :span="12"
              field="CDXDLMD"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDXDLMD }}</span>
               
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="镀铜电镀时间:"
              :span="12"
              field="CDTDDSJ"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDTDDSJ }}</span>
              
                min
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="镀锡电镀时间:"
              :span="12"
              field="CDXDDSJ"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDXDDSJ }}</span>
              
                min
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="C/S面参数:"
              :span="12"
              field="CDTCSCS_AREA"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDTCSCS_AREA }}</span>
               
                平方英尺×
                <span>{{ data.CDTCSCS_ASF }}</span>
               
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="C/S面参数:"
              :span="12"
              field="CDXCSCS_ASF"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDXCSCS_ASF }}</span>
               
                平方英尺×

                <span>{{ data.CDXCSCS_ASF }}</span>
              
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="S/S面参数:"
              :span="12"
              field="CDTSSCS_AREA"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDTSSCS_AREA }}</span>
              
                平方英尺×
                <span>{{ data.CDTSSCS_ASF }}</span>
                
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="S/S面参数:"
              :span="12"
              field="CDXSSCS_AREA"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CDXSSCS_AREA }}</span>
               
                平方英尺×
                <span>{{ data.CDXSSCS_ASF }}</span>
              
                ASF
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="制作:"
              :span="12"
              field="CCREATOR"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CCREATOR }}</span>
              
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="检测人:"
              :span="6"
              field="CINSPECT_DDCS"
              :item-render="{}"
            >
              <template #default="{ data }">
                <span>{{ data.CINSPECT_DDCS }}</span>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  三、切片表铜/孔铜厚度测量（单位:um）
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="24" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">
                  <div style="text-align: right">
                  
                  </div>
                  <vxe-table
                    border
                    ref="xTable2"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="QPBT"
                    height="auto"
                  >
                    <vxe-column
                      type="seq"
                      title="切片编号"
                      width="80"
                    ></vxe-column>
                    <vxe-colgroup title="表面铜厚">
                      <vxe-column
                        field="CBMTH1"
                        title="1"
                        min-width="100"
                      >
                     
                      </vxe-column>
                      <vxe-column field="CBMTH2" title="2" width="100">
                       
                      </vxe-column>
                      <vxe-column field="CBMTH3" title="3" width="100">
                      
                      </vxe-column>
                      <vxe-column field="CBMTH4" title="4" width="100">
                      
                      </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="孔内铜厚">
                      <vxe-column
                        field="CKNTHA"
                        title="A"
                        min-width="100"
                      >
                   
                    </vxe-column>
                      <vxe-column field="CKNTHB" title="B" width="100">
                      
                      </vxe-column>
                      <vxe-column field="CKNTHC" title="C" width="100">
                       
                      </vxe-column>
                      <vxe-column field="CKNTHD" title="D" width="100">
                      
                      </vxe-column>
                      <vxe-column field="CKNTHE" title="E" width="100">
                     
                      </vxe-column>
                      <vxe-column field="CKNTHF" title="F" width="100">
                      
                      </vxe-column>
                    </vxe-colgroup>

                    <vxe-colgroup title="孔粗测量">
                      <vxe-column
                        field="CKCCL1"
                        title="Ⅰ"
                        min-width="100"
                      >
                    
                    </vxe-column>
                      <vxe-column field="CKCCL2" title="Ⅱ" width="100">
                      
                      </vxe-column>
                    </vxe-colgroup>

                    <vxe-colgroup title="表面铜厚">
                      <vxe-column
                        field="CDXCL1"
                        title="ⅰ"
                        min-width="100"
                      >
                  
                    </vxe-column>
                      <vxe-column field="CDXCL2" title="ⅱ" width="100">
                      
                      </vxe-column>
                    </vxe-colgroup>
                   
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="判定:"
              :span="12"
              field="CRESULT_QPBT"
              :item-render="{}"
            >
              <template #default="{ data }">
                <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_QPBT"></vxe-input> -->
                <el-radio-group v-model="data.CRESULT_QPBT" disabled>
                  <el-radio label="ACC">ACC</el-radio>
                  <el-radio label="REJ">REJ</el-radio>
                </el-radio-group>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="检测人:"
              :span="12"
              field="CINSPECT_QPBT"
              :item-render="{}"
            >
              <template #default="{ data }">
              
                <vxe-input
                  disabled
                  style="width: 120px"
                  size="mini"
                  v-model="data.CINSPECT_QPBT"
                ></vxe-input>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div style="display: flex;width: 100%">
                  <div
                  style="
                    width: calc(50% - 0.5em);
                    margin-right: 0.5em;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  CMI测量孔内铜（单位:um）
                </div>
                <div
                  style="
                    width: calc(50% - 0.5em);
                    margin-left: 0.5em;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                 X-ray测量锡厚（单位:um）
                </div>
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="12" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">
                  <div style="text-align: right">
                 
                  </div>
                  <vxe-table
                    border
                    ref="xTable3"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="KTHD"
                    height="auto"
                  >
                    <vxe-column type="seq" title="序号" width="80"></vxe-column>
                    <vxe-column
                      field="CCLKJ"
                      title="测量孔径"
                      min-width="100"
                    >
                   
                  </vxe-column>
                    <vxe-column
                      field="CT_DATA1"
                      title="Data1"
                      width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CT_DATA2"
                      title="Data2"
                      width="100"
                    >
                 
                    </vxe-column>
                    <vxe-column
                      field="CT_DATA3"
                      title="Data3"
                      width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CT_DATA4"
                      title="Data4"
                      width="100"
                    >
                   
                    </vxe-column>
                    <vxe-column
                      field="CT_DATA5"
                      title="Data5"
                      width="100"
                    >
                 
                    </vxe-column>
                   
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="12" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">

                  <vxe-table
                    border
                    ref="XHCL"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="XHCL"
                    height="auto"
                  >
                    <vxe-column type="seq" title="序号" width="80"></vxe-column>
                    <vxe-column
                      field="CX_DATA1"
                      title="Data1"
                      width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CX_DATA2"
                      title="Data2"
                      width="100"
                    >
                 
                    </vxe-column>
                    <vxe-column
                      field="CX_DATA3"
                      title="Data3"
                      width="100"
                    >
                     
                    </vxe-column>
                    <vxe-column
                      field="CX_DATA4"
                      title="Data4"
                      width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CX_DATA5"
                      title="Data5"
                      width="100"
                    >
                  
                    </vxe-column>
                  
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="判定:"
              :span="12"
              field="CRESULT_KTHD"
              :item-render="{}"
            >
              <template #default="{ data }">

                <el-radio-group v-model="data.CRESULT_KTHD" disabled>
                  <el-radio label="ACC">ACC</el-radio>
                  <el-radio label="REJ">REJ</el-radio>
                </el-radio-group>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="检测人:"
              :span="12"
              field="CINSPECT_KTHD"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                disabled
                  style="width: 120px"
                  size="mini"
                  v-model="data.CINSPECT_KTHD"
                ></vxe-input>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  四、阻抗测试结果（单位:Ω）
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="24" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">

                  <vxe-table
                    border
                    ref="KCS"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="KCS"
                    height="auto"
                  >
                    <vxe-column type="seq" title="序号" width="80"></vxe-column>
                    <vxe-column
                      field="CLEVEL"
                      title="层别"
                      min-width="100"
                    >
                  
                  </vxe-column>
                    <vxe-column
                      field="CSTANDARD"
                      title="标准"
                      min-width="150"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CTOLERANCE"
                      title="公差"
                      min-width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CMEASURED"
                      title="实测"
                      min-width="100"
                    >
                   
                    </vxe-column>
                    <vxe-column
                      field="CRESULT"
                      title="判定"
                      min-width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CREMARK"
                      title="备注"
                      min-width="100"
                    >
                   
                    </vxe-column>
                   
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="判定:"
              :span="12"
              field="CRESULT_ZKCS"
              :item-render="{}"
            >
              <template #default="{ data }">
                <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_ZKCS"></vxe-input> -->
                <el-radio-group v-model="data.CRESULT_ZKCS" disabled>
                  <el-radio label="ACC">ACC</el-radio>
                  <el-radio label="REJ">REJ</el-radio>
                </el-radio-group>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="检测人:"
              :span="12"
              field="CINSPECT_ZKCS"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                  disabled
                  style="width: 120px"
                  size="mini"
                  v-model="data.CINSPECT_ZKCS"
                ></vxe-input>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  五、蚀刻后线宽、线隙测量（单位:mm）
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="线宽、线隙管控公差:"
              :span="12"
              field="CXK_TOLERANCE"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                  type="number"
                  disabled
                  style="width: 120px"
                  size="mini"
                  :min="0"
                  v-model="data.CXK_TOLERANCE"
                ></vxe-input
                >mm
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="IC、BGA公差:"
              :span="12"
              disabled
              field="CIC_TOLERANCE"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                  type="number"
                  disabled
                  style="width: 120px"
                  size="mini"
                  :min="0"
                  v-model="data.CIC_TOLERANCE"
                ></vxe-input
                >mm
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="24" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">
                
                  <vxe-table
                    border
                    ref="SKXK"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="SKXK"
                    height="auto"
                  >
                    <vxe-column type="seq" title="序号" width="80"></vxe-column>
                    <vxe-column
                      field="CLAYER"
                      title="面次"
                      min-width="100"
                    >
                  
                  </vxe-column>
                    <vxe-colgroup title="最小线宽">
                      <vxe-column
                        field="CZXXK_YQ"
                        title="要求"
                        min-width="100"
                      >
                     
                      </vxe-column>
                      <vxe-column
                        field="CZXXK_SC"
                        title="实测"
                        min-width="100"
                      >
                    
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="最小线隙">
                      <vxe-column
                        field="CZXXX_YQ"
                        title="要求"
                        min-width="100"
                      >
                      
                    </vxe-column>
                      <vxe-column
                        field="CZXXX_SC"
                        title="实测"
                        min-width="100"
                      >
                    
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="IC宽度">
                      <vxe-column
                        field="CICKD_YQ"
                        title="要求"
                        min-width="100"
                      >
                     
                    </vxe-column>
                      <vxe-column
                        field="CICKD_SC"
                        title="实测"
                        min-width="100"
                      >
                      
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="IC间隙">
                      <vxe-column
                        field="CICJX_YQ"
                        title="要求"
                        min-width="100"
                      >
                    
                    </vxe-column>
                      <vxe-column
                        field="CICJX_SC"
                        title="实测"
                        min-width="100"
                      >
                      
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="BGA宽度">
                      <vxe-column
                        field="CBGAKD_YQ"
                        title="要求"
                        min-width="100"
                      >
                     
                    </vxe-column>
                      <vxe-column
                        field="CBGAKD_SC"
                        title="实测"
                        min-width="100"
                      >
                   
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="BGA间隙">
                      <vxe-column
                        field="CBGAJX_YQ"
                        title="要求"
                        min-width="100"
                      >
                    
                    </vxe-column>
                      <vxe-column
                        field="CBGAJX_SC"
                        title="实测"
                        min-width="100"
                      >
                    
                    </vxe-column>
                    </vxe-colgroup>
                    <vxe-colgroup title="光标点宽度">
                      <vxe-column
                        field="CGBDKD_YQ"
                        title="要求"
                        min-width="100"
                      >
                    
                    </vxe-column>
                      <vxe-column
                        field="CGBDKD_SC"
                        title="实测"
                        min-width="100"
                      >
                     
                    </vxe-column>
                    </vxe-colgroup>

                 
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="判定:"
              :span="12"
              field="CRESULT_SKXK"
              :item-render="{}"
            >
              <template #default="{ data }">
                <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_SKXK"></vxe-input> -->
                <el-radio-group v-model="data.CRESULT_SKXK" disabled>
                  <el-radio label="ACC">ACC</el-radio>
                  <el-radio label="REJ">REJ</el-radio>
                </el-radio-group>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="检测人:"
              :span="12"
             
              field="CINSPECT_SKXK"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                  disabled
                  style="width: 120px"
                  size="mini"
                  v-model="data.CINSPECT_SKXK"
                ></vxe-input>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="24"
              title-width="0"
              :item-render="{}"
            >
              <template #default="{ data }">
                <div
                  style="
                    width: 100%;
                    background-color: #dcdfe6;
                    text-align: center;
                    font-size: 16px;
                    font-weight: bold;
                    padding: 5px 0;
                  "
                >
                  六、蚀刻后孔径测量（单位:mm）
                </div>
              </template>
            </vxe-form-item>
            <vxe-form-item title="" :span="24" field="" :item-render="{}">
              <template #default="{ data }">
                <div style="width: 100%" class="vxeTable">
                  <div style="text-align: right">
                    <span> 当该产品有压接孔、孤立元件孔时必须优先检测； </span>
                    <!-- <vxe-button
                      status="primary"
                      style="margin-bottom: 10px"
                      size="mini"
                      @click="addQPBT('SKKJ')"
                      >添加行</vxe-button
                    > -->
                  </div>
                  <vxe-table
                    border
                    ref="SKKJ"
                    align="center"
                    show-overflow
                    resizable
                    :row-config="{ isHover: true, isCurrent: true }"
                    :data="SKKJ"
                    height="auto"
                  >
                    <vxe-column type="seq" title="序号" width="80"></vxe-column>
                    <vxe-column
                      field="CPRODUCT"
                      title="成品"
                      min-width="100"
                    >
                 
                  </vxe-column>
                    <vxe-column
                      field="CDRILL_BIT"
                      title="钻咀"
                      min-width="100"
                    >
                   
                    </vxe-column>
                    <vxe-column
                      field="CTOLERANCE"
                      title="公差"
                      min-width="100"
                    >
                   
                    </vxe-column>
                    <vxe-column
                      field="CMEASURED"
                      title="实测"
                      min-width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CRESULT"
                      title="判定"
                      min-width="100"
                    >
                  
                    </vxe-column>
                    <vxe-column
                      field="CREMARK"
                      title="备注"
                      min-width="100"
                    >
                  
                    </vxe-column>
                   
                  </vxe-table>
                </div>
              </template>
            </vxe-form-item>

            <vxe-form-item
              title="判定:"
              :span="12"
              field="CRESULT_SKKJ"
              :item-render="{}"
            >
              <template #default="{ data }">
                <!-- <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CRESULT_SKKJ"></vxe-input> -->
                <el-radio-group v-model="data.CRESULT_SKKJ" disabled>
                  <el-radio label="ACC">ACC</el-radio>
                  <el-radio label="REJ">REJ</el-radio>
                </el-radio-group>
              </template>
            </vxe-form-item>
            <vxe-form-item
              title="检测人:"
              :span="12"
              disabled
              field="CINSPECT_SKKJ"
              :item-render="{}"
            >
              <template #default="{ data }">
                <vxe-input
                  style="width: 120px"
                  size="mini"
                  disabled
                  v-model="data.CINSPECT_SKKJ"
                ></vxe-input>
              </template>
            </vxe-form-item>

            <!-- <vxe-form-item title="审核:" :span="8" field="CAUDIT_STATUS" :item-render="{}">
              <template #default="{ data }">
                <vxe-input type="number" style="width: 100%" size="mini" :min="0"
                  v-model="data.CAUDIT_STATUS"></vxe-input>
              </template>
            </vxe-form-item> -->

            <vxe-form-item
              title=""
              :span="8"
              field="CWEIGHT_PER_SET"
              :item-render="{}"
            >
              <template #default="{ data }">
                表单编号：ZL-PD-PAT-03-01 A
              </template>
            </vxe-form-item>

            <vxe-form-item
              title=""
              :span="8"
              field="CWEIGHT_PER_SET"
              :item-render="{}"
            >
              <template #default="{ data }">
                保存期限：汽车板16年，非汽车板3年
              </template>
            </vxe-form-item>
          </vxe-form>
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
import { GetTxddData,GetTxddDetail,GetItemList,AuditTxdd } from "./Api";
import moment from "moment";
import * as XLSX from "xlsx";
export default {
  name: "GraphicElectroplatingFAAudit",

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
      },
      QPBT: [
      ],
      KTHD: [
      ],
      XHCL: [
      ],
      KCS: [
       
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
        // CRULE_NAME: [{ required: true, message: "请输入", trigger: "change" }],
      },
      loading: false,
      title: "",
      showModal1:false,
      explain:'',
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
                AuditTxdd(
                    records.map(item=>({
                    "CID":item.CID,
                    "CAUDIT_STATUS":1,
                    "CAUDIT_DESC":this.explain
                }))).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content || '通过成功')
                        this.GetTxddData()
                        this.showModal1 = false
                    } else {
                        this.$message.error(res.data.Content || '通过失败')
                    }
                })
            }

            if (this.title == '驳回') {
                AuditTxdd(
                    records.map(item=>({
                    "CID":item.CID,
                    "CAUDIT_STATUS":2,
                    "CAUDIT_DESC":this.explain
                }))).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content || '驳回成功')
                        this.GetTxddData()
                        this.showModal1 = false
                    } else {
                        this.$message.error(res.data.Content || '驳回失败')
                    }
                })
            }
        },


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

    GetTxddDetail(row){
      GetTxddDetail({id:row.CID}).then(res=>{
        if(res.code == 200 && res.data.Success){
          this.ruleForm = JSON.parse(JSON.stringify(row));
          this.QPBT=res.data.Datas.QPBT||[]
          this.KTHD=res.data.Datas.KTHD||[]
          this.XHCL=res.data.Datas.XHCL||[]
          this.KCS=res.data.Datas.ZKCS||[]
          this.SKXK=res.data.Datas.SKXK||[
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
          this.SKKJ=res.data.Datas.SKKJ||[]
          this.showModal = true;
        }else{
          this.$message.error(res.message.msg)
        }
      })
    },
    // 模糊搜索产品编码获取数据 
    GetItemList() {
        let params = {
          condition: "",
          number:100,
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
          condition: val||"",
          number:100,
        }).then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.product = res.data.Datas;
            //this.produce=val
          } else {
            this.$message.error(res.message.msg);
          }
        });
      },


    // 
    GetTxddData() {
      let params = {
        startTime: this.dataValue[0],
        endTime: this.dataValue[1],
        condition: this.name,
        pageIndex: this.pageParams.currentPage,
        pageSize: this.pageParams.pageSize,
      };
      GetTxddData(params)
        .then((res) => {
          console.log(res);
          if (res.code === 200 && res.data.Success) {
            this.tableData = res.data.Datas;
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

    getDate(value){
      if(!value){
        return ''
      }else{
        return moment(value).format("YYYY-MM-DD")
      }
    },



    edit(row) {
      this.title = "编辑";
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
      let ObjArr={
        'QPBT':{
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
          'KTHD':{
          CCLKJ: null,
          CT_DATA1: null,
          CT_DATA2: null,
          CT_DATA3: null,
          CT_DATA4: null,
          CT_DATA5: null,
        },
          'XHCL':{
          CX_DATA1: null,
          CX_DATA2: null,
          CX_DATA3: null,
          CX_DATA4: null,
          CX_DATA5: null,
        },
        'KCS':{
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
        'SKKJ':{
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
    deleteRow(row,type) {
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
.GraphicElectroplatingFAAudit {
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


  .vxe-body--column {
    font-size: 12px;
  }

  .el-form-item__error {
    line-height: 5px;
  }
}
</style>
