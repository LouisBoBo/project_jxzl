<template>
    <div class="ToDoTaskEdit">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #tools>
                <el-input class="cursor-padding" style="width: 180px; margin: 0 10px" size="small"
                            v-model="keywords" clearable placeholder="" @keyup.enter.native="onSubmit">
                            <template #prefix>
                                <div>
                                    <span>关键字词</span>
                                </div>
                            </template>
                        </el-input>
                <!-- <vxe-input v-model="startTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                &nbsp;-&nbsp;
                <vxe-input v-model="endTime" placeholder="日期和时间选择" type="datetime" transfer></vxe-input>
                &nbsp;&nbsp; -->
                <el-button type="primary" size="small" icon="el-icon-search" @click="onSubmit">查询</el-button>
                <el-button type="info" @click="reset" size="small" icon="el-icon-refresh-right">
                    重置
                </el-button>
                <!-- <el-button size="small" icon="el-icon-upload" @click="exportAllDataEvent">导出</el-button> -->
            </template>
        </vxe-toolbar>

        <vxe-table ref="xTable3" border align="center" show-overflow keep-source :loading="loading" resizable
            :row-config="{ isHover: true, isCurrent: true }" :data="tableData">
            <vxe-column type="seq" width="60" title="序号" align="center" />
            <vxe-column field="CTASK_NO" title="任务编号" width="150" align="center" />
            <vxe-column field="CSTART_TIME" title="提出时间" width="180" align="center" />
            <vxe-column field="CTASK_DESCRIPTION" title="任务详情" width="350" align="left" header-align="center" />

            <vxe-column field="CREPORTER" title="提出人" width="100" align="center" />
            <vxe-column field="CRESPONSIBLE_DEPT" title="责任部门" width="120" />
            <vxe-column field="CRESPONSIBLE_PERSON" title="责任人" width="100" align="center" />
            <vxe-column field="CEXPECTED_FINISH_TIME" title="预计完成日期" width="130" align="center">
                <template #default="{ row }">
                    {{ formatDateTime(row.CEXPECTED_FINISH_TIME) }}
                </template>
            </vxe-column>
            <vxe-column field="CPLAN_FINISH_TIME" title="计划完成日期" width="130" align="center">
                <template #default="{ row }">
                    {{ formatDateTime(row.CPLAN_FINISH_TIME) }}
                </template>
            </vxe-column>

            <!-- <vxe-column field="CCHECK_TIME" title="确认时间" width="180" align="center" /> -->

            <vxe-column field="CASSIGN_USER" title="指派人" width="100" align="center" />
            <vxe-column field="CASSIGN_TIME" title="指派时间" width="180" align="center" />
            <vxe-column field="CASSIGN_COMMENTS" title="指派说明" width="150" align="center" />

            <vxe-column field="CEVIDENCE" title="完成情况" width="160" align="center" />
            <vxe-column field="CACTUAL_FINISH_TIME" title="实际完成时间" width="180" align="center" />
            <vxe-column field="CAUDITOR" title="审核人" width="100" align="center" />
            <vxe-column field="CAUDIT_STATUS" title="审核结果" width="100" align="center" />
            <vxe-column field="CAUDIT_TIME" title="审核时间" width="180" align="center" />
            <vxe-column field="CAUDIT_COMMENTS" title="审核意见" width="150" />
            <vxe-column field="CTASK_STATUS" title="任务状态" width="100" align="center" fixed="right">
                <template #default="{ row }">
                    <el-tag :type="convertType(row.CTASK_STATUS)" size="small">
                        {{ row.CTASK_STATUS }}
                    </el-tag>
                </template>
            </vxe-column>
            <vxe-column field="operator" title="操作" width="190" align="center" fixed="right">
                <template #default="{ row }">
                    <el-button v-if="row.CIS_CROSS_DEPT" size="mini" icon="el-icon-info" type="warning"
                        @click="() => CrossComfirmDia(row)">确认</el-button>
                    <el-button v-else-if="row.CTASK_STATUS == '待处理' || row.CTASK_STATUS == '处理中'" size="mini" icon="el-icon-finished" type="primary"
                        @click="() => CommitDia(row)">提交</el-button>
                    <el-button v-else="row.CTASK_STATUS == '待审核'" size="mini" icon="el-icon-tickets" type="primary"
                        @click="() => ReadDia(row)">查看</el-button>
                    <el-button size="mini" icon="el-icon-s-promotion" type="primary"
                        @click="() => ComfirmDia(row)">指派</el-button>
                </template>
            </vxe-column>
            <vxe-column field="CREMARKS" title="备注" width="150" />
        </vxe-table>

        <!-- 分页 -->
        <vxe-pager align="right" size="small" @page-change="pageChange" :current-page.sync="pageParams.currentPage"
            :page-sizes="[
                { label: `10条/页`, value: 10 },
                { label: `20条/页`, value: 20 },
                { label: `50条/页`, value: 50 },
                { label: `100条/页`, value: 100 },
                { label: `200条/页`, value: 200 },
                { label: `500条/页`, value: 500 },
                { label: `1000条/页`, value: 1000 },
            ]" :page-size.sync="pageParams.pageSize" :total="pageParams.totalResult" :layouts="[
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

        <!-- 跨部门任务确认弹窗 -->
        <vxe-modal v-model="showCrossComfirm" width="700" height="auto" show-footer>
            <template #title>
                <span>跨部门任务确认</span>
            </template>
            <template #default>
                <div class="m4-form">
                    <div class="form-content">
                        <el-descriptions :column="2" border size="small" :contentStyle="modelStyle" class="fixed-label">
                            <el-descriptions-item label="提出人">
                                <el-input v-model="crossForm.reportor" readonly style="width: 100%" size="mini"></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item label="发起日期">
                                <el-date-picker v-model="crossForm.currentDate" type="date" size="mini" style="width: 100%"
                                    readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任部门">
                                <el-select v-model="crossForm.depId" size="mini" filterable placeholder="请选择部门"
                                    style="width: 100%" @change="handleDepartmentChange" readonly>
                                    <el-option v-for="item in departmentOptions" :label="item.departmentPath"
                                        :value="item.id"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任人">
                                <el-select v-model="crossForm.resMen" size="mini" filterable :filter-method="GetresOptListFn"
                                    @focus="GetresOptListFn('')" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in responseOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="crossForm.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="审核人">
                                <el-select v-model="crossForm.auditMen" size="mini" filterable
                                    :filter-method="GetAutOptListFn" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in auditOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="crossForm.taskDetail" :rows="3" readonly></el-input>
                            </el-descriptions-item>


                            <el-descriptions-item :span="12" label="备注">
                                <el-input type="textarea" v-model="crossForm.remark" :rows="3"></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="是否接受">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="crossForm.submitResult" label="Y" @input="selectRadio">接受</el-radio>
                                    <el-radio v-model="crossForm.submitResult" label="N" @input="selectRadio">不接受</el-radio>
                                </div>

                            </el-descriptions-item>

                        </el-descriptions>
                    </div>
                </div>
            </template>
            <template #footer>
                <div style="text-align: right; margin-right: 0px">
                    <el-button @click="() => { showCrossComfirm = false }" size="mini">取消</el-button>
                    <el-button @click="submitCrossTask" size="mini" type="primary">确认</el-button>
                </div>
            </template>
        </vxe-modal>

        <!-- 指派弹窗 -->
        <vxe-modal v-model="showEdit" width="700" height="auto" show-footer>
            <template #title>
                <span>{{ title }}</span>
            </template>
            <template #default>
                <div class="m4-form">
                    <div class="form-content">
                        <el-descriptions :column="2" border size="small" :contentStyle="modelStyle" class="fixed-label">
                            <el-descriptions-item label="提出人">
                                <el-input v-model="form.reportor" readonly style="width: 100%" size="mini"></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item label="发起日期">
                                <el-date-picker v-model="form.currentDate" type="date" size="mini" style="width: 100%"
                                    readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任部门">
                                <el-select v-model="form.depId" size="mini" filterable placeholder="请选择部门"
                                    style="width: 100%" @change="handleDepartmentChange" readonly>
                                    <el-option v-for="item in departmentOptions" :label="item.departmentPath"
                                        :value="item.id"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任人">
                                <el-select v-model="form.resMen" size="mini" filterable :filter-method="GetresOptListFn"
                                    @focus="GetresOptListFn('')" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in responseOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="form.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="审核人">
                                <el-select v-model="form.auditMen" size="mini" filterable
                                    :filter-method="GetAutOptListFn" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in auditOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="form.taskDetail" :rows="3" readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="是否指派">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="form.assignResult" label="Y" @input="selectRadio">指派</el-radio>
                                    <el-radio v-model="form.assignResult" label="N" @input="selectRadio">不指派</el-radio>
                                </div>

                            </el-descriptions-item>

                            <el-descriptions-item v-if="form.assignResult == 'Y'"
                                label="指派人">
                                <el-select v-model="form.assignMen" size="mini" filterable
                                    :filter-method="GetAssOptListFn" @focus="GetAssOptListFn('')" placeholder="请选择"
                                    style="width: 100%">
                                    <el-option v-for="item in assignOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="form.assignResult == 'Y'"
                                label="计划完成日期">
                                <el-date-picker v-model="form.planDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%"></el-date-picker>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="form.assignResult == 'Y'" :span="12" label="指派说明">
                                <el-input type="textarea" v-model="form.assignComment" :rows="3"></el-input>
                            </el-descriptions-item>

                            <!-- <el-descriptions-item :span="12" label="备注">
                                <el-input type="textarea" v-model="form.remark" :rows="3"></el-input>
                            </el-descriptions-item> -->
                        </el-descriptions>
                    </div>
                </div>
            </template>
            <template #footer>
                <div style="text-align: right; margin-right: 0px">
                    <el-button @click="() => { showEdit = false }" size="mini">取消</el-button>
                    <el-button @click="submitForm" size="mini" type="primary">确认</el-button>
                </div>
            </template>
        </vxe-modal>

        <!-- 提交弹窗 -->
        <vxe-modal v-model="showCommit" width="700" height="auto" show-footer>
            <template #title>
                <span>提交任务结果</span>
            </template>
            <template #default>
                <div class="m4-form">
                    <div class="form-content">
                        <el-descriptions :column="2" border size="small" :contentStyle="modelStyle" class="fixed-label">
                            <el-descriptions-item label="提出人">
                                <el-input v-model="commitForm.reportor" readonly style="width: 100%"
                                    size="mini"></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item label="发起日期">
                                <el-date-picker v-model="commitForm.currentDate" type="date" size="mini"
                                    style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任部门">
                                <el-select v-model="commitForm.depId" size="mini" filterable placeholder="请选择部门"
                                    style="width: 100%" @change="handleDepartmentChange" readonly>
                                    <el-option v-for="item in departmentOptions" :label="item.departmentPath"
                                        :value="item.id"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任人">
                                <el-select v-model="commitForm.resMen" size="mini" filterable
                                    :filter-method="GetresOptListFn" @focus="GetresOptListFn('')" placeholder="请选择"
                                    style="width: 100%" readonly>
                                    <el-option v-for="item in responseOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="commitForm.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="审核人">
                                <el-select v-model="commitForm.auditMen" size="mini" filterable
                                    :filter-method="GetAutOptListFn" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in auditOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="commitForm.taskDetail" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="commitForm.assignResult == 'Y' ? 0 : 12" label="是否指派">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="commitForm.assignResult" label="Y" @input="selectRadio"
                                        disabled>指派</el-radio>
                                    <el-radio v-model="commitForm.assignResult" label="N" @input="selectRadio"
                                        disabled>不指派</el-radio>
                                </div>

                            </el-descriptions-item>

                            <el-descriptions-item v-if="commitForm.assignResult == 'Y'"
                                :span="commitForm.assignResult == 'Y' ? 12 : 0" label="指派人">
                                <el-select v-model="commitForm.assignMen" size="mini" filterable readonly
                                    style="width: 100%">
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="commitForm.assignResult == 'Y'" :span="12" label="指派说明">
                                <el-input type="textarea" v-model="commitForm.assignComment" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>


                            <el-descriptions-item :span="12" label="完成情况">
                                <el-input type="textarea" v-model="commitForm.evidence" :rows="3"></el-input>
                                <!-- <el-upload class="upload-demo" action="#" :auto-upload="false"
                                    :before-upload="beforeUpload" :on-change="handleBeforeFileChange" :limit="1"
                                    :file-list="commitForm.File ? [commitForm.File] : []"
                                    accept=".jpg,.jpeg,.png,.pdf,.xls,.xlsx,.rar,.zip" ref="uploadBefore" style="margin-top:5px">
                                    <el-button size="mini" type="primary">选择附件</el-button>
                                    <span slot="tip" class="el-upload__tip">&ensp;只能上传jpg/png/pdf/xls/xlsx/rar/zip文件</span>
                                </el-upload> -->
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="附件说明">
                                <el-table :data="commitForm.files" border style="width: 100%" row-key="id" size="mini">
                                    <!-- 文件名列 -->
                                    <el-table-column label="文件名" prop="fileName" align="center"></el-table-column>
                                    <el-table-column label="上传时间" prop="uploadTime" width="135"
                                        align="center"></el-table-column>
                                    <!-- 操作列 -->
                                    <el-table-column label="操作" width="90" align="center">
                                        <template slot-scope="scope">
                                            <el-button size="mini" icon="el-icon-download" circle plain
                                                @click="DownLoadOneFile(scope.row.id)" title="下载查看" />

                                            <el-button type="danger" size="mini" icon="el-icon-delete" circle plain
                                                @click="DeleteOneFile(scope.row.id)" title="删除文件" />
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </el-descriptions-item>

                            <el-descriptions-item label="计划完成日期">
                                <el-date-picker v-model="commitForm.planDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%"></el-date-picker>
                            </el-descriptions-item>

                            <el-descriptions-item label="相关操作">
                                <el-button @click="SaveCommitForm" size="mini" style="margin-left: 5px;" type="success" icon="el-icon-tickets">保存编辑</el-button>

                                <el-upload action="#" :auto-upload="true" :show-file-list="false"
                                    style="display: inline; margin-left: 10px;" :http-request="customUpload">
                                    <el-button @click="" size="mini" type="primary" icon="el-icon-folder-opened"
                                        title="文件大小不能超过12MB">上传附件</el-button>
                                </el-upload>

                                <!-- <el-button @click="" size="mini" type="primary" icon="el-icon-folder-opened"
                                    title="文件大小不能超过10MB">上传附件</el-button> -->
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="备注">
                                <el-input type="textarea" v-model="commitForm.remark" :rows="3"></el-input>
                            </el-descriptions-item>
                        </el-descriptions>
                    </div>
                </div>
            </template>
            <template #footer>
                <div style="text-align: right; margin-right: 0px">
                    <el-button @click="() => { showCommit = false }" size="mini">取消</el-button>
                    <el-button @click="submitCommitForm" size="mini" type="primary">提交结果</el-button>
                </div>
            </template>
        </vxe-modal>

        <!-- 查看弹窗 -->
        <vxe-modal v-model="showRead" width="700" height="auto" show-footer>
            <template #title>
                <span>查看提交结果</span>
            </template>
            <template #default>
                <div class="m4-form">
                    <div class="form-content">
                        <el-descriptions :column="2" border size="small" :contentStyle="modelStyle" class="fixed-label">
                            <el-descriptions-item label="提出人">
                                <el-input v-model="ReadForm.reportor" readonly style="width: 100%"
                                    size="mini"></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item label="发起日期">
                                <el-date-picker v-model="ReadForm.currentDate" type="date" size="mini"
                                    style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任部门">
                                <el-select v-model="ReadForm.depId" size="mini" filterable placeholder="请选择部门"
                                    style="width: 100%" @change="handleDepartmentChange" readonly>
                                    <el-option v-for="item in departmentOptions" :label="item.departmentPath"
                                        :value="item.id"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="责任人">
                                <el-select v-model="ReadForm.resMen" size="mini" filterable
                                    :filter-method="GetresOptListFn" @focus="GetresOptListFn('')" placeholder="请选择"
                                    style="width: 100%" readonly>
                                    <el-option v-for="item in responseOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="ReadForm.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%" readonly></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="审核人">
                                <el-select v-model="ReadForm.auditMen" size="mini" filterable
                                    :filter-method="GetAutOptListFn" placeholder="请选择" style="width: 100%" readonly>
                                    <el-option v-for="item in auditOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="ReadForm.taskDetail" :rows="2" readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="ReadForm.assignResult == 'Y' ? 0 : 12" label="是否指派">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="ReadForm.assignResult" label="Y" @input="selectRadio"
                                        disabled>指派</el-radio>
                                    <el-radio v-model="ReadForm.assignResult" label="N" @input="selectRadio"
                                        disabled>不指派</el-radio>
                                </div>

                            </el-descriptions-item>

                            <el-descriptions-item v-if="ReadForm.assignResult == 'Y'"
                                :span="ReadForm.assignResult == 'Y' ? 12 : 0" label="指派人">
                                <el-select v-model="ReadForm.assignMen" size="mini" filterable readonly
                                    style="width: 100%">
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="ReadForm.assignResult == 'Y'" :span="12" label="指派说明">
                                <el-input type="textarea" v-model="ReadForm.assignComment" :rows="3"
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="完成情况">
                                <el-input type="textarea" v-model="ReadForm.evidence" :rows="3" readonly></el-input>
                                <!-- <el-button size="mini" type="primary" style="margin-top: 5px;"
                                    @click="DownLoad(ReadForm.id)">下载附件</el-button>
                                <span class="el-upload__tip">&emsp;{{ ReadForm.fileName }}</span> -->
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="附件说明">
                                <el-table :data="ReadForm.files" border style="width: 100%" row-key="id" size="mini">
                                    <!-- 文件名列 -->
                                    <el-table-column label="文件名" prop="fileName" align="center"></el-table-column>
                                    <el-table-column label="上传时间" prop="uploadTime" width="135"
                                        align="center"></el-table-column>
                                    <!-- 操作列 -->
                                    <el-table-column label="操作" width="50" align="center">
                                        <template slot-scope="scope">
                                            <el-button size="mini" icon="el-icon-download" circle plain
                                                @click="DownLoadOneFile(scope.row.id)" title="下载查看" />
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="备注">
                                <el-input type="textarea" v-model="ReadForm.remark" :rows="2" readonly></el-input>
                            </el-descriptions-item>
                        </el-descriptions>
                    </div>
                </div>
            </template>
            <template #footer>
                <div style="text-align: right; margin-right: 0px">
                    <!-- <el-button @click="() => {showRead = false}" size="mini">取消</el-button> -->
                    <el-button @click="() => { showRead = false }" size="mini" type="primary">确认</el-button>
                </div>
            </template>
        </vxe-modal>
    </div>
</template>

<script>
import { getAll, CommitTask, ConfirmTask, DownLoadFile, GetFileName, GetUserList, 
    UpLoadFile, GetFileList, DownLoadFileById, DeleteFileById, EditCommitTask, ComfirmCrossTask } from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';
import dayjs from "dayjs";
import { getLocalStorageStore } from "@/util/setStore";

export default {
    name: 'ToDoTaskEdit',
    data() {
        return {
            loading: true,
            tableData: [],
            keywords: '',
            showEdit: false,
            showCommit: false,
            showCrossComfirm: false,
            modelStyle: {
                'min-width': '200px',
                'word-break': 'break-all'
            },
            pageParams: {
                currentPage: 1,
                pageSize: 20,
                totalResult: 0,
            },
            form: {
                currentDate: ""
            },

            startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

            title: '',
            departmentOptions: [],
            responseOptions: [],
            auditOptions: [],
            assignOptions: [],
            commitForm: {
                evidence: "",
                File: "",
                filebase64: "",
            },

            assignWidth: 12,

            showRead: false,
            ReadForm: {

            },

            crossForm:{},

            maxSize: 5 * 1024 * 1024 // 5MB
        }
    },
    created() {
        this.getAll()
    },
    methods: {

        // 保存编辑进度
        SaveCommitForm() {
            if (!this.commitForm.evidence) {
                this.$message.warning("请先填写完成情况")
                return
            }

            let data = {
                id: this.commitForm.id,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                evidence: this.commitForm.evidence,
                planCompDate: this.commitForm.planDate,
                remark: this.commitForm.remark
            }

            this.$confirm(`确定保存吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                EditCommitTask(data).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.showCommit = false
                        this.onSubmit()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
        },

        RefreshFileList(id) {
            GetFileList({
                taskId: id
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$set(this.commitForm, "files", res.data.Datas)
                }
            })


        },

        customUpload(file) {

            //console.log("原始", file.file)
            let maxSize = 1024 * 1024 * 12
            if (file.file.size > maxSize) {
                this.$message.warning("文件大小超过12MB限制")
                return
            }

            this.fileToBase64(file.file).then(base64 => {
                UpLoadFile({
                    taskId: this.commitForm.id,
                    fileBase64: base64,
                    fileName: file.file.name
                }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)

                        //刷新文件列表
                        this.RefreshFileList(this.commitForm.id)
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            }).catch(error => {
                console.error('转化时发生错误:', error);
            });




        },

        beforeUpload(file) {

            //   console.log("文件大小", file.size)


            //   return true;
        },

        convertType(status) {
            const typeMap = {
                "已关闭": "danger",
                "待处理": "warning",
                "处理中": "warning",
                "待审核": "",
                "已完成": "success"
            };
            return typeMap[status] || "";
        },

        // 文件处理
        handleBeforeFileChange(file) {

            // 检查文件大小
            // if (file.size > this.maxSize) {
            //     this.$message.warning(`文件 "${file.name}" 超过 5MB 限制!`);
            //     return 
            // }

            this.commitForm.File = file.raw;
            this.$nextTick(() => {
                if (this.commitForm.File) {
                    this.$message.success(`已选择文件: ${this.commitForm.File.name}`);
                }
            });

            this.fileToBase64(file.raw).then(res => {
                this.commitForm.filebase64 = res
            }).catch(error => {
                console.error('转化时发生错误:', error);
            });
        },

        // 部门变更处理
        handleDepartmentChange(value) {
            this.form.resMen = ""
            // GetUserList({
            //     departmentId: value
            // }).then(res => {
            //     if (res.code == 200 && res.data.Success) {
            //         this.responseOptions = res.data.Datas
            //     } else {
            //         this.$message.error(res.data.Content || '获取部门下拉框失败')
            //     }
            // })
        },

        // 格式化日期
        formatDateTime(dateString) {
            if (!dateString) return '--'
            return dayjs(dateString).format('YYYY-MM-DD')
        },

        // 获取责任人列表
        GetresOptListFn: debounce(function (val) {
            let data = {
                departmentId: this.form.depId,
                condition: val
            }
            // GetUserList(data).then(res => {
            //     if (res.code == 200 && res.data.Success) {
            //         this.responseOptions = res.data.Datas || []
            //     } else {
            //         this.$message.error(res.data.Content || '获取用户下拉框失败')
            //     }
            // })
        }, 300),

        // 获取审核人列表
        GetAutOptListFn: debounce(function (val) {
            let data = {
                condition: val
            }
            // GetUserList(data).then(res => {
            //     if (res.code == 200 && res.data.Success) {
            //         this.auditOptions = res.data.Datas || []
            //     } else {
            //         this.$message.error(res.data.Content || '获取用户下拉框失败')
            //     }
            // })
        }, 300),

        selectRadio(value) {
            //选择指派或不指派时
            if (value == "Y") {
                //指派
                this.assignWidth = 0
            } else {
                this.assignWidth = 12
            }


        },

        GetAssOptListFn: debounce(function (val) {
            let data = {
                department: this.form.depId,
                condition: val
            }
            GetUserList(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.assignOptions = res.data.Datas || []
                } else {
                    this.$message.error(res.data.Content || '获取用户下拉框失败')
                }
            })
        }, 300),

        // 指派弹窗
        ComfirmDia(row) {
            this.form = {
                reportor: row.CREPORTER,
                depId: row.CRESPONSIBLE_DEPT,
                resMen: row.CRESPONSIBLE_PERSON,
                executeDate: row.CEXPECTED_FINISH_TIME,
                auditMen: row.CAUDITOR,
                taskDetail: row.CTASK_DESCRIPTION,
                remark: row.CREMARKS,
                currentDate: row.CSTART_TIME,
                id: row.CID,
                assignResult: row.CASSIGN_USER ? "Y" : "N",
                assignMen: row.CASSIGN_USER,
                assignComment: row.CASSIGN_COMMENTS,

                planDate :row.CPLAN_FINISH_TIME,
            }

            this.assignWidth = 12

            this.showEdit = true
            this.title = "指派任务"
        },

        // 确认弹窗
        CrossComfirmDia(row) {
            this.crossForm = {
                reportor: row.CREPORTER,
                depId: row.CRESPONSIBLE_DEPT,
                resMen: row.CRESPONSIBLE_PERSON,
                executeDate: row.CEXPECTED_FINISH_TIME,
                auditMen: row.CAUDITOR,
                taskDetail: row.CTASK_DESCRIPTION,
                remark: row.CREMARKS,
                currentDate: row.CSTART_TIME,
                id: row.CID
            }

            this.showCrossComfirm = true
        },

        // 提交弹窗
        CommitDia(row) {
            this.commitForm = {
                reportor: row.CREPORTER,
                depId: row.CRESPONSIBLE_DEPT,
                resMen: row.CRESPONSIBLE_PERSON,
                executeDate: row.CEXPECTED_FINISH_TIME,
                auditMen: row.CAUDITOR,
                taskDetail: row.CTASK_DESCRIPTION,
                remark: row.CREMARKS,
                currentDate: row.CSTART_TIME,
                id: row.CID,
                evidence: row.CEVIDENCE,
                planDate :row.CPLAN_FINISH_TIME,
                File: "",
                filebase64: "",

                files: [],



                assignResult: row.CASSIGN_USER ? "Y" : "N",
                assignMen: row.CASSIGN_USER,
                assignComment: row.CASSIGN_COMMENTS
            }

            this.RefreshFileList(row.CID)

            this.showCommit = true
        },

        // 查看弹窗（需要实现）
        ReadDia(row) {
            GetFileList({ taskId: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    // 需要根据实际需求实现
                    this.ReadForm = {
                        reportor: row.CREPORTER,
                        depId: row.CRESPONSIBLE_DEPT,
                        resMen: row.CRESPONSIBLE_PERSON,
                        executeDate: row.CEXPECTED_FINISH_TIME,
                        auditMen: row.CAUDITOR,
                        taskDetail: row.CTASK_DESCRIPTION,
                        remark: row.CREMARKS,
                        currentDate: row.CSTART_TIME,
                        id: row.CID,
                        evidence: row.CEVIDENCE,
                        files: res.data.Datas,

                        assignResult: row.CASSIGN_USER ? "Y" : (row.CCHECK_TIME ? "N" : ""),
                        assignMen: row.CASSIGN_USER,
                        assignComment: row.CASSIGN_COMMENTS
                    }

                    this.showRead = true
                } else {
                    this.$message.error(res.data.Content)
                }
            })


        },

        DownLoadOneFile(id) {
            DownLoadFileById({
                fileId: id
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)

                    this.downloadBase64Auto(res.data.Datas.fileBase64, res.data.Datas.fileName,);

                } else {
                    this.$message.warning(res.data.Content)
                }
            })
        },

        DeleteOneFile(id) {

            this.$confirm(`确定删除已提交的附件吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteFileById({
                    fileId: id
                }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        //刷新文件列表
                        this.RefreshFileList(this.commitForm.id)
                    } else {
                        this.$message.warning(res.data.Content)
                    }
                })
            })


        },

        // 文件转Base64
        fileToBase64(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = function () {
                    resolve(this.result);
                };
                reader.onerror = function () {
                    reject(reader.error);
                };
                reader.readAsDataURL(file);
            });
        },

        submitCrossTask() {
            if (!this.crossForm.depId) {
                this.$message.warning("请先选择责任部门")
                return
            }

            if (!this.crossForm.resMen) {
                this.$message.warning("请先选择责任人")
                return
            }

            if (!this.crossForm.submitResult) {
                this.$message.warning("请先选择是否接受任务")
                return
            }

            let data = {
                id: this.crossForm.id,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                submitResult: this.crossForm.submitResult,
            }

            this.$confirm(`确定提交指派吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                ComfirmCrossTask(data).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.showCrossComfirm = false
                        this.onSubmit()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
        },

        // 提交确认表单
        submitForm() {
            if (!this.form.depId) {
                this.$message.warning("请先选择责任部门")
                return
            }

            if (!this.form.resMen) {
                this.$message.warning("请先选择责任人")
                return
            }

            if (!this.form.assignResult) {
                this.$message.warning("请先选择是否指派")
                return
            }

            if (this.form.assignResult == "Y" && !this.form.assignMen) {
                this.$message.warning("请先选择指派人")
                return
            }

            if (this.form.assignResult == "Y" && !this.form.assignComment) {
                this.$message.warning("请先填写指派说明")
                return
            }

            let data = {
                id: this.form.id,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                assignResult: this.form.assignResult,
                assignUser: this.form.assignMen,
                assignComment: this.form.assignComment,
                planDate: this.form.planDate
            }

            this.$confirm(`确定提交指派吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                ConfirmTask(data).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.showEdit = false
                        this.onSubmit()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
        },

        // 提交完成任务表单
        submitCommitForm() {
            if (!this.commitForm.evidence) {
                this.$message.warning("请先填写完成情况")
                return
            }

            let data = {
                id: this.commitForm.id,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                evidence: this.commitForm.evidence,
                //fileBase64: this.commitForm.filebase64,
                //fileName: this.commitForm.File.name,
                remark: this.commitForm.remark
            }

            this.$confirm(`确定提交吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                CommitTask(data).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.showCommit = false
                        this.onSubmit()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
        },

        // 获取列表数据
        getAll() {
            let params = {
                condition: this.keywords,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
                // startTime: this.startTime,
                // endTime: this.endTime
            }
            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableData = res.data.Datas
                    this.pageParams.totalResult = res.data.TotalRows * 1
                    this.loading = false
                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 根据扩展名自动检测MIME类型
        downloadBase64Auto(base64, filename) {
            const ext = filename.split('.').pop().toLowerCase();
            const mimeTypes = {
                png: 'image/png',
                jpg: 'image/jpeg',
                jpeg: 'image/jpeg',
                gif: 'image/gif',
                pdf: 'application/pdf',
                txt: 'text/plain',
                xls: 'application/vnd.ms-excel',
                xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                doc: 'application/msword',
                docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            };

            this.downloadBase64File(base64, filename, mimeTypes[ext] || 'application/octet-stream');
        },

        downloadBase64File(base64, filename, mimeType = 'application/octet-stream') {
            // 如果base64包含data URL前缀，先去掉
            const pureBase64 = base64.includes(',') ? base64.split(',')[1] : base64;

            const link = document.createElement('a');
            link.href = `data:${mimeType};base64,${pureBase64}`;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },

        DownLoad(id) {
            //console.log("任务ID", id)
            DownLoadFile({
                taskId: id
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)

                    this.downloadBase64Auto(res.data.Datas.fileBase64, res.data.Datas.fileName,);

                } else {
                    this.$message.error(res.data.Content)
                }
            })
        },

        // 导出数据
        exportAllDataEvent() {
            let params = {
                condition: this.keywords,
                pageIndex: 1,
                pageSize: this.pageParams.totalResult,
            }
            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$refs.xTable3.exportData({
                        filename: '任务列表',
                        type: 'xlsx',
                        isHeader: true,
                        isFooter: true,
                        data: res.data.Datas
                    })
                }
            })
        },

        // 查询
        onSubmit() {
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 20
            this.getAll()
        },

        // 重置
        reset() {
            this.startTime = dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss");
            this.endTime = dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss");
            this.keywords = "";
            this.loading = true;
            this.pageParams.currentPage = 1
            this.pageParams.pageSize = 20
            this.getAll()
        },

        // 分页变化
        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage
            this.pageParams.pageSize = val.pageSize
            this.getAll();
        },
    }
}
</script>

<style lang="scss">
.ToDoTaskEdit {
    padding: 5px 10px 0px 10px;
    background: #fff;
    height: calc(100vh - 130px);

    .cursor-padding .el-input__prefix {
        width: 70px;
        /* 设置prefix的宽度 */
        left: 0;
        /* 根据需要调整位置 */
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .vxe-table--body-wrapper {
        height: calc(100vh - 270px);
    }

    .el-form-item {
        margin: 0;
    }
}
</style>

<style scoped>
.fixed-label :deep(.el-descriptions-item__label) {
    width: 100px !important;
    min-width: 100px !important;
    max-width: 100px !important;
}
.cursor-padding ::v-deep .el-input__inner {
    /* 关键：增加左侧内边距，让光标向右移动 */
    padding-left: 70px !important;
    /* 120px = prefix宽度 + 额外间距 */
}
</style>