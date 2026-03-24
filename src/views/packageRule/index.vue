<!-- 包装规则 -->
<template lang="">
    <div class="packageRule">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
              <!-- <el-button 
                class="pinBtnAddCla" 
                icon="el-icon-download" type="primary" size="small" 
                @click="addMedicine">
               导入
            </el-button> -->
            <el-button 
                class="pinBtnAddCla" 
                icon="el-icon-plus" type="primary" size="small" 
                @click="addProject">
                新增
            </el-button>
            </template>
            <template #tools>
              <!-- <div style="margin:0 10px">
               <span style="margin-right:5px">类型:</span>
                <el-select v-model="typeValue" size="mini" placeholder="请选择类型">
                <el-option
                  v-for="item in type"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
              </div> -->
              <div>
              <span>关键字:</span>
                <el-input style="width: 180px; margin: 0 10px" size="mini"
                v-model="name"  placeholder="请输入关键字查询"
                @keyup.enter.native="onSubmit"
            />  
              </div>        
            <vxe-button
            size="mini"
            status="primary"
            content="查询"
            icon="el-icon-search" 
            @click="onSubmit"
          ></vxe-button>
          <vxe-button status="info" content="重置" @click="reset" size="mini" icon="el-icon-refresh-right"></vxe-button>
            </template>
        </vxe-toolbar>
        
      <!-- 表单 -->
          <vxe-table 
              border 
              ref="xTable1" 
              :data="tableData" 
              keep-source 
              :column-config="{ resizable: true }"
              :loading="loading" 
              show-overflow 
              :row-config={isCurrent:true,isHover:true}>
            <vxe-column title="名称" field="rule.CRULE_NAME" width="8%" fixed="left"></vxe-column>
            <!-- <vxe-column title="类型" field="CRULE_TYPE" width="8%" fixed="left">
                <template #default="{row}">
                <span>{{row.CRULE_TYPE == '1' ? '外箱' :'内箱'}}</span>
                </template>
            </vxe-column> -->
            <vxe-column title="是否混产品" field="rule.CIS_MULTI_ITEM" width="8%" >
                <template #default="{row}">
                <span>{{row.rule.CIS_MULTI_ITEM == 'Y' ? '是' :'否'}}</span>
                </template>
            </vxe-column>
            <vxe-column title="是否混工单" field="rule.CIS_MULTI_ORDER" width="8%">
                <template #default="{row}">
                <span>{{row.rule.CIS_MULTI_ORDER == 'Y' ? '是' :'否'}}</span>
                </template> 
            </vxe-column>
            <vxe-column title="是否混周期" field="rule.CIS_MULTI_CYCLE" width="8%">
                <template #default="{row}">
                <span>{{row.rule.CIS_MULTI_CYCLE == 'Y' ? '是' :'否'}}</span>
                </template> 
            </vxe-column>
            <vxe-column title="是否混批次" field="rule.CIS_MULTI_LOT" width="8%">
                <template #default="{row}">
                <span>{{row.rule.CIS_MULTI_LOT == 'Y' ? '是' :'否'}}</span>
                </template> 
            </vxe-column>
            <vxe-column title="是否混叉位" field="rule.CIS_MULTI_X" width="8%">
                <template #default="{row}">
                <span>{{row.rule.CIS_MULTI_X == 'Y' ? '是' :'否'}}</span>
                </template> 
            </vxe-column>
            <vxe-column title="叉位运算规则" field="rule.CFAIL_RULE" width="9%">
                <template #default="{row}">
                <span>{{row.rule.CFAIL_RULE == '0' ?'四舍五入' : (row.rule.CFAIL_RULE == '1' ? '向下取整' : '向上取整')}}</span>
                </template>
            </vxe-column>
            <vxe-column title="长(mm)" field="rule.CLEN" width="8%"></vxe-column>
            <vxe-column title="宽(mm)" field="rule.CWIDTH" width="8%"></vxe-column>
            <vxe-column title="高(mm)" field="rule.CHEIGHT" width="8%"></vxe-column>
          
            <vxe-column title="单包数量" field="rule.CMIN_QTY" width="8%"></vxe-column>
            <vxe-column title="每箱标准数" field="rule.CMAX_QTY" width="8%"></vxe-column>
            <vxe-column title="备注" field="rule.CREMARK" width="8%"></vxe-column>
            <vxe-column title="纸箱类型" field="rule.CBOX_TYPE" width="8%"></vxe-column>
            <vxe-column title="隔板重量(g)" field="rule.CBOX_WEIGHT" width="8%"></vxe-column>
            <vxe-column title="操作" show-overflow width="12%" fixed="right">
                <template #default="{ row }">
                    <el-button type="text" @click="edit(row)">编辑</el-button>
                    <el-button type="text" @click="config(row)">配置</el-button>
                    <el-button type="text" @click="del(row)">删除</el-button>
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
    
   <!-- 弹窗 -->
          <vxe-modal v-model="showModal" :title="title" width="800" @close="close('form')" show-zoom fullscreen showFooter>
            <template #default>
              <div style="height: calc(100% );overflow: auto;">
                  <vxe-form :data="tableData1"   title-align="right" title-width="120">
                            <vxe-form-item title="名称:" span="8" >
                              <template #default>
                                  <vxe-input v-model="tableData1.rule.CRULE_NAME" placeholder="请输入规则名称"></vxe-input>
                              </template>
                            </vxe-form-item> 
                            <vxe-form-item span="8" >
                              <template #default>
                              </template>
                            </vxe-form-item> 

                            <vxe-form-item title-align="center"  span="24" >
                              <template #default>
                                <el-divider>内箱规则</el-divider>
                              </template>
                            </vxe-form-item> 
                          
                          
                            <vxe-form-item title="是否混产品:" span="8" >
                            <template #default>
                                <el-checkbox v-model="tableData1.rule.CIS_MULTI_ITEM" true-label="Y" false-label="N"></el-checkbox>
                              </template>
                            </vxe-form-item> 
                            <vxe-form-item title="是否混工单:" span="8" >
                            <template #default>
                                <el-checkbox v-model="tableData1.rule.CIS_MULTI_ORDER" true-label="Y" false-label="N"></el-checkbox>
                              </template>
                            </vxe-form-item> 
                            <vxe-form-item title="是否混批次:" span="8" >
                                <template #default>
                                    <el-checkbox v-model="tableData1.rule.CIS_MULTI_LOT" true-label="Y" false-label="N"></el-checkbox>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="是否混周期:" span="8" >
                                <template #default>
                                    <el-checkbox v-model="tableData1.rule.CIS_MULTI_CYCLE" true-label="Y" false-label="N"></el-checkbox>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="是否混叉位:" span="8" >
                                <template #default>
                                    <el-checkbox v-model="tableData1.rule.CIS_MULTI_X" true-label="Y" false-label="N" ></el-checkbox>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="叉位运算规则:" span="8" >
                                <template #default>
                                    <vxe-select v-model="tableData1.rule.CFAIL_RULE" placeholder="请选择运算规则">
                                    <vxe-option key="1" value="1" label="向下取整"></vxe-option>
                                    <vxe-option key="2" value="0" label="四舍五入"></vxe-option>
                                    <vxe-option key="3" value="2" label="向上取整"></vxe-option>
                                </vxe-select>
                              </template>
                            </vxe-form-item>


                            <vxe-form-item title="单包数量:" span="8" >
                                <template #default>
                                  <el-input-number v-model="tableData1.rule.CMIN_QTY" controls-position="right" :min="0" size="small"></el-input-number>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="板间隔纸:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_1" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="上下垫板:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_2" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="干燥剂:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_3" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="湿度卡:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_4" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="包装方式:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_5" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="小包标签:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_6" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="其他特别要求:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_7" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无卤素:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_8" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无HF:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_9" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无工艺边:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_10" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无RoHS:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_11" ></vxe-input>
                              </template>
                            </vxe-form-item>

                            
                            <vxe-form-item title-align="center"  span="24" >
                              <template #default>
                                <el-divider>外箱规则</el-divider>
                              </template>
                            </vxe-form-item> 


                            <vxe-form-item title="长(mm):" span="8" >
                                <template #default>
                                    <vxe-input v-model="tableData1.rule.CLEN" type="Number"></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="宽(mm):" span="8" >
                                <template #default>
                                    <vxe-input v-model="tableData1.rule.CWIDTH" type="Number"></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="高(mm):" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.rule.CHEIGHT" type="Number"></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="纸箱类型:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.rule.CBOX_TYPE" ></vxe-input>
                              </template>
                            </vxe-form-item>

                            <vxe-form-item title="每箱标准数:" span="8" >
                                <template #default>
                                  <el-input-number v-model="tableData1.rule.CMAX_QTY" controls-position="right" :min="0" size="small"></el-input-number>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="备注:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.rule.CREMARK" ></vxe-input>
                              </template>
                            </vxe-form-item>

                            <vxe-form-item title="隔板重量(g):" span="8" >
                                <template #default>
                                  <el-input-number v-model="tableData1.rule.CBOX_WEIGHT" controls-position="right" :min="0" size="small"></el-input-number>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="纸箱要求:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_12" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="填充方式:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_13" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="每箱重量:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_14" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="特别要求:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_15" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="封箱方式:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_16" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="打带方式:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_17" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="外箱标签:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_18" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="外箱其他标识:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_19" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="其他特别要求:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_20" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无卤素:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_21" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无HF:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_22" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无工艺边:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_23" ></vxe-input>
                              </template>
                            </vxe-form-item>
                            <vxe-form-item title="有无RoHS:" span="8" >
                                <template #default>
                                    <vxe-input  v-model="tableData1.ruleExt.CEXTEND_24" ></vxe-input>
                              </template>
                            </vxe-form-item>

                            <vxe-form-item title-align="center"  span="24" >
                              <template #default>
                                <el-upload
                                    action="#"
                                    list-type="picture-card"
                                    limit="1"
                                    :on-change="onChangeFile"
                                    :file-list="imageList"
                                    :auto-upload="false">
                                        <i slot="default" class="el-icon-plus"></i>
                                        <div slot="file" slot-scope="{file}">
                                        <img
                                            class="el-upload-list__item-thumbnail"
                                            :src="file.url || file.CIMAGE_CONTENT" alt=""
                                        >
                                        <span class="el-upload-list__item-actions">
                                            <span
                                            class="el-upload-list__item-preview"
                                            @click="handlePictureCardPreview(file)"
                                            >
                                            <i class="el-icon-zoom-in"></i>
                                            </span>

                                            <span
                                             class="el-upload-list__item-delete"
                                              @click="handleRemove(file)"
                                            >
                                            <i class="el-icon-delete"></i>
                                            </span>
                                          
                                        </span>


                                        <el-dialog :visible.sync="dialogVisible">
                                           <img width="100%" :src="dialogImageUrl" alt="">
                                        </el-dialog>
                                        </div>
                                    </el-upload>
                              </template>
                            </vxe-form-item> 

                  </vxe-form>
                  
                 </div>

              <!-- <el-tabs style="height: calc(100% );overflow: auto;" v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="包装规则" name="first">
                 
                </el-tab-pane>
                <el-tab-pane label="配置管理" name="second">

                  <vxe-table
                        
                          show-overflow
                          auto-resize
                          height="600"
                          :row-config="{isHover: true, isCurrent:true}"
                          :checkbox-config="{showHeader:false,
                        }"
                          :data="selectData">
                          <vxe-column type="checkbox" title="选择">
                          </vxe-column>
                          <vxe-column field="CITEM_NO" title="产品编码"></vxe-column>
                        </vxe-table>




                </el-tab-pane>

              </el-tabs> -->

            </template>
            <template #footer>
              <div style="display:flex;justify-content:flex-end;margin-top:20px">
                    <vxe-button type="submit" status="primary" @click="submitForm" :disabled="isDisabled">提交</vxe-button>
                    <vxe-button type="reset" @click="cancel">取消</vxe-button>
                  </div>
            </template>
        </vxe-modal>
    
        <excelImport
        v-if="showExcelModal"
        :showExcelModal="showExcelModal" 
         @showExcelModal="showExcelModal = false"
        ></excelImport>

        <!-- 配置弹窗 -->
        <vxe-modal v-model="showDeviceModal" v-if="showDeviceModal" width="1100" height="750" title="包装规则配置" @close="close3">
        <template #default>
          <div class="tempName">
          <h4>{{`规则名称:${deviceFrom.rule.CRULE_NAME}`}}</h4>
          </div>
          <el-tabs type="border-card" style="margin-top:20px">
          <el-tab-pane label="产品">
            <div style="display:flex; margin-bottom:5px;width:1050px;">    
            <div style="width:450px;">
            <vxe-toolbar class="toolbarCla" ref="xToolbar">
              <template #buttons>
                <span>待选产品</span>
              </template>
              <template #tools>
                <el-input
                  class="changeBackgroundColor"
                  style="width: 180px; margin: 0 10px"
                  size="mini"
                  clearable
                  v-model="willSelect"
                  @change="GetItemDatas"
                  @keyup.enter.native="waitBtn"
                  placeholder="请输入关键词搜索"
                />
                <el-button
                  type="primary"
                  size="small"
                  icon="el-icon-search"
                  @click="waitBtn"
                  >搜索</el-button
                >
              </template>
            </vxe-toolbar>  
            <vxe-table
              ref="table4"
              show-overflow
              auto-resize
              height="400"
              :row-config="{isHover: true, isCurrent:true}"
              :checkbox-config="{showHeader:false,
            }"
              :data="selectData">
              <vxe-column type="checkbox" title="选择">
              </vxe-column>
              <vxe-column field="CITEM_NO" title="产品编码"></vxe-column>
            </vxe-table>
           <div style="margin-top:7px">
                             <!-- 分页 -->
                 <vxe-pager
                    align="right"
                    size="small"
                    @page-change="leftPageChange"
                    :current-page.sync="leftPageParams.currentPage"
                    :page-size.sync="leftPageParams.pageSize"
                    :total="leftPageParams.totalResult"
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
           </div>
            <div class="midBtn">
              <el-button type="primary" icon="el-icon-arrow-right"
              class="btn_right" @click="select_right"></el-button>
              <el-button type="primary" icon="el-icon-arrow-left" @click="select_left"></el-button>
            </div>
            <div style="width:450px;">
              <vxe-toolbar class="toolbarCla" ref="xToolbar">
                <template #buttons>
                  <span>已选产品</span>
                </template>
                <template #tools>
                  <el-input
                    class="changeBackgroundColor"
                    style="width: 180px; margin: 0 10px"
                    size="mini"
                    clearable
                    @keyup.enter.native="selectedBtn"
                    v-model="seleted"
                    placeholder="请输入关键词搜索"
                  />
                  <el-button
                    type="primary"
                    size="small"
                    icon="el-icon-search"
                    @click="selectedBtn"
                    >搜索</el-button
                  >
                </template>
              </vxe-toolbar>  
              <vxe-table
                ref="table5"
                show-overflow
                auto-resize
                width="500"
                height="400"
                :row-config="{isHover: true, isCurrent:true}"
                :checkbox-config="{showHeader:false,}"
                :data="selectedData">
                <vxe-column type="checkbox" title="选择" >
                </vxe-column>
                <vxe-column field="CITEM_NO" title="产品编码"></vxe-column>
              </vxe-table>
                  <!-- 分页 -->
              <div style="margin-top:7px">
                  <vxe-pager
                  align="right"
                  size="small"
                  @page-change="rightPageChange"
                  :current-page.sync="rightPageParams.currentPage"
                  :page-size.sync="rightPageParams.pageSize"
                  :total="rightPageParams.totalResult"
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
            </div>
          </div>  

          </el-tab-pane>
          <el-tab-pane label="客户">     
            <div style="display:flex; margin-bottom:5px;width:1050px;">    
              <!-- :filter-method="filterMethod" -->
            <el-transfer
              :titles="['待选客户','已选客户']"
              filterable
              :filter-method="filterMethod"
              @change="onChange"
              :props="{
                key: 'CCUSTOMER_ID',
                label: 'CUSTOMER_NAME'
              }"
              filter-placeholder="请输入客户查询"
              v-model="rightCustomData"
              :data="leftCustomData">
                  <!-- 分页 -->
            <vxe-pager
              align="right"
              size="mini"
              slot="left-footer"
              @page-change="leftCustompageChange"
              :current-page.sync="leftCustompageParams.currentPage"
              :page-size.sync="leftCustompageParams.pageSize"
              :total="leftCustompageParams.totalResult"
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
            <vxe-pager
              align="right"
              size="mini"
              slot="right-footer"
              @page-change="rightCustompageChange"
              :current-page.sync="rightCustompageParams.currentPage"
              :page-size.sync="rightCustompageParams.pageSize"
              :total="rightCustompageParams.totalResult"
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
          </el-transfer>
            </div>
          </el-tab-pane>
             
        </el-tabs>  
        <div style="text-align:right;margin-top:10px">
            <vxe-button type="reset" @click="cancel3" style="text-align:right">取消</vxe-button> 
            <vxe-button type="submit" status="primary" @click="selSubmit" text-align="right" :disabled="isDisabled">提交</vxe-button>     
        </div>      
        </template>
      </vxe-modal>  

      <excelImport
        v-if="showExcelModal"
        :showExcelModal="showExcelModal" 
         @showExcelModal="showExcelModal = false"
        ></excelImport>
    </div>
</template>
<script>
import { GetAllDatas,Update,Add,Delete,GetItemDatas,GetSelectItemDatas,Save,GetCustomerDatas,GetSelectCustomerDatas} from "./Api";
import excelImport from "./excelImport.vue";

export default {
    name: 'packageRule',
    components:{
      excelImport
    },
 
    data() {
        return {
          activeName:'first',
            showDeviceModal:false,
            willSelect:'',
            seleted:'',
            showExcelModal:false,
            selectedData:[], //已选
            allWorkValue: [],
            allFormworkValue: [],
            selectData:[],
            loading: false,//表格加载中
            tableData: [],//表格数据
            deviceFrom:{},
            leftCustomData:[],
            rightCustomData:[],
            tableData1:{
              "rule": {
                "CRULE_NAME": "",
                "CRULE_TYPE": 1,
                "CIS_MULTI_ITEM": "Y",
                "CIS_MULTI_ORDER": "Y",
                "CIS_MULTI_CYCLE": "Y",
                "CIS_MULTI_LOT": "Y",
                "CIS_MULTI_X": "Y",
                "CLEN": "1",
                "CWIDTH": "2",
                "CHEIGHT": "3",
                "CPKG_WEIGHT": "4",
                "CTOTAL_WEIGHT": "5",
                "CDEVIATION": "1",
                "CMAX_QTY": "6",
                "CMIN_QTY": "7",
                "CBOX_TYPE": "纸箱类型",
                "CFAIL_RULE": "0",
                "CREMARK": "备注"
              },
              "ruleExt": {
                "CPACKAGE_RULE_ID": 0,//rule CID
                "CEXTEND_1": "",
                "CEXTEND_2": "",
                "CEXTEND_3": "",
                "CEXTEND_4": "",
                "CEXTEND_5": "",
                "CEXTEND_6": "",
                "CEXTEND_7": "",
                "CEXTEND_8": "",
                "CEXTEND_9": "",
                "CEXTEND_10": "",
                "CEXTEND_11": "",
                "CEXTEND_12": "",
                "CEXTEND_13": "",
                "CEXTEND_14": "",
                "CEXTEND_15": "",
                "CEXTEND_16": "",
                "CEXTEND_17": "",
                "CEXTEND_18": "",
                "CEXTEND_19": "",
                "CEXTEND_20": "",
                "CEXTEND_21": "",
                "CEXTEND_22": "",
                "CEXTEND_23": "",
                "CEXTEND_24": ""
              }
            },//弹窗数据
            showModal: false, //弹框显示与隐藏
            name: '',//搜索框
            tableSelectedData5:[],
            showEdit: false,//新增或编辑弹窗
            rules: {},
            checkboxValue:[] , //弹框选中值
            light:'' , //高亮行显示
            input:'', //弹窗输入框
            title:'', //弹窗标题
            isDisabled:false,
            typeValue:'',



            imageList:[], 
            dialogVisible:false,
            dialogImageUrl:'',

            type:[{
              value:1,
              label:'外箱'
            },
            {
              value:2,
              label:'内箱'
            }],
            pageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            }, //分页
            leftPageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            }, //分页
           rightPageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            }, //分页
            leftCustompageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            }, //分页
            rightCustompageParams: {
                currentPage: 1,
                pageSize: 10,
                totalResult: 0,
            }, //分页
            timer:null,
            workCenter:"",     
            leftvalue:[],           //transfer左侧数据
            rightvalue:[],  
            filterMethod(query, item) {
              return item.CUSTOMER_NAME.indexOf(query) > -1;
            }

        }
    },
    computed: {
        isCilent() {
          return getCookie("client") ? true : false;
        },
    },
   
    created() {
      
    },
    mounted() {
        this.GetAllDatas()
    },
    methods: {   
      // transfer 发生改变
      onChange(value, direction, movedKeys) {     //value就是当前值，direction是代表方向：right-右边；left-左边，movedKeys是代表发生移动的数据 key 数组
            if (direction === "right") {
                movedKeys.forEach((key) => {
                    let index = this.leftvalue.findIndex((item) => item === key);
                    this.leftvalue.splice(index, 1);
                });
                movedKeys.forEach((key) => {
                    this.rightvalue.push(key);
                });
            } else {
                movedKeys.forEach((key) => {
                    let index = this.rightvalue.findIndex((item) => item === key);
                    this.rightvalue.splice(index, 1);
                });
                    movedKeys.forEach((key) => {
                    this.leftvalue.push(key);
                });
            }
        },


        onChangeFile(file, fileList) {
          console.log(file,fileList,'file');
          
          fileList.forEach(item => {
            this.blobToDataURL(item.raw, base64Url => {
              this.imageList = [{
                  CIMAGE_CONTENT: base64Url,
                  CIMAGE_NAME: item.name,
                  isBase64: true
              }]
              console.log(this.imageList,'imgag');
              
            })

          })
      },

      handleRemove(file){
       this.imageList = []
      },

      
      handlePictureCardPreview(file) {
          this.dialogImageUrl = file.CIMAGE_CONTENT;
          this.dialogVisible = true;
      },
      blobToDataURL(blob, cb){
          let reader = new FileReader();
          reader.onload = function (evt) {
              let base64 = evt.target.result;
              cb(base64);
          };
          reader.readAsDataURL(blob);
      },

      // 获取右边客户数据
      GetSelectCustomerDatas(){
        let params = {
            packageId:this.deviceFrom.rule.CID,
            condition:'',
            pageIndex:this.rightCustompageParams.currentPage,
            pageSize:300
          }
        GetSelectCustomerDatas(params).then(res=>{
          if(res.code == 200 && res.data.Success){   
            this.rightCustompageParams.totalResult = res.data.TotalRows
            this.leftCustomData.push(...res.data.Datas)  
            this.leftCustomData = Array.from(new Set(this.leftCustomData))
            let arr = res.data.Datas.map(item=>{
              return item.CCUSTOMER_ID
            })   
            this.rightCustomData.push(...arr)
            this.rightCustomData = Array.from(new Set(this.rightCustomData))
          }
        })
      },
      // 获取左边客户数据
      GetCustomerDatas(){
          let params = {
            packageId:this.deviceFrom.rule.CID,
            condition:'',
            pageIndex:this.leftCustompageParams.currentPage,
            pageSize:500
        }
        GetCustomerDatas(params).then(res=>{
          if(res.code == 200 && res.data.Success){
            this.leftCustomData.push(...res.data.Datas) 
            this.leftCustomData = Array.from(new Set(this.leftCustomData))  
            this.leftCustompageParams.totalResult = res.data.TotalRows
          }else {
            
          }
        })  
      },
      close3(){
        this.showDeviceModal = false
        this.leftCustomData = []
        this.rightCustomData = []
      },
      // 取消
      cancel3(){
        this.showDeviceModal = false
        this.leftCustomData = []
        this.rightCustomData = []
      },
             // 待选搜索
      waitBtn(){
        this.GetItemDatas()
      },
          // 提交
     selSubmit(){
       this.isDisabled = true    
       let newArrAA=[]
       this.rightCustomData.forEach(item=>{
        var obj={}
        obj['CCUSTOMER_ID']= item
        obj['CPACKAGE_RULE_ID']=this.deviceFrom.rule.CID
        newArrAA.push(obj)
      })
     let data = newArrAA.concat(this.selectedData.map(item=>({
            CITEM_ID:item.CITEM_ID,
            CPACKAGE_RULE_ID:this.deviceFrom.rule.CID
        })))
       if(data.length === 0){
       data = [{
        CPACKAGE_RULE_ID:this.deviceFrom.rule.CID
       }]
       }
        Save(data).then(res=>{
          if(res.code==200 && res.data.Success){
            this.$message.success(res.data.Content)
            this.showDeviceModal = false
            this.isDisabled = false
            this.GetAllDatas()
          } else {
            this.$message.error(res.data.Content)
          }
          this.isDisabled = false
        })
        this.leftCustomData = []
        this.rightCustomData = []
      },
        //  右
        select_right(){   
        const records = this.$refs.table4.getCheckboxRecords()  //获取已选
        records.forEach(item => {
           let index = this.selectData.findIndex(i => i.CITEM_ID === item.CITEM_ID)
           this.tableSelectedData5 = this.filterData([...records,...this.selectedData])  
           this.selectData.splice(index, 1)       
        })       
       this.selectedData =this.filterData([...records,...this.selectedData])

      },
     // 左
     select_left(){  
       const records = this.$refs.table5.getCheckboxRecords()  
       records.forEach(item => {
           let index = this.selectedData.findIndex(i => i.CITEM_ID === item.CITEM_ID)
           let index2 = this.tableSelectedData5.findIndex(i => i.CITEM_ID === item.CITEM_ID)
           this.tableSelectedData5.splice(index2, 1)
           this.selectedData.splice(index, 1)
        })
        this.selectData.unshift(...records)  
        this.selectData=this.filterData([...records,...this.selectData])   
      },
            //
    filterData(data){ 
        let find = [];
     data.forEach((el) => {
        if (!!el.CITEM_ID) {
        if (!find.find((e) => e.CITEM_ID == el.CITEM_ID)) {
            find.push(el);
     }
      } else {
     find.push(el);
     }
      });
      return find
    },
    // 已选搜索
    selectedBtn(){
      console.log(this.tableSelectedData5);
      this.selectedData = this.tableSelectedData5.filter(item =>     
      item.CITEM_NO.includes(this.seleted))      
        // this.GetSelectItemDatas()
    },
  
    config(row){
      this.showDeviceModal = true
      this.deviceFrom = Object.assign({},row)  
      this.GetItemDatas()
      this.GetSelectItemDatas()
      this.GetCustomerDatas()
      this.GetSelectCustomerDatas()
    },
    // 获取待选
    GetItemDatas(){
        let params = {
            packageId: this.deviceFrom.rule.CID,
            condition:this.willSelect,
            pageIndex:this.leftPageParams.currentPage,
            pageSize:this.leftPageParams.pageSize
        }
        GetItemDatas(params).then(res=>{
            if(res.code == 200 && res.data.Success){
              this.selectData = res.data.Datas 
              this.leftPageParams.totalResult = res.data.TotalRows 
            }
        })
    }, 
    // 获取已选
    GetSelectItemDatas(){
        let params = {
            packageId: this.deviceFrom.rule.CID,
            condition:this.seleted,
            pageIndex:this.rightPageParams.currentPage,
            pageSize:this.rightPageParams.pageSize
        }
        GetSelectItemDatas(params).then(res=>{
            if(res.code == 200 && res.data.Success){
                this.selectedData = res.data.Datas
                this.rightPageParams.totalResult = res.data.TotalRows
            }
        }) 
    },
    //删除
    del(row) {
      this.$confirm('此操作将永久删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
            Delete(row).then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.$message({
            type: 'success',
            message:res.data.Content
          });
            this.GetAllDatas();
          } else {
            this.$message.error(res.data.Content)
          }
        });}).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
    },
    submitForm(){
      console.log(this.tableData1.rule.CRULE_NAME);
      if(this.tableData1.rule.CRULE_NAME == ''){
        this.$message.error('请输入名称')
        return
      }

        // 更新

        if (this.imageList.length > 0) {
           this.tableData1.ruleExt.CIMAGE_DATA = this.imageList[0].CIMAGE_CONTENT
        }else{
          this.tableData1.ruleExt.CIMAGE_DATA = ''
        }
        this.isDisabled = true
        if(this.tableData1.rule.CID){  
            this.tableData1.rule.CFAIL_RULE =this.tableData1.rule.CFAIL_RULE== '四舍五入' ? '0' : (this.tableData1.rule.CFAIL_RULE == '向下取整' ? '1' :this.tableData1.rule.CFAIL_RULE == '向上取整' ? '2' : this.tableData1.rule.CFAIL_RULE ), /*0四省五略1向下取整2向上取整*/ 
            Update(this.tableData1).then(res=>{
            if(res.code == 200 && res.data.Success){
                this.$message.success(res.data.Content || res.message.msg || '编辑成功')
                this.tableData1 = {}
                this.GetAllDatas()
            }else {
                this.$message.error(res.data.Content || res.message.msg || '编辑失败')
            }
              this.showModal = false
              
            this.isDisabled = false
        })
        }else {
            Add(this.tableData1).then(res=>{
            if(res.code == 200 && res.data.Success){
                this.$message.success(res.data.Content || res.message.msg || '新增成功')
                this.showModal = false
                this.isDisabled = false
                this.tableData1 = {}
                this.GetAllDatas()
            }else {
                this.$message.error(res.data.Content || res.message.msg || '新增失败')
                this.isDisabled = false
            }
           
        })
       
        }
    },
    cancel(){
        this.showModal = false
        this.tableData1 = {}
    },
    close(){
        this.showModal = false
        this.tableData1 = {
              "rule": {
                "CRULE_NAME": "",
                "CRULE_TYPE": 1,
                "CIS_MULTI_ITEM": "Y",
                "CIS_MULTI_ORDER": "Y",
                "CIS_MULTI_CYCLE": "Y",
                "CIS_MULTI_LOT": "Y",
                "CIS_MULTI_X": "Y",
                "CLEN": "1",
                "CWIDTH": "2",
                "CHEIGHT": "3",
                "CPKG_WEIGHT": "4",
                "CTOTAL_WEIGHT": "5",
                "CDEVIATION": "1",
                "CMAX_QTY": "6",
                "CMIN_QTY": "7",
                "CBOX_TYPE": "纸箱类型",
                "CFAIL_RULE": "0",
                "CREMARK": "备注"
              },
              "ruleExt": {
                "CPACKAGE_RULE_ID": 0,//rule CID
                "CEXTEND_1": "",
                "CEXTEND_2": "",
                "CEXTEND_3": "",
                "CEXTEND_4": "",
                "CEXTEND_5": "",
                "CEXTEND_6": "",
                "CEXTEND_7": "",
                "CEXTEND_8": "",
                "CEXTEND_9": "",
                "CEXTEND_10": "",
                "CEXTEND_11": "",
                "CEXTEND_12": "",
                "CEXTEND_13": "",
                "CEXTEND_14": "",
                "CEXTEND_15": "",
                "CEXTEND_16": "",
                "CEXTEND_17": "",
                "CEXTEND_18": "",
                "CEXTEND_19": "",
                "CEXTEND_20": "",
                "CEXTEND_21": "",
                "CEXTEND_22": "",
                "CEXTEND_23": "",
                "CEXTEND_24": ""
              }
            }//弹窗数据
        },
        //获取列表 
        GetAllDatas() {
            let params = {
                type:'0',
                condition: this.name,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize
            }
            GetAllDatas(params).then(res => {
                if(res.code == 200 && res.data.Success){
                    this.tableData = res.data.Datas;
                    this.pageParams.totalResult = res.data.TotalRows;
                    this.loading = false    
                }                   
            })
        },
        addMedicine(){
          this.showExcelModal = true
        },

        //查询
        onSubmit() {
            this.loading = true;
            this.pageParams.currentPage = 1
            this.GetAllDatas();
        },
        //重置
        reset() {
            this.workCenter = ''
            this.name = "";
            this.loading = true;
            this.GetAllDatas();
        },
        //新增
        addProject() {
          this.imageList = []
          this.tableData1 = {
              "rule": {
                "CRULE_NAME": "",
                "CRULE_TYPE": 1,
                "CIS_MULTI_ITEM": "Y",
                "CIS_MULTI_ORDER": "Y",
                "CIS_MULTI_CYCLE": "Y",
                "CIS_MULTI_LOT": "Y",
                "CIS_MULTI_X": "Y",
                "CLEN": "1",
                "CWIDTH": "2",
                "CHEIGHT": "3",
                "CPKG_WEIGHT": "4",
                "CTOTAL_WEIGHT": "5",
                "CDEVIATION": "1",
                "CMAX_QTY": "6",
                "CMIN_QTY": "7",
                "CBOX_TYPE": "纸箱类型",
                "CFAIL_RULE": "0",
                "CREMARK": "备注"
              },
              "ruleExt": {
                "CPACKAGE_RULE_ID": 0,//rule CID
                "CEXTEND_1": "",
                "CEXTEND_2": "",
                "CEXTEND_3": "",
                "CEXTEND_4": "",
                "CEXTEND_5": "",
                "CEXTEND_6": "",
                "CEXTEND_7": "",
                "CEXTEND_8": "",
                "CEXTEND_9": "",
                "CEXTEND_10": "",
                "CEXTEND_11": "",
                "CEXTEND_12": "",
                "CEXTEND_13": "",
                "CEXTEND_14": "",
                "CEXTEND_15": "",
                "CEXTEND_16": "",
                "CEXTEND_17": "",
                "CEXTEND_18": "",
                "CEXTEND_19": "",
                "CEXTEND_20": "",
                "CEXTEND_21": "",
                "CEXTEND_22": "",
                "CEXTEND_23": "",
                "CEXTEND_24": ""
              }
            }//弹窗数据
            this.title = '包装规则维护(新增)'
            this.showModal = true
        },
        //编辑
        edit(row){ 

            if(row.rule.CFAIL_RULE == 0){
              row.rule.CFAIL_RULE = '四舍五入'
            } else if (row.rule.CFAIL_RULE == 1){
              row.rule.CFAIL_RULE = '向下取整' 
            } else {
              row.rule.CFAIL_RULE = '向上取整'
            }
            if (row.ruleExt.CIMAGE_DATA) {
              this.imageList = [{
                CIMAGE_CONTENT:row.ruleExt.CIMAGE_DATA
              }]
            }else{
              this.imageList = []
            }
           
            row.ruleExt=row.ruleExt??{
                "CPACKAGE_RULE_ID": 0,//rule CID
                "CEXTEND_1": "",
                "CEXTEND_2": "",
                "CEXTEND_3": "",
                "CEXTEND_4": "",
                "CEXTEND_5": "",
                "CEXTEND_6": "",
                "CEXTEND_7": "",
                "CEXTEND_8": "",
                "CEXTEND_9": "",
                "CEXTEND_10": "",
                "CEXTEND_11": "",
                "CEXTEND_12": "",
                "CEXTEND_13": "",
                "CEXTEND_14": "",
                "CEXTEND_15": "",
                "CEXTEND_16": "",
                "CEXTEND_17": "",
                "CEXTEND_18": "",
                "CEXTEND_19": "",
                "CEXTEND_20": "",
                "CEXTEND_21": "",
                "CEXTEND_22": "",
                "CEXTEND_23": "",
                "CEXTEND_24": ""
              }

            this.title = '包装规则维护(编辑)'
            this.tableData1 = Object.assign({},row)
            this.showModal = true
        },      
     //  分页
      pageChange(val) {
        this.loading = true;
        this.pageParams.currentPage = val.currentPage;
        this.pageParams.pageSize = val.pageSize;
        this.GetAllDatas();
      },
      leftPageChange(val){
        this.leftPageParams.currentPage = val.currentPage;
        this.leftPageParams.pageSize = val.pageSize;
        this.GetItemDatas()
      },
      rightPageChange(val){
        this.rightPageParams.currentPage = val.currentPage;
        this.rightPageParams.pageSize = val.pageSize;
        this.GetSelectItemDatas()
      },
      leftCustompageChange(val){
        this.leftCustompageParams.currentPage = val.currentPage;
        this.leftCustompageParams.pageSize = val.pageSize;
        this.GetCustomerDatas()
      },
      rightCustompageChange(val){
        this.rightCustompageParams.currentPage = val.currentPage;
        this.rightCustompageParams.pageSize = val.pageSize;
        this.GetSelectCustomerDatas()
      }

    }
}
</script>
<style lang="scss" >
.packageRule {
    .midBtn{
      display:flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      margin: 0 10px;
      width:100px;
      .btn_right {
        margin-bottom: 13px;
        margin-left: 9px;
      }
    }
  .tempName {
    width: 100%;
    height: 30px;
    border-radius: 5px;
    line-height: 30px;
    background-color: #f4f4f5;
    padding-left: 5px;
    display: flex;
    align-items: center;
    padding-left: 10px;
  }


    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 115px);
         //用表格高度去撑起
  .vxe-table--body-wrapper {
    height: calc(100vh - 255px);
  }
  .vxe-table--render-default .vxe-body--column>.vxe-cell {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 3;
  }

    .el-tabs__nav {
        width: 100%;
    }
    .el-transfer-panel {
        border: 1px solid #EBEEF5;
        border-radius: 4px;
        overflow: hidden;
        background: #FFF;
        display: inline-block;
        vertical-align: middle;
        width: 428px !important;
        box-sizing: border-box;
        position: relative;
        height: 500px !important;
    }
    .vxe-body--column {
        cursor: move;
        font-size: 12px;
    }
    .el-transfer-panel__list.is-filterable {
        height: 364px !important;
        padding-top: 0;
    }
  }

</style>