<template>
    <div class="ToDoTaskAudit">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #tools>
                <el-select class="cursor-padding" v-model="status" size="small" clearable placeholder=""
                    style="width: 140px;" @change="onSubmit">
                    <template #prefix>
                        <div>
                            <span>任务状态</span>
                        </div>
                    </template>
                    <el-option v-for="item in statusList" :label="item" :value="item"></el-option>
                </el-select>
                <el-input class="cursor-padding" style="width: 180px; margin: 0 10px" size="small" v-model="keywords"
                    clearable placeholder="" @keyup.enter.native="onSubmit">
                    <template #prefix>
                        <div>
                            <span>关键字词</span>
                        </div>
                    </template>
                </el-input>
                <el-date-picker v-model="startTime" size="small" style="width: 185px;" placeholder="日期和时间选择"
                    format="yyyy-MM-dd HH:mm:ss" type="datetime"></el-date-picker>
                &nbsp;-&nbsp;
                <el-date-picker v-model="endTime" size="small" style="width: 185px;" placeholder="日期和时间选择"
                    format="yyyy-MM-dd HH:mm:ss" type="datetime"></el-date-picker>
                &nbsp;&nbsp;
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
            <vxe-column field="CAUDITOR" title="审核人" width="100" align="center" fixed="right" />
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
            <vxe-column field="operator" title="操作" width="120" align="center" fixed="right">
                <template #default="{ row }">
                    <el-button v-if="row.CTASK_STATUS == '待审核'" size="mini" icon="el-icon-check" type="primary"
                        @click="() => AuditDia(row)">审核</el-button>
                    <el-button v-else size="mini" icon="el-icon-tickets" type="primary"
                        @click="() => ReadDia(row)">查看</el-button>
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

        <!-- 确认弹窗 -->
        <vxe-modal v-model="showEdit" width="920" height="auto" show-footer>
            <template #title>
                <span>{{ title }}</span>
            </template>
            <template #default>
                <div class="m4-form-task">
                    <div class="form-content-left">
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
                                <el-input type="textarea" v-model="form.taskDetail" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="form.assignResult == 'Y' ? 0 : 12" label="是否指派">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="form.assignResult" label="Y" disabled>指派</el-radio>
                                    <el-radio v-model="form.assignResult" label="N" disabled>不指派</el-radio>
                                </div>

                            </el-descriptions-item>

                            <el-descriptions-item v-if="form.assignResult == 'Y'"
                                :span="form.assignResult == 'Y' ? 12 : 0" label="指派人">
                                <el-select v-model="form.assignMen" size="mini" filterable readonly style="width: 100%">
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="form.assignResult == 'Y'" :span="12" label="指派说明">
                                <el-input type="textarea" v-model="form.assignComment" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="完成情况">
                                <el-input type="textarea" v-model="form.evidence" :rows="3" autosize
                                    readonly></el-input>
                                <!-- <el-button size="mini" type="primary" style="margin-top: 5px;"
                                    @click="DownLoad(form.id)">下载附件</el-button>
                                <span class="el-upload__tip">&emsp;{{ form.fileName }}</span> -->
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="附件说明">
                                <el-table :data="form.files" border style="width: 100%" row-key="id" size="mini">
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
                                <el-input type="textarea" v-model="form.remark" :rows="3" autosize readonly></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="审核">
                                <span>[审核结果]&emsp;</span>
                                <el-radio v-model="form.auditResult" label="OK">通过</el-radio>
                                <el-radio v-model="form.auditResult" label="NG">不通过</el-radio>
                                <el-input type="textarea" v-model="form.auditOpinion" :rows="3" autosize
                                    style="margin-top: 5px;"></el-input>
                            </el-descriptions-item>
                        </el-descriptions>
                    </div>
                    <div class="form-content-right" style="margin-left: 10px;">
                        <el-steps direction="vertical" :active="-1" :space="60">
                            <el-step v-for="(item, index) in records" :key="index" status="process"
                                :title="item.COPERATION_TYPE">
                                <template #description>
                                    <div style="white-space: pre-line;">
                                        {{ item.COPINION }}
                                    </div>
                                </template>
                            </el-step>
                        </el-steps>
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
                                <el-input type="textarea" v-model="ReadForm.taskDetail" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="ReadForm.assignResult == 'Y' ? 0 : 12" label="是否指派">
                                <div style="height: 28px; display: flex; align-items: center;">
                                    <el-radio v-model="ReadForm.assignResult" label="Y" disabled>指派</el-radio>
                                    <el-radio v-model="ReadForm.assignResult" label="N" disabled>不指派</el-radio>
                                </div>

                            </el-descriptions-item>

                            <el-descriptions-item v-if="ReadForm.assignResult == 'Y'"
                                :span="ReadForm.assignResult == 'Y' ? 12 : 0" label="指派人">
                                <el-select v-model="ReadForm.assignMen" size="mini" filterable readonly
                                    style="width: 100%">
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item v-if="ReadForm.assignResult == 'Y'" :span="12" label="指派说明">
                                <el-input type="textarea" v-model="ReadForm.assignComment" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="完成情况">
                                <el-input type="textarea" v-model="ReadForm.evidence" :rows="3" autosize
                                    readonly></el-input>
                                <el-button size="mini" type="primary" style="margin-top: 5px;"
                                    @click="DownLoad(ReadForm.id)">下载附件</el-button>
                                <span class="el-upload__tip">&emsp;{{ ReadForm.fileName }}</span>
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
                                <el-input type="textarea" v-model="ReadForm.remark" :rows="3" autosize
                                    readonly></el-input>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="审核">
                                <span>[审核结果]&emsp;</span>
                                <el-radio v-model="ReadForm.auditResult" label="OK" disabled>通过</el-radio>
                                <el-radio v-model="ReadForm.auditResult" label="NG" disabled>不通过</el-radio>
                                <el-input type="textarea" v-model="ReadForm.auditOpinion" :rows="3" autosize
                                    style="margin-top: 5px;" readonly></el-input>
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
import { getAll, CommitTask, AuditTask, DownLoadFile, GetOperationRecord, GetFileName, GetFileList, DownLoadFileById } from "./Api";
import moment from 'moment'
import debounce from 'lodash/debounce';
import dayjs from "dayjs";
import { getLocalStorageStore } from "@/util/setStore";

export default {
    name: 'ToDoTaskAudit',
    data() {
        return {
            loading: true,
            tableData: [],
            keywords: '',
            showEdit: false,
            showCommit: false,
            modelStyle: {
                'min-width': '200px',
                'word-break': 'break-all'
            },

            startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),

            pageParams: {
                currentPage: 1,
                pageSize: 20,
                totalResult: 0,
            },
            form: {
                currentDate: ""
            },
            title: '',
            departmentOptions: [],
            responseOptions: [],
            auditOptions: [],
            commitForm: {
                evidence: "",
                File: "",
                filebase64: "",
            },

            records: [],

            showRead: false,
            ReadForm: {

            },

            status: "待审核",
            statusList: [
                "待审核", "待处理", "处理中", "已完成", "已关闭"
            ]
        }
    },
    created() {
        this.getAll()
    },
    methods: {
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

        // 文件处理
        handleBeforeFileChange(file) {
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
            GetUserList({
                departmentId: value
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.responseOptions = res.data.Datas
                } else {
                    this.$message.error(res.data.Content || '获取部门下拉框失败')
                }
            })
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
            GetUserList(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.responseOptions = res.data.Datas || []
                } else {
                    this.$message.error(res.data.Content || '获取用户下拉框失败')
                }
            })
        }, 300),

        // 获取审核人列表
        GetAutOptListFn: debounce(function (val) {
            let data = {
                condition: val
            }
            GetUserList(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.auditOptions = res.data.Datas || []
                } else {
                    this.$message.error(res.data.Content || '获取用户下拉框失败')
                }
            })
        }, 300),

        // 确认弹窗
        AuditDia(row) {

            GetOperationRecord({ taskId: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.records = res.data.Datas;
                }
            });

            GetFileList({ taskId: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    // 需要根据实际需求实现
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
                        evidence: row.CEVIDENCE,
                        auditResult: "",
                        auditOpinion: "",
                        files: res.data.Datas,

                        assignResult: row.CASSIGN_USER ? "Y" : "N",
                        assignMen: row.CASSIGN_USER,
                        assignComment: row.CASSIGN_COMMENTS
                    }
                    this.showEdit = true
                    this.title = "审核"
                } else {
                    this.$message.error(res.data.Content)
                }
            })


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
                evidence: "",
                File: "",
                filebase64: "",
            }
            this.showCommit = true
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

        // 查看弹窗（需要实现）
        ReadDia(row) {
            // 需要根据实际需求实现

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
                        auditResult: row.CAUDIT_STATUS == '通过' ? "OK" : (row.CAUDIT_STATUS == '未通过' ? "NG" : ""),
                        auditOpinion: row.CAUDIT_COMMENTS,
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

            if (!this.form.executeDate) {
                this.$message.warning("请先选择预计完成日期")
                return
            }

            if (!this.form.auditMen) {
                this.$message.warning("请先选择审核人")
                return
            }

            if (!this.form.taskDetail) {
                this.$message.warning("请先填写任务详情")
                return
            }

            if (!this.form.auditResult) {
                this.$message.warning("请先选择审核结果")
                return
            }

            if (!this.form.auditOpinion) {
                this.$message.warning("请先填写审核意见")
                return
            }

            let data = {
                id: this.form.id,
                user: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "",
                auditResult: this.form.auditResult,
                auditOpinion: this.form.auditOpinion
            }

            this.$confirm(`确定提交吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                AuditTask(data).then(res => {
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
                fileBase64: this.commitForm.filebase64,
                fileName: this.commitForm.File.name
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
                startTime: this.startTime,
                endTime: this.endTime,
                status: this.status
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
.ToDoTaskAudit {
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

    .m4-form-task {
        display: flex;

        .form-content-left {
            width: 75%;
        }

        .form-content-right {
            width: 24%;
        }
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