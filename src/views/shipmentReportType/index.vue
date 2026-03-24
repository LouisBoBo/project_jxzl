<template>
	<div class="shipment-report-type">
		<el-card class="card-block" shadow="never">
			<el-form
				ref="queryFormRef"
				:inline="true"
				:model="queryForm"
				label-width="70px"
				size="small"
				class="query-form"
			>
            <el-form-item class="action-group">
                    <el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
					<el-button type="primary" icon="el-icon-search" @click="handleQuery">查询</el-button>
					
				</el-form-item>
				<el-form-item label="">
					<el-input
						v-model="queryForm.keyword"
						placeholder="输入名称搜索"
						clearable
					/>
				</el-form-item>
				<!-- <el-form-item label="状态">
					<el-select v-model="queryForm.status" placeholder="全部" clearable style="width: 140px">
						<el-option label="启用" :value="true" />
						<el-option label="停用" :value="false" />
					</el-select>
				</el-form-item> -->
				<el-form-item class="flex-spacer" />
				
			</el-form>
		</el-card>

		<el-card class="card-block" shadow="never">
			<el-table
				v-loading="loading"
				:data="tableData"
				border
				stripe
				size="small"
				highlight-current-row
			>
				<el-table-column type="index" label="序号" width="60" align="center" />
				<el-table-column prop="CTYPE_NAME" label="类型名称" min-width="160" show-overflow-tooltip />
				<el-table-column prop="CTYPE_CODE" label="类型编码" min-width="140" show-overflow-tooltip />
				<el-table-column prop="CTYPE_DESC" label="描述" min-width="200" show-overflow-tooltip />
				<!-- <el-table-column label="状态" width="120" align="center">
					<template #default="scope">
						<el-tag :type="scope.row.status ? 'success' : 'info'" disable-transitions>
							{{ scope.row.status ? '启用' : '停用' }}
						</el-tag>
					</template>
				</el-table-column> -->
				<!-- <el-table-column prop="updatedAt" label="更新时间" width="180" align="center" /> -->
				<el-table-column label="操作" width="180" align="center" fixed="right">
					<template #default="scope">
						<el-button type="text" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
						<!-- <el-button type="text" size="mini" @click="handleToggle(scope.row)">
							{{ scope.row.status ? '停用' : '启用' }}
						</el-button> -->
						<el-button type="text" size="mini" style="color: #f56c6c" @click="handleDelete(scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>

			<div class="pagination-wrapper">
				<el-pagination
					background
					layout="total, sizes, prev, pager, next, jumper"
					:total="pagination.total"
					:current-page="pagination.page"
					:page-size="pagination.size"
					:page-sizes="[10, 20, 50, 100]"
					@size-change="handleSizeChange"
					@current-change="handleCurrentChange"
				/>
			</div>
		</el-card>

		<el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="520px" :close-on-click-modal="false">
			<el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
				<el-form-item label="类型名称" prop="CTYPE_NAME">
					<el-input v-model="form.CTYPE_NAME" placeholder="请输入类型名称" maxlength="50" show-word-limit />
				</el-form-item>
				<el-form-item label="类型编码" prop="CTYPE_CODE">
					<el-input v-model="form.CTYPE_CODE" placeholder="请输入唯一编码" maxlength="30" show-word-limit />
				</el-form-item>
				<el-form-item label="描述">
					<el-input v-model="form.CTYPE_DESC" type="textarea" :rows="3" placeholder="请输入描述" maxlength="200" show-word-limit />
				</el-form-item>
				<!-- <el-form-item label="状态" prop="status">
					<el-switch v-model="form.status" active-text="启用" inactive-text="停用" />
				</el-form-item> -->
			</el-form>
			<span slot="footer" class="dialog-footer">
				<el-button @click="dialogVisible = false">取 消</el-button>
				<el-button type="primary" :loading="submitting" @click="submitForm">保 存</el-button>
			</span>
		</el-dialog>
	</div>
</template>

<script>
// 使用本地数组模拟接口数据，后续可替换为实际 API 调用
import dayjs from 'dayjs';
import { GetList, GetById, Add, Update, Delete } from './Api';

export default {
	name: 'ShipmentReportType',
	data() {
		return {
			loading: false,
			submitting: false,
			tableData: [],
			allData: [],
			queryForm: {
				keyword: '',
				status: null
			},
			pagination: {
				page: 1,
				size: 10,
				total: 0
			},
			dialogVisible: false,
			dialogTitle: '新增类型',
			form: this.getEmptyForm(),
			rules: {
				name: [
					{ required: true, message: '请输入类型名称', trigger: 'blur' },
					{ min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
				],
				code: [
					{ required: true, message: '请输入类型编码', trigger: 'blur' },
					{ min: 2, max: 30, message: '长度在 2 到 30 个字符', trigger: 'blur' }
				],
				status: [{ required: true, message: '请选择状态', trigger: 'change' }]
			}
		};
	},
	created() {
		//this.bootstrap();
        this.fetchList();
	},
	methods: {
		getEmptyForm() {
			return {
				CID: 0,
				CTYPE_CODE: '',
				CTYPE_NAME: '',
				CTYPE_DESC: '',
				updatedAt: ''
			};
		},
		bootstrap() {
			// 预置一些演示数据
			const now = dayjs();
			this.allData = [
				{
					id: 1,
					name: '常规出货报告',
					code: 'STD',
					description: '标准出货报告模板',
					status: true,
					updatedAt: now.subtract(2, 'day').format('YYYY-MM-DD HH:mm')
				},
				{
					id: 2,
					name: '加急出货报告',
					code: 'FAST',
					description: '加急订单专用报告模板',
					status: true,
					updatedAt: now.subtract(1, 'day').format('YYYY-MM-DD HH:mm')
				},
				{
					id: 3,
					name: '海外出货报告',
					code: 'OVERSEA',
					description: '海外客户出货报告模板',
					status: false,
					updatedAt: now.format('YYYY-MM-DD HH:mm')
				}
			];
			//this.pagination.total = this.allData.length;
			this.fetchList();
		},
		fetchList() {
			this.loading = true;
			window.setTimeout(() => {
				const { keyword, status } = this.queryForm;
				GetList(keyword, this.pagination.page, this.pagination.size).then(res => {
                    if (res.data.Success) {
                        this.tableData = res.data.Datas || [];
                        console.log('res.data.TotalRows', res.data.TotalRows);
                        this.pagination.total = Number(res.data.TotalRows);
                    } else {
                        this.$message.error(res.data.Content || '获取数据失败');
                        this.loading = false;
                    }
                });
				this.loading = false;
			}, 200);
		},
		handleQuery() {
			this.pagination.page = 1;
			this.fetchList();
		},
		resetQuery() {
			this.queryForm = { keyword: '', status: null };
			this.handleQuery();
		},
		handleSizeChange(size) {
			this.pagination.size = size;
			this.pagination.page = 1;
			this.fetchList();
		},
		handleCurrentChange(page) {
			this.pagination.page = page;
			this.fetchList();
		},
		handleAdd() {
			this.dialogTitle = '新增类型';
			this.form = this.getEmptyForm();
			this.dialogVisible = true;
			this.$nextTick(() => this.$refs.formRef && this.$refs.formRef.clearValidate());
		},
		handleEdit(row) {
			this.dialogTitle = '编辑类型';
			this.form = { ...row };
			this.dialogVisible = true;
			this.$nextTick(() => this.$refs.formRef && this.$refs.formRef.clearValidate());
		},
		handleToggle(row) {
			row.status = !row.status;
			row.updatedAt = dayjs().format('YYYY-MM-DD HH:mm');
			const idx = this.allData.findIndex(item => item.id === row.id);
			if (idx > -1) this.$set(this.allData, idx, { ...row });
			this.$message.success(row.status ? '已启用' : '已停用');
			this.fetchList();
		},
		handleDelete(row) {
			this.$confirm(`确认删除「${row.CTYPE_NAME}」?`, '提示', {
				confirmButtonText: '确 定',
				cancelButtonText: '取 消',
				type: 'warning'
			})
				.then(() => {
					
                    Delete(row.CID).then(res => {
                        if (res.data.Success){
                            this.$message.success('删除成功');
                        }else{
                            this.$message.error(res.data.Content || '删除失败');
                        }
                    });

					this.fetchList();
				})
				.catch(() => {});
		},
		submitForm() {
			this.$refs.formRef.validate(valid => {
				if (!valid) return;
				this.submitting = true;
				window.setTimeout(() => {
					const payload = { ...this.form };
					payload.updatedAt = dayjs().format('YYYY-MM-DD HH:mm');
					if (payload.CID) {

                        // 编辑
						Update(payload).then(res => {
                            if (res.data.Success){
                                this.$message.success('修改成功');
                            }else{
                                this.$message.error(res.data.Content || '修改失败');
                            }
                        });
					} else {

                        console.log('payload', payload);
                        // 新增
						Add(payload).then(res => {
                            if (res.data.Success){
                                this.$message.success('新增成功');
                            }else{
                                this.$message.error(res.data.Content || '新增失败');
                            }
                            
                        });
					}
					this.submitting = false;
					this.dialogVisible = false;
					this.handleQuery();
				}, 200);
			});
		},
		getNextId() {
			if (!this.allData.length) return 1;
			return Math.max(...this.allData.map(item => item.id)) + 1;
		}
	}
};
</script>

<style scoped>
.shipment-report-type {
	padding: 12px;
}
.card-block {
	margin-bottom: 6px;
}
.query-form {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	width: 100%;
}
.flex-spacer {
	flex: 1;
}
.action-group {
	margin-left: auto;
}
.shipment-report-type ::v-deep .el-table {
	height: calc(100vh - 350px);
}
.pagination-wrapper {
	margin-top: 12px;
	text-align: right;
}
</style>
