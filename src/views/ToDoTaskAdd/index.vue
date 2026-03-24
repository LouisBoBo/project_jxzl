<template>
    <div class="ToDoTaskAdd">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                <el-button type="primary" size="small" icon="el-icon-plus" @click="addProject">
                    新增
                </el-button>
            </template>
            <template #tools>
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
                <el-button type="primary" size="small" icon="el-icon-search" @click="onSubmit">
                    查询
                </el-button>
                <el-button type="info" @click="reset" size="small" icon="el-icon-refresh-right">
                    重置
                </el-button>
                <!-- <el-button size="small" icon="el-icon-upload" @click="exportAllDataEvent">
                    导出
                </el-button> -->
            </template>
        </vxe-toolbar>

        <vxe-table ref="xTable3" border align="center" show-overflow keep-source :loading="loading" resizable
            :data="tableData" :row-config="{ isHover: true, isCurrent: true }">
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

            <vxe-column field="CEVIDENCE" title="操作" width="190" align="center" fixed="right">
                <template #default="{ row }">
                    <!-- <el-button size="mini" type="primary" icon="el-icon-document-copy" @click="showRecord(row)">
                        查看
                    </el-button> -->
                    <el-button size="mini" type="primary" icon="el-icon-edit" @click="CommitDia(row)">
                        编辑
                    </el-button>
                    <el-button size="mini" type="danger" icon="el-icon-delete" @click="DeleteRow(row)">
                        删除
                    </el-button>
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

        <!-- 新增/编辑弹窗 -->
        <vxe-modal v-model="showEdit" width="700" height="auto" @close="close" show-footer>
            <template #title>
                <span>{{ title }}</span>
            </template>

            <template #default>
                <div class="m4-form">
                    <div class="form-content">
                        <el-descriptions :column="2" border size="small" :contentStyle="modelStyle" class="fixed-label">
                            <el-descriptions-item label="提出人">
                                <!-- <el-input v-model="form.reportor" readonly style="width: 100%" size="mini"></el-input> -->
                                <el-select v-model="form.reportor" size="mini" filterable @change="changeReportor"
                                    :filter-method="GetRepOptListFn" placeholder="请选择提出人" style="width: 100%">
                                    <el-option v-for="item in reporterList" :key="item.userName"
                                        :label="item.displayName" :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item label="提出日期">
                                <el-date-picker v-model="form.currentDate" type="date" size="mini" style="width: 100%"
                                    readonly></el-date-picker>
                            </el-descriptions-item>

                            <!-- <el-descriptions-item label="责任部门">
                <el-select
                  v-model="form.depId"
                  size="mini"
                  filterable
                  placeholder="请选择部门"
                  style="width: 100%"
                  @change="handleDepartmentChange"
                >
                  <el-option
                    v-for="item in departmentOptions"
                    :key="item.id"
                    :label="item.departmentPath"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-descriptions-item>

              <el-descriptions-item label="责任人">
                <el-select
                  v-model="form.resMen"
                  size="mini"
                  filterable
                  :filter-method="GetresOptListFn"
                  @focus="GetresOptListFn('')"
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in responseOptions"
                    :key="item.userName"
                    :label="item.displayName"
                    :value="item.userName"
                  ></el-option>
                </el-select>
              </el-descriptions-item> -->

                            <el-descriptions-item :span="12" label="责任归属">
                                <el-table :data="form.responseBelong" border stripe style="width: 100%" row-key="id">
                                    <!-- 责任部门列 -->
                                    <el-table-column label="责任部门" prop="department" width="224" align="center">
                                        <template slot-scope="scope">
                                            <el-select v-model="scope.row.department" size="mini"
                                                @change="(value) => handleDepartmentChange(value, scope.row)"
                                                placeholder="请选择部门" style="width: 100%">
                                                <el-option v-for="item in departmentOptions" :key="item.id"
                                                    :label="item.department" :value="item.id" />
                                            </el-select>
                                        </template>
                                    </el-table-column>

                                    <!-- 责任人列 -->
                                    <el-table-column label="责任人" prop="person" align="center">
                                        <template slot-scope="scope">
                                            <el-select v-model="scope.row.person" size="mini" filterable
                                                :filter-method="(value) => GetresOptListFn(value, scope.row)"
                                                @focus="() => GetresOptListFn('', scope.row)" placeholder="请选择"
                                                style="width: 100%">
                                                <el-option v-for="item in scope.row.responseOptions"
                                                    :key="item.userName" :label="item.displayName"
                                                    :value="item.userName"></el-option>
                                            </el-select>
                                        </template>
                                    </el-table-column>

                                    <!-- 操作列 -->
                                    <el-table-column label="操作" width="90" align="center">
                                        <template slot-scope="scope">
                                            <el-button type="info" size="mini" icon="el-icon-plus" circle plain
                                                @click="addRowAfter(scope.$index)" title="在下方新增一行" />

                                            <el-button type="info" size="mini" icon="el-icon-delete" circle plain
                                                @click="deleteRow(scope.$index)" title="删除当前行" />
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </el-descriptions-item>

                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="form.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%"></el-date-picker>
                            </el-descriptions-item>

                            <el-descriptions-item label="审核人">
                                <el-select v-model="form.auditMen" size="mini" filterable placeholder="请选择"
                                    style="width: 100%">
                                    <el-option v-for="item in auditOptions" :key="item.userName"
                                        :label="item.displayName" :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="form.taskDetail" :rows="3"></el-input>
                            </el-descriptions-item>

                            <el-descriptions-item :span="12" label="备注">
                                <el-input type="textarea" v-model="form.remark" :rows="3"></el-input>
                            </el-descriptions-item>
                        </el-descriptions>
                    </div>
                </div>
            </template>

            <template #footer>
                <div style="text-align: right; margin-right: 0px">
                    <el-button @click="close" size="mini">取消</el-button>
                    <el-button @click="submitForm" size="mini" type="primary">
                        提交
                    </el-button>
                </div>
            </template>
        </vxe-modal>


        <!-- 编辑弹窗 -->
        <vxe-modal v-model="showCommit" width="700" height="auto" show-footer>
            <template #title>
                <span>编辑任务详情</span>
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
                                    style="width: 100%">
                                    <el-option v-for="item in responseOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item label="预计完成日期">
                                <el-date-picker v-model="commitForm.executeDate" type="date" value-format="yyyy-MM-dd"
                                    size="mini" style="width: 100%"></el-date-picker>
                            </el-descriptions-item>
                            <el-descriptions-item label="审核人">
                                <el-select v-model="commitForm.auditMen" size="mini" filterable
                                    :filter-method="GetAutOptListFn" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in auditOptions" :label="item.displayName"
                                        :value="item.userName"></el-option>
                                </el-select>
                            </el-descriptions-item>
                            <el-descriptions-item :span="12" label="任务详情">
                                <el-input type="textarea" v-model="commitForm.taskDetail" :rows="3"></el-input>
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
                    <el-button @click="submitCommitForm" size="mini" type="primary">确认</el-button>
                </div>
            </template>
        </vxe-modal>

    </div>
</template>

<script>
import {
    getAll, GetLeafDepartment, GetUserList, EditTask, DeleteTask,
    AddTask, GetOperationRecord, GetAuditUserList
} from "./Api";
import moment from 'moment';
import debounce from 'lodash/debounce';
import dayjs from "dayjs";
import { getLocalStorageStore } from "@/util/setStore";

export default {
    name: 'ToDoTaskAdd',
    data() {
        return {
            loading: true,
            tableData: [],
            keywords: '',
            showEdit: false,
            showR: false,
            startTime: dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss"),
            endTime: dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss"),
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
                currentDate: "",
                reportor: "",
                depId: "",
                resMen: "",
                executeDate: "",
                auditMen: "",
                taskDetail: "",
                remark: ""
            },
            title: '',
            departmentOptions: [],
            responseOptions: [],
            auditOptions: [],
            records: [],


            reporterList: [],

            showCommit: false,
            commitForm: {},
        };
    },
    created() {
        this.getAll();
    },
    methods: {

        //编辑弹窗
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
            }

            GetUserList({
                departmentId: row.CRESPONSIBLE_DEPT_ID
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.responseOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取部门下拉框失败');
                }
            });

            GetAuditUserList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.auditOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取审核人列表失败');
                }
            });

            this.showCommit = true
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

        changeReportor(value) {

            //清空已填责任部门、人
            this.form.responseBelong = [{}]

            GetLeafDepartment({
                user: value
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.departmentOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取部门下拉框失败');
                }
            });
        },

        handleDepartmentChange(value, row) {
            this.$set(row, "person", "")

            GetUserList({
                departmentId: value
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$set(row, "responseOptions", res.data.Datas)
                    //row.responseOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取部门下拉框失败');
                }
            });
        },

        formatDateTime(dateString) {
            if (!dateString) return '--';
            return dayjs(dateString).format('YYYY-MM-DD');
        },

        GetresOptListFn: debounce(function (val, row) {

            if (!row.department) {
                this.$message.warning('请先选择部门');
                return
            }

            let data = {
                departmentId: row.department,
                condition: val
            };
            GetUserList(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$set(row, "responseOptions", res.data.Datas || [])
                } else {
                    this.$message.error(res.data.Content || '获取用户下拉框失败');
                }
            });
        }, 300),


        GetRepOptListFn: debounce(function (val) {
            let data = {
                condition: val
            };
            GetUserList(data).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.reporterList = res.data.Datas || [];
                } else {
                    this.$message.error(res.data.Content || '获取用户下拉框失败');
                }
            });
        }, 300),

        // 在当前行下方新增一行
        addRowAfter(index) {
            const newRow = {
                department: '',
                person: ''
            }
            this.form.responseBelong.splice(index + 1, 0, newRow)
        },

        // 删除当前行
        deleteRow(index) {
            if (this.form.responseBelong.length == 1) {
                return
            }
            this.form.responseBelong.splice(index, 1)
        },

        addProject() {
            this.form = {
                reportor: getLocalStorageStore("userInfo") ? getLocalStorageStore("userInfo").CUSER_NAME : "SYS",
                depId: "",
                resMen: "",
                executeDate: "",
                auditMen: "",
                taskDetail: "",
                remark: "",
                currentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
                responseBelong: [{}]
            };

            if (getLocalStorageStore("userInfo")) {
                this.reporterList = [{
                    userName: getLocalStorageStore("userInfo").CUSER_NAME,
                    displayName: getLocalStorageStore("userInfo").CDISPLAY_NAME
                }]
            }

            this.loadOptions(this.form.reportor);
            this.title = '新增待办事项';
            this.showEdit = true;
        },

        loadOptions(user) {
            GetLeafDepartment({
                user: user
            }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.departmentOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取部门下拉框失败');
                }
            });

            // GetUserList().then(res => {
            //     if (res.code == 200 && res.data.Success) {
            //         this.responseOptions = res.data.Datas;
            //     } else {
            //         this.$message.error(res.data.Content || '获取用户列表失败');
            //     }
            // });

            GetAuditUserList().then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.auditOptions = res.data.Datas;
                } else {
                    this.$message.error(res.data.Content || '获取审核人列表失败');
                }
            });
        },

        // 提交完成任务表单
        submitCommitForm() {
            if (!this.commitForm.resMen) {
                this.$message.warning("请先选择责任人")
                return
            }

            if (!this.commitForm.executeDate) {
                this.$message.warning("请先选择预计完成日期")
                return
            }

            if (!this.commitForm.auditMen) {
                this.$message.warning("请先选择审核人")
                return
            }

            if (!this.commitForm.taskDetail) {
                this.$message.warning("请先填写任务详情")
                return
            }

            let data = {
                Id: this.commitForm.id,
                ResponsiblePerson: this.commitForm.resMen,
                Auditor: this.commitForm.auditMen,
                PlanCompTime: this.commitForm.executeDate,
                TaskDescription: this.commitForm.taskDetail,
                Remarks: this.commitForm.remark
            }

            this.$confirm(`确定提交吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                EditTask(data).then(res => {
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

        DeleteRow(row) {
            this.$confirm(`确定删除吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                DeleteTask({
                    taskId: row.CID
                }).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.onSubmit()
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            })
        },

        submitForm() {
            const requiredFields = [
                { field: 'reportor', message: '提出人为空' },
                // { field: 'depId', message: '请先选择责任部门' },
                // { field: 'resMen', message: '请先选择责任人' },
                { field: 'executeDate', message: '请先选择预计完成日期' },
                { field: 'auditMen', message: '请先选择审核人' },
                { field: 'taskDetail', message: '请先填写任务详情' }
            ];

            for (const { field, message } of requiredFields) {
                if (!this.form[field]) {
                    this.$message.warning(message);
                    return;
                }
            }

            //校验责任表格
            if (this.form.responseBelong.length > 0) {
                if (this.form.responseBelong.some(a => !a.department)) {
                    this.$message.warning("请先选择责任部门");
                    return
                }
                if (this.form.responseBelong.some(a => !a.person)) {
                    this.$message.warning("请先选择责任人");
                    return
                }
            }

            let ResList = this.form.responseBelong.map(a => {
                return {
                    "resDepId": a.department,
                    "resUser": a.person
                }
            })

            const data = {
                "Reporter": this.form.reportor,
                //"ResponsibleDeptId": this.form.depId,     //作废
                "TaskDescription": this.form.taskDetail,
                //"ResponsiblePerson": this.form.resMen,
                "StartTime": this.form.currentDate,
                "Remarks": this.form.remark,
                "Auditor": this.form.auditMen,
                "PlanCompTime": this.form.executeDate,
                "ResList": ResList
            };

            this.$confirm(`确定提交吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(() => {
                AddTask(data).then(res => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content);
                        this.close();
                        this.onSubmit();
                    } else {
                        this.$message.error(res.data.Content);
                    }
                });
            });
        },

        getAll() {
            const params = {
                condition: this.keywords,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
                startTime: this.startTime,
                endTime: this.endTime
            };

            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.tableData = res.data.Datas;
                    this.pageParams.totalResult = res.data.TotalRows * 1;
                    this.loading = false;
                } else {
                    this.$message.error(res.data.Content);
                }
            });
        },

        showRecord(row) {
            GetOperationRecord({ taskId: row.CID }).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.records = res.data.Datas;
                    this.showR = true;
                }
            });
        },

        exportAllDataEvent() {
            const params = {
                condition: this.keywords,
                pageIndex: 1,
                pageSize: this.pageParams.totalResult,
            };

            getAll(params).then(res => {
                if (res.code == 200 && res.data.Success) {
                    this.$refs.xTable3.exportData({
                        filename: 'LDI参数预制',
                        type: 'xlsx',
                        isHeader: true,
                        isFooter: true,
                        data: res.data.Datas
                    });
                }
            });
        },

        onSubmit() {
            this.loading = true;
            this.pageParams.currentPage = 1;
            this.pageParams.pageSize = 20;
            this.getAll();
        },

        reset() {
            this.keywords = "";
            this.startTime = dayjs().startOf("date").subtract(30, 'days').format("YYYY-MM-DD HH:mm:ss");
            this.endTime = dayjs().endOf("date").format("YYYY-MM-DD HH:mm:ss");
            this.loading = true;
            this.pageParams.currentPage = 1;
            this.pageParams.pageSize = 20;
            this.getAll();
        },

        close() {
            this.showEdit = false;
        },

        pageChange(val) {
            this.loading = true;
            this.pageParams.currentPage = val.currentPage;
            this.pageParams.pageSize = val.pageSize;
            this.getAll();
        }
    }
};
</script>

<style lang="scss">
.ToDoTaskAdd {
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