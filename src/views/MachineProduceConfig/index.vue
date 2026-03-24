<template>
    <div class="MachineProduceConfig">
        <div class="box-container1-mpc">
            <el-card class="box-card">
                <div style="position: relative;margin-bottom: 5px;">
                    <el-input style='width:220px' clearable placeholder="输入关键字进行筛选" size='small' v-model="condition"
                        @input="searchInfo" @keyup.enter.native="searchInfo">
                        <el-button slot="append" icon="el-icon-search" @click="searchInfo"></el-button>
                    </el-input>
                    <el-button icon="el-icon-s-unfold" type="primary" size="small" @click="unfold"
                        style="margin-left: 15px;position: absolute;right: 190px;bottom: 0px;">展开</el-button>
                    <el-button icon="el-icon-s-fold" type="primary" size="small" @click="fold"
                        style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">折叠</el-button>
                    <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAdd"
                        style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">新增</el-button>
                </div>
                <el-table :data="tableDataLeft" style="width: 100%" height="100hv" class="el-table-css-height-mpc"
                    default-expand-all :expand-row-keys="expandedRows" @expand-change="handleExpandChange" row-key="rootDevice">

                    <el-table-column type="expand">
                        <template slot-scope="props">
                            <el-table :data="props.row.subDevice" style="width: 100%; height: 100%;"
                                @row-click="selectDevice"
                                class="el-table-css-height-mpc">

                                <el-table-column type="index" prop="seq" label="序号" align="center"
                                    width="80px"></el-table-column>
                                <el-table-column prop="CDEVICE_NAME" label="设备名称" align="center"></el-table-column>
                                <el-table-column prop="operation" label="操作" align="center" width="180px">
                                    <template slot-scope="scope">
                                        <el-button size="small" type="primary"  icon="el-icon-setting" circle
                                            @click="handleConfig(scope.row)"></el-button>
                                        <el-button size="small" type="danger"  icon="el-icon-delete" circle
                                            @click="handleDelete(scope.$index, scope.row)"></el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </template>
                    </el-table-column>

                    <el-table-column prop="rootDevice" label="放板机编号" align="left"></el-table-column>

                </el-table>
            </el-card>
        </div>

        <div class="box-container2-mpc">
            <el-card class="box-card" style="overflow:auto">
                <el-tabs v-model="currentConfig" @tab-click="handleClick">
                    <el-tab-pane label="报警管控" name="alarm">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <!-- <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small'
                                v-model="condition" @input="" @keyup.enter.native="">
                                <el-button slot="append" icon="el-icon-search" @click=""></el-button>
                            </el-input> -->
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择设备 "
                                +
                                this.currentDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('ALARM', 'A')"
                                style="margin-left: 15px;position: absolute;right: 305px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('ALARM', 'D')"
                                style="margin-left: 15px;position: absolute;right: 190px;bottom: 0px;">全部取消</el-button>
                            <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddAlarm"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeleteAlarm"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button>
                        </div>
                        <el-table :data="tableDataRightAlarm" style="width: 100%" height="100hv" ref="alarmTable"
                            class="el-table-css-height-mpc-right">
                            <el-table-column type="selection">
                            </el-table-column>
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CALARM_NAME" label="报警名称" align="center"></el-table-column>
                            <el-table-column prop="CTAG_ID" label="测点编号" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => alarmCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                            <!-- <el-table-column prop="address" label="操作" align="center" fixed="right" width="80px">
                                <template slot-scope="scope">
                                    <el-button size="mini" type="danger"
                                        @click="handleDeleteAlarm(scope.$index, scope.row)">删除</el-button>
                                </template>
                            </el-table-column> -->
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="料号管控" name="itemNo">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <!-- <el-input style='width:320px' clearable placeholder="输入关键字进行筛选" size='small'
                                v-model="condition" @input="" @keyup.enter.native="">
                                <el-button slot="append" icon="el-icon-search" @click=""></el-button>
                            </el-input> -->
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择放板机编号 "
                                +
                                this.currentPullDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('ITEM', 'A')"
                                style="margin-left: 15px;position: absolute;right: 305px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('ITEM', 'D')"
                                style="margin-left: 15px;position: absolute;right: 190px;bottom: 0px;">全部取消</el-button>
                            <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddItem"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeleteItem"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button>
                        </div>
                        <el-table :data="tableDataRightItem" style="width: 100%" height="100hv" ref="itemTable"
                            class="el-table-css-height-mpc-right">
                            <el-table-column type="selection">
                            </el-table-column>
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CITEM_NO" label="料号名称" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => itemCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                            <!-- <el-table-column prop="operation" label="操作" align="center" width="80px">
                                <template slot-scope="scope">
                                    <el-button size="mini" type="danger"
                                        @click="handleDeleteItem(scope.$index, scope.row)">删除</el-button>
                                </template>
                            </el-table-column> -->
                        </el-table>
                    </el-tab-pane>

                    <el-tab-pane label="药水管控" name="potion">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择放板机编号 "
                                +
                                this.currentPullDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('POTION', 'A')"
                                style="margin-left: 15px;position: absolute;right: 305px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('POTION', 'D')"
                                style="margin-left: 15px;position: absolute;right: 190px;bottom: 0px;">全部取消</el-button>
                            <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddPotion"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeletePotion"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button>
                        </div>
                        <el-table :data="tableDataRightPotion" style="width: 100%" height="100hv" ref="potionTable"
                            class="el-table-css-height-mpc-right">
                            <el-table-column type="selection">
                            </el-table-column>
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CTEMPLATE_ITEM_NAME" label="化验项目名称" align="center"></el-table-column>
                            <el-table-column prop="CTEMPLATE_NAME" label="检验模板" align="center"></el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="(value) => potionCheckBoxChange(scope.row, value)"></el-checkbox>
                                </template>
                            </el-table-column>
                        </el-table>
                    </el-tab-pane>

                    <el-tab-pane label="运行时间管控" name="time">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择放板机编号 "
                                +
                                this.currentPullDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-finished" type="primary" size="small" @click="SetAllItemState('TIME', 'A')"
                                style="margin-left: 15px;position: absolute;right: 305px;bottom: 0px;">全部有效</el-button>
                            <el-button icon="el-icon-refresh-left" type="primary" size="small" @click="SetAllItemState('TIME', 'D')"
                                style="margin-left: 15px;position: absolute;right: 190px;bottom: 0px;">全部取消</el-button>
                            <el-button icon="el-icon-plus" type="primary" size="small" @click="handleAddTime"
                                style="margin-left: 15px;position: absolute;right: 100px;bottom: 0px;">新增</el-button>
                            <el-button icon="el-icon-delete" type="danger" size="small" @click="handleDeleteTime"
                                style="margin-left: 15px;position: absolute;right: 10px;bottom: 0px;">删除</el-button>
                        </div>
                        <el-table :data="tableDataRightTime" style="width: 100%" height="100hv" ref="timeTable"
                            class="el-table-css-height-mpc-right">
                            <el-table-column type="selection">
                            </el-table-column>
                            <el-table-column type="index" prop="seq" label="序号" align="center"
                                width="80px"></el-table-column>
                            <el-table-column prop="CFREQUENCY" label="生效频率" align="center" width="120px">
                                <template slot-scope="scope">
                                        <el-select v-model="scope.row.CFREQUENCY" size="mini"
                                        @change="TimeRangeChange(scope.row)">
                                            <el-option
                                                    v-for="item in freList"
                                                    :key="item"
                                                    :label="item"
                                                    :value="item">
                                            </el-option>
                                        </el-select>
                                </template>
                            </el-table-column>
                            <el-table-column prop="CSTART_TIME" label="停机开始时间" align="center">
                                <template slot-scope="scope">
                                        <el-time-picker size="mini" style="width:90%" v-model="scope.row.CSTART_TIME" format="HH:mm:ss" value-format="HH:mm:ss"
                                            :picker-options="{
                                                selectableRange: '00:00:00 - 23:59:59'
                                            }" @change="TimeRangeChange(scope.row)"></el-time-picker>
                                </template>
                            </el-table-column>
                            <el-table-column prop="CEND_TIME" label="停机结束时间" align="center">
                                <template slot-scope="scope">
                                        <el-time-picker size="mini" style="width:90%" v-model="scope.row.CEND_TIME" format="HH:mm:ss" value-format="HH:mm:ss"
                                            :picker-options="{
                                                selectableRange: '00:00:00 - 23:59:59'
                                            }" @change="TimeRangeChange(scope.row)"></el-time-picker>
                                </template>
                            </el-table-column>
                            <el-table-column prop="" label="是否有效" align="center">
                                <template slot-scope="scope">
                                        <el-checkbox v-model="scope.row.availble" @change="TimeRangeChange(scope.row)"></el-checkbox>
                                </template>
                            </el-table-column>
                        </el-table>

                    </el-tab-pane>

                    <el-tab-pane label="其它管控" name="other">
                        <div style="position: relative;margin-bottom: 5px;height: 32px;">
                            <el-tag v-if="this.currentDeviceId != 0" type="info" style="margin-left: 15px;">{{ "当前选择放板机编号 "
                                +
                                this.currentPullDeviceName
                            }}</el-tag>
                            <el-button icon="el-icon-check" type="success" size="small" @click="handleSave"
                                style="position: absolute;right: 10px;">保存</el-button>
                        </div>
                        <el-checkbox-group v-model="checkList">
                            <el-checkbox label="FIRST_CHECK">首件管控</el-checkbox>
                            <el-checkbox label="PRODUCELOG_CHECK">生产记录管控</el-checkbox>
                            <el-checkbox label="INSPECTION_CHECK">设备点检管控</el-checkbox>
                            <el-checkbox label="SCREEN_CHECK">是否已安装显示屏</el-checkbox>
                            <!-- <el-checkbox label="TIME_CHECK">放板机运行时间管控</el-checkbox> -->
                        </el-checkbox-group>

                        <el-divider></el-divider>

                        <!-- <div style="margin-top: 5px;" v-if="checkList.some(a => a == 'TIME_CHECK')">
                            <div style=" margin-right: 10px; display: inline">设备禁止运行时间</div>
                            <div style="display: inline">
                                <el-time-picker v-model="startTime" format="HH:mm:ss" value-format="HH:mm:ss"
                                    :picker-options="{
                                        selectableRange: '00:00:00 - 23:59:59'
                                    }"></el-time-picker>
                                -
                                <el-time-picker v-model="endTime" format="HH:mm:ss" value-format="HH:mm:ss"
                                    :picker-options="{
                                        selectableRange: '00:00:00 - 23:59:59'
                                    }"></el-time-picker>
                            </div>
                        </div> -->
                    </el-tab-pane>
                </el-tabs>
            </el-card>
        </div>

        <vxe-modal v-model="addModal" width="400" height="220" title="新增">
            <template #default>
                <el-form size="small" class="el_form" ref="addForm" :model="addForm" label-width="100px">
                    <el-form-item label="放板机编号" prop="parentDevice">
                        <!-- <el-input v-model="addForm.perantDevice" placeholder="请输入放板机编号" style="width: 100%;">
                        </el-input> -->
                        <el-select v-model="addForm.perantDevice" placeholder="请选择放板机编号" filterable style="width: 100%;">
                            <el-option v-for="item in PullList" :key="item" :label="item"
                                :value="item">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="设备编号" prop="selectWcID">
                        <el-select v-model="addForm.selectWcID" placeholder="请选择" filterable style="width: 100%;">
                            <el-option v-for="item in unSetList" :key="item.CDEVICE_ID" :label="item.CDEVICE_NAME"
                                :value="item.CDEVICE_ID">
                            </el-option>
                        </el-select>
                    </el-form-item>



                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAdd">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

        <!-- <vxe-modal v-model="addAlarm" width="500" height="170" title="新增报警配置">
            <template #default>
                <el-form size="small" class="el_form" ref="addAlarmForm" :model="addAlarmForm" label-width="80px">
                    <el-form-item label="报警测点" prop="selectAlarmTag">
                        <el-select v-model="addAlarmForm.selectAlarmTag" placeholder="请选择" filterable
                            style="width: 100%;">
                            <el-option v-for="item in alarmSelectList" :key="item.CTAG_ID" :label="item.CTAG_NAME"
                                :value="item.CTAG_ID">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAddAlarm">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal> -->

        <vxe-modal v-model="addItem" width="400" height="170" title="新增放行料号">
            <template #default>
                <el-form size="small" class="el_form" ref="addItemForm" :model="addItemForm" label-width="40px">
                    <el-form-item label="料号" prop="selectWcID">
                        <!-- <el-input readonly v-model="addItemForm.showItem">
                            <el-button slot="append" @click="getItem" icon="el-icon-search"></el-button>
                        </el-input> -->
                        <el-select v-model="addItemForm.selectItemId" placeholder="通过关键字查找" filterable clearable
                            style="width: 100%;" remote  :remote-method="searchItems" >
                            <el-option v-for="item in itemSelectList" :key="item.CID" :label="item.CITEM_NO"
                                :value="item.CID">
                            </el-option>
                        </el-select>
                    </el-form-item>

                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAddItem">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

        <vxe-modal v-model="addPotion" width="400" height="170" title="新增药水检验项目配置">
            <template #default>
                <el-form size="small" class="el_form" ref="addPotionForm" :model="addPotionForm" label-width="80px">
                    <el-form-item label="化验项目" prop="selectWcID">
                        <el-input readonly v-model="addPotionForm.showItem">
                            <el-button slot="append" @click="getPotion" icon="el-icon-search"></el-button>
                        </el-input>
                    </el-form-item>

                    <el-form-item style="text-align: right">
                        <el-button type="primary" @click="confirmAddPotion">确定</el-button>
                    </el-form-item>
                </el-form>
            </template>
        </vxe-modal>

        <vxe-modal v-model="showEdit" width="550" height="510" resize show-footer>
            <template #title>
                <span>料号查询</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="itemCondition"
                        placeholder="请输入关键词" @input="onSubmit" @keyup.enter.native="onSubmit" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="onSubmit"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTable2" align="center" show-overflow keep-source height="310" class="el-table-css-height-mpc-right"
                :row-config="{ isCurrent: true, isHover: true }" :column-config="{ resizable: true }"
                :data="itemSelectList">

                <el-table-column prop="CITEM_NO" label="料号" align="center"></el-table-column>
            </el-table>
            <vxe-pager background align="right" size="mini" style="margin-bottom: -10px;" @page-change="pageChange"
                :current-page.sync="pagObj.currentPage" :page-size.sync="pagObj.pageSize" :total="pagObj.totalResult"
                :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :layouts="[
                    'JumpNumber',
                    'Sizes',
                    'Total',
                ]">
            </vxe-pager>
            <template #footer>
                <el-button size="small" @click="showEdit = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirm">确定</el-button>
            </template>
        </vxe-modal>

        <vxe-modal v-model="showEditPotion" width="880" height="590" resize show-footer>
            <template #title>
                <span>选择化验项目</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #buttons>

                    <el-select v-model="potionSelect" size="small" placeholder="请选择工作中心" 
                    filterable style="width: 200px;" clearable @change="onSubmitPotion">
                        <el-option v-for="item in potionSelectList" :key="item" :label="item"
                                :value="item">
                            </el-option>
                    </el-select>
                </template>
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="itemCondition"
                        placeholder="请输入关键词" @input="onSubmitPotion" @keyup.enter.native="onSubmitPotion" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="onSubmitPotion"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTablePotion" style="width: 100%" height="400px"
                class="el-table-css-height-mpc-right"
                :data="potionItemSelectList">
                <el-table-column type="selection"></el-table-column>
                <el-table-column prop="CTEMPLATE_ITEM_NAME_EDIT" label="化验项目名称" align="center" width="160px"></el-table-column>
                <el-table-column prop="CTEMPLATE_NAME" label="模板名称" align="center" width="250px"></el-table-column>
                <el-table-column prop="CMEDICINE_TANK_NAME" label="药水缸" align="center" width="250px"></el-table-column>
                <el-table-column prop="CWC_NAME" label="工作中心" align="center"></el-table-column>
            </el-table>
            <vxe-pager background align="right" size="mini" style="margin-bottom: -10px;"
                @page-change="pageChangePotion" :current-page.sync="pagObj.currentPage"
                :page-size.sync="pagObj.pageSize" :total="pagObj.totalResult" :page-sizes="[
                    { label: `10条/页`, value: 10 },
                    { label: `20条/页`, value: 20 },
                    { label: `50条/页`, value: 50 },
                    { label: `100条/页`, value: 100 },
                    { label: `200条/页`, value: 200 },
                    { label: `500条/页`, value: 500 },
                ]" :layouts="[
                    'PrevJump',
                    'PrevPage',
                    'JumpNumber',
                    'NextPage',
                    'NextJump',
                    'Sizes',
                    'Total',
                ]">
            </vxe-pager>
            <template #footer>
                <el-button size="small" @click="showEditPotion = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirmPotion">确定</el-button>
            </template>
        </vxe-modal>

        <vxe-modal v-model="addAlarm" width="600" height="590" resize show-footer>
            <template #title>
                <span>选择报警测点</span>
            </template>
            <vxe-toolbar ref="xToolbar">
                <template #tools>
                    <!-- <span style="color: #333; font-size: 14px">关键词</span> -->
                    <el-input style="width: 300px; margin: 0 10px" size="small" v-model="alarmCondition"
                        placeholder="请输入关键词" @input="onSubmitAlarm" @keyup.enter.native="onSubmitAlarm" clearable>
                        <el-button slot="append" icon="el-icon-search" @click="onSubmitAlarm"></el-button>
                    </el-input>
                </template>
            </vxe-toolbar>
            <el-table ref="xTableAlarm" style="width: 100%" height="420px"
                class="el-table-css-height-mpc-right"
                :data="alarmSelectList">
                <el-table-column type="selection"></el-table-column>
                <el-table-column prop="CTAG_NAME" label="报警名称" align="center"></el-table-column>
                <el-table-column prop="CTAG_ID" label="测点编号" align="center"></el-table-column>
            </el-table>
            <template #footer>
                <el-button size="small" @click="addAlarm = false">取消</el-button>
                <el-button size="small" type="primary" @click="confirmAddAlarm">确定</el-button>
            </template>
        </vxe-modal>

    </div>
</template>

<script>
import { template } from "lodash";
import {
    GetSettingWc,
    GetUnSettingWc,
    AddDeviceSetting,
    DeleteDeviceSetting,
    GetLinkInfo,
    GetAlarmTagList,
    AddDeviceAlarmSetting,
    DeleteAlarmLink,
    GetItemList,
    AddDeviceItemSetting,
    DeleteItemLink,
    UpdateOtherConfigs,
    GetPotionItemList,
    AddDevicePotionItemSetting,
    DeletePotionItemLink,

    SetItemState,
    SetAllState,

    AddTimeRange,
    UpdateTimeRange,
    DeleteTimeRange
} from "./Api";

export default {
    name: 'MachineProduceConfig',
    data() {
        return {
            condition: '', // 搜索条件
            currentConfig: "alarm", // 当前标签页
            checkList: [], // 复选框选中值
            tableDataLeft: [], // 左侧表格数据
            tableDataRightAlarm: [], // 右侧报警管控表格数据
            tableDataRightItem: [],
            tableDataRightPotion:[],
            tableDataRightTime:[],

            addModal: false,
            unSetList: [],
            PullList:[],
            addForm: {
                selectWcID: "",
                perantDevice: ""
            },

            addAlarmForm: {
                selectAlarmTag: "",
                alarmName: ""
            },

            addItemForm: {
                selectItemId: "",
                showItem: ""
            },

            addPotionForm: {
                selectItemId: "",
                showItem: ""
            },

            currentDeviceId: 0,
            currentDeviceName: "",

            currentPullDeviceName: "",

            alarmSelectList: [],
            itemSelectList: [],
            potionItemSelectList: [],

            itemCondition: "",
            alarmCondition:"",
            potionSelect:"",
            potionSelectList:[],

            addAlarm: false,
            addItem: false,
            addPotion: false,

            pagObj: {
                currentPage: 1,
                pageSize: 50,
                totalResult: 0,
            },
            showEdit: false,

            showEditPotion: false,

            startTime: "",
            endTime: "",

            expandedRows:[],
            isAllExpanded: false,

            freList:["每天", "周一", "周二", "周三", "周四", "周五", "周六", "周日"]
        }
    },
    created() {
        this.GetWc()
    },
    mounted() {

    },
    methods: {
        GetWc() {
            GetSettingWc({ condition: this.condition }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataLeft = res.data.Datas
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },
        // 搜索方法
        searchInfo() {
            // 搜索逻辑
            this.GetWc()
        },

        // 标签切换
        handleClick(tab) {
            // 标签切换逻辑
        },

        // refreshList() {
        //     GetItemList({ deviceId: this.currentDeviceId, condition: this.addItemForm.selectItemId }).then(res => {
        //         if (res.code == 200 && res.data.Success) {
        //             this.itemSelectList = res.data.Datas
        //             this.addItem = true
        //         }
        //     })
        // },

        confirmAddItem() {
            AddDeviceItemSetting({
                deviceId: this.currentDeviceId,
                itemId: this.addItemForm.selectItemId
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addItem = false

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        confirmAddAlarm() {

            let target = this.$refs.xTableAlarm.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            AddDeviceAlarmSetting({
                deviceId: this.currentDeviceId,
                tagIds: target.map(i => i.CTAG_ID)
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addAlarm = false

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        fold(){
            this.expandedRows = []
            this.isAllExpanded = false
        },

        unfold(){
            this.expandedRows = this.tableDataLeft.map(item => item.rootDevice);
            this.isAllExpanded = true
        },

        handleExpandChange(row, expandedRows) {
          console.log('当前展开的行:', expandedRows);
          // 更新展开状态
          this.isAllExpanded = expandedRows.length === this.tableData.length;
        },

        alarmCheckBoxChange(row, value){
            SetItemState({
                "type" : "ALARM",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        itemCheckBoxChange(row, value){
            SetItemState({
                "type" : "ITEM",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        TimeRangeChange(row){

            if (row.CSTART_TIME > row.CEND_TIME){
                this.$message.warning("开始时间不能大于结束时间")
                return
            }

            UpdateTimeRange({
                "Id" : row.CID,
                "frequency" : row.CFREQUENCY,
                "state" : row.availble ? "A" :"D",
                "startTime" : row.CSTART_TIME,
                "endTime" : row.CEND_TIME
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        potionCheckBoxChange(row, value){
            SetItemState({
                "type" : "POTION",
                "Id" : row.CID,
                "state" : value ? "A" : "D"
            }).then(res => {
                if (res.code == 200 && res.data.Success) {

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        //提交确认
        confirmAdd() {
            AddDeviceSetting({
                deviceId: this.addForm.selectWcID,
                perantDevice: this.addForm.perantDevice
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addModal = false
                    this.GetWc()
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },



        //药水提交确认
        confirmAddPotion() {
            AddDevicePotionItemSetting({
                deviceId: this.currentDeviceId,
                itemId: this.addPotionForm.selectItemId
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.addPotion = false

                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        handleConfig(row) {
            this.currentDeviceId = row.CDEVICE_ID
            this.currentDeviceName = row.CDEVICE_NAME
            this.currentPullDeviceName = row.CPARENT_DEVICE

            GetLinkInfo({ deviceId: row.CDEVICE_ID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableDataRightAlarm = res.data.Datas.alarmLink
                    this.tableDataRightItem = res.data.Datas.itemLink
                    this.tableDataRightPotion = res.data.Datas.npItemLink

                    this.tableDataRightTime = res.data.Datas.timeRangeLink

                    this.checkList = res.data.Datas.configs

                    this.startTime = res.data.Datas.timeRange[0]
                    this.endTime = res.data.Datas.timeRange[1]
                }
            })
        },
        handleDelete(index, row) {
            // 删除逻辑
            this.$confirm(`将移除设备${row.CDEVICE_NAME}并清空关联信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteDeviceSetting({ deviceId: row.CDEVICE_ID }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.GetWc()
                        this.currentDeviceId = 0
                        this.currentDeviceName = ""
                        this.handleConfig({
                            CDEVICE_ID: 0,
                            CDEVICE_NAME: "",
                            CPARENT_DEVICE : ""
                        })
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },
        handleDeleteAlarm(index, row) {

            let target = this.$refs.alarmTable.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            // 删除逻辑
            this.$confirm(`将移除信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                let Ids = target.map(a => a.CID)
                DeleteAlarmLink(Ids).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        //this.currentWcId = 0
                        //this.conditionRight = ""
                        //this.GetLinkType()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },
        handleDeleteItem(index, row) {

            let target = this.$refs.itemTable.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            // 删除逻辑
            this.$confirm(`将移除信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                let Ids = target.map(a => a.CID)
                DeleteItemLink(Ids).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        //this.currentWcId = 0
                        //this.conditionRight = ""
                        //this.GetLinkType()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },

        handleDeletePotion(index, row) {
            let target = this.$refs.potionTable.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }
            // 删除逻辑
            this.$confirm(`将移除信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                let Ids = target.map(a => a.CID)
                DeletePotionItemLink(Ids).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },

        selectDevice(row, column, event) {
            this.handleConfig(row)
        },

        handleDeleteTime(index, row) {
            let target = this.$refs.timeTable.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }
            // 删除逻辑
            this.$confirm(`将移除信息，确定操作吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                let Ids = target.map(a => a.CID)
                DeleteTimeRange(Ids).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })

        },

        getItem() {
            this.itemCondition = ""
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: "",
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
            this.showEdit = true;


        },

        getPotion() {
            this.itemCondition = ""
            GetPotionItemList({
                deviceId: this.currentDeviceId,
                condition: "",
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.potionItemSelectList = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
            this.showEditPotion = true;


        },

        SetAllItemState(type, value){

            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            if (value == "A"){
                SetAllState({
                "type" : type,
                "deviceId" : this.currentDeviceId,
                "state" : value
            }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        //this.currentWcId = 0
                        //this.conditionRight = ""
                        //this.GetLinkType()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            }else{
                this.$confirm(`是否确定取消全部校验`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                SetAllState({
                "type" : type,
                "deviceId" : this.currentDeviceId,
                "state" : value
            }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.handleConfig({
                            CDEVICE_ID: this.currentDeviceId,
                            CDEVICE_NAME: this.currentDeviceName,
                            CPARENT_DEVICE : this.currentPullDeviceName
                        })
                        //this.currentWcId = 0
                        //this.conditionRight = ""
                        //this.GetLinkType()
                        this.$message.success(res.data.Content)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
            }
            
        },

        onSubmit() {
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: this.itemCondition,
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
        },

        onSubmitPotion() {
            GetPotionItemList({
                deviceId: this.currentDeviceId,
                condition: this.itemCondition,
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize,
                wcName: this.potionSelect
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.potionItemSelectList = res.data.Datas.all
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })
        },

        onSubmitAlarm() {
            GetAlarmTagList({
                deviceId: this.currentDeviceId,
                condition: this.alarmCondition,
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.alarmSelectList = res.data.Datas
                }
            })
        },

        confirm() {
            this.showEdit = false;
            let currentrow = this.$refs.xTable2.getCurrentRecord();
            this.addItemForm.selectItemId = currentrow.CID
            this.addItemForm.showItem = currentrow.CITEM_NO
        },

        confirmPotion() {
            
            let target = this.$refs.xTablePotion.selection
            if (target.length < 1) {
                this.$message.warning("请至少选择一条")
                return
            }

            AddDevicePotionItemSetting({
                deviceId: this.currentDeviceId,
                itemId: target.map(i => i.CID)
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })
                    this.showEditPotion = false;
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        pageChange() {
            this.onSubmit()
        },

        pageChangePotion() {
            this.onSubmitPotion()
        },

        // 以下为按钮点击事件（空实现）
        handleAdd() {
            this.unSetList = []
            this.PullList = []

            this.addForm = {
                selectWcID: "",
                perantDevice: ""
            }
            GetUnSettingWc().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.unSetList = res.data.Datas.unSetMachine
                    this.PullList = res.data.Datas.pullMachine
                }
            })

            this.addModal = true
        },           // 新增设备
        handleAddAlarm() {
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            this.addAlarmForm = {
                selectAlarmTag: "",
                alarmName: ""
            }

            this.alarmSelectList = []
            this.alarmCondition = ""
            GetAlarmTagList({ deviceId: this.currentDeviceId }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.alarmSelectList = res.data.Datas
                    
                    this.addAlarm = true
                }
            })
        },      // 新增报警
        handleAddItem() {
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            this.addItemForm = {
                selectItemId: "",
                showItem: ""
            }

            this.itemCondition = ""
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: "",
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                }
            })

            this.addItem = true
        },       // 新增料号

        handleAddTime(){
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            AddTimeRange({
                deviceId:this.currentDeviceId
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })

                    this.$message.success(res.data.Content)
                }else{
                    this.$message.warning(res.data.Content)
                }
            })
        },

        searchItems(query){
            GetItemList({
                deviceId: this.currentDeviceId,
                condition: query,
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.itemSelectList = res.data.Datas
                }
            })
        },

        handleAddPotion() {
            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            this.addPotionForm = {
                selectItemId: "",
                showItem: ""
            }

            this.potionItemSelectList = []
            this.potionSelectList = []
            this.itemCondition = ""
            this.potionSelect = ""
            GetPotionItemList({
                deviceId: this.currentDeviceId,
                condition: "",
                pageIndex: this.pagObj.currentPage,
                pageSize: this.pagObj.pageSize
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.potionItemSelectList = res.data.Datas.all
                    this.potionSelectList = res.data.Datas.wcList
                    this.pagObj.totalResult = res.data.TotalRows
                }
            })

            this.showEditPotion = true;
        },

        handleSave() {

            //console.log("开始时间", this.startTime)
            //console.log("结束时间", this.endTime)

            if (!this.currentDeviceId) {
                this.$message.warning("先选择一个设备进行配置")
                return
            }

            let data = {
                deviceId: this.currentDeviceId,
                configs: this.checkList,
                bTime: this.startTime,
                eTime: this.endTime
            }
            UpdateOtherConfigs(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.handleConfig({
                        CDEVICE_ID: this.currentDeviceId,
                        CDEVICE_NAME: this.currentDeviceName,
                        CPARENT_DEVICE : this.currentPullDeviceName
                    })
                    this.$message.success(res.data.Content)
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        }           // 保存配置
    }
}
</script>

<style>
.MachineProduceConfig {
    padding: 5px 10px 0px 10px;
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    height: calc(100vh - 150px);
    box-sizing: border-box;
}

.box-container1-mpc {
    width: 39%;
    font-size: 14px;
}

.box-container2-mpc {
    width: 60%;
}

.box-card {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 10px;
    height: 100%;
    position: relative;
}

.el-table-css-height-mpc {
    height: calc(100vh - 235px);
    overflow: visible;
}

.el-table-css-height-mpc-right {
    height: calc(100vh - 290px);
    overflow: visible;
}
</style>