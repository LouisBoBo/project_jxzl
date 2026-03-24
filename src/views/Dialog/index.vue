<template>
	<div class="Dialog">
		<aside class="sidebar">
			<el-card class="pane-card left-card" shadow="never">
				<div class="search-card">
					<div class="search-box">
						<input
							ref="keywordInput"
							v-model="keyword"
							class="search-textarea"
							type="text"
							placeholder="输入关键词"
							@input="onSearch"
						/>
						<span class="search-icon" @click="onSearch">
							<i class="el-icon-search"></i>
						</span>
					</div>
					<el-button class="new-session-btn" type="primary" icon="el-icon-plus" @click="createSession">新增会话</el-button>
				</div>
				<div class="history-card">
					<div class="history-title">历史会话</div>
					<div class="history-list">
						<div
							v-for="item in historySessions"
							:key="item.id"
							:class="['history-item', { 'is-active': selectedSessionId === item.id }]"
							@click="handleHistoryClick(item)"
						>
							<div class="history-actions">
								<el-button
                                    v-if="editingSessionId === item.id"
									type="text"
									size="mini"
									icon="el-icon-finished"
									@click.stop="saveHistoryEdit(item)"
								>
								</el-button>

                                <el-button
                                    v-else
									type="text"
									size="mini"
									icon="el-icon-edit"
									@click.stop="toggleHistoryEdit(item)"
								>
								</el-button>

								<el-button
									type="text"
									size="mini"
									icon="el-icon-delete"
									@click.stop="deleteHistory(item.id)"
								>
								</el-button>
							</div>
							<div class="history-name" v-if="editingSessionId !== item.id">{{ item.name }}</div>
							<input
								v-else
								class="history-edit-input"
								v-model="editingName"
								@click.stop
								@keyup.enter="saveHistoryEdit(item)"
								@blur="saveHistoryEdit(item)"
							/>
							<div class="history-time">{{ item.time }}</div>
						</div>
					</div>
				</div>
			</el-card>
		</aside>
		<main class="content">
			<el-card class="pane-card right-card" shadow="never">
				<div class="chat-panel">
					<div class="chat-title-box">
						<div class="chat-title-text">{{ currentSessionTitle || '' }}</div>
					</div>
					<!-- <ChatPopStream
  ref="stream"
  endpoint="http://localhost:5159/api/AI/Conversation/SendMessageToDify"
  :query="{ conversationId: '5be88c5c-d361-4c41-bbf3-80feb16b2b74', message: '123' }"
  :typing-delay="24"
  :auto-start="false"
  @update="val => latest = val"
  @done="val => console.log('done', val)"
/> -->
					<div class="chat-list" ref="chatList">
							<div
								v-for="(msg, index) in messages"
								:key="index"
								class="chat-item"
								:class="msg.self ? 'is-self' : 'is-other'"
							>
								<div class="chat-stack" :class="msg.self ? 'align-end' : 'align-start'">
									<div class="chat-bubble">
										<!-- <div class="chat-sender">{{ msg.self ? '我' : msg.sender }}</div> -->
										<!-- <div class="chat-content">{{ msg.content }}</div> -->
										<!-- <markdown-it-vue :key="msg.index + 10000" :content="msg.content"></markdown-it-vue> -->
										 <!-- <mavon-editor
											:editorOptions = "{markdownIt: markdownItInstance}"
						      				:value="msg.content"
						      				:subfield="false"
						      				:defaultOpen="'preview'"
						      				:editable="false"
						      				:toolbarsFlag="false"
						      				:scrollStyle="true"
								      		:xssOptions="xssOptions"
								      	/ -->
										 <template v-if="!msg.self">
										 	<div v-if="msg.loading" class="chat-loading">
										 		<i class="el-icon-loading"></i>
										 		<span class="chat-loading__text">生成中...</span>
										 	</div>
										 	<ChatPop
										 		v-else
										 		:key="msg.renderKey || index"
										 		:content="msg.content"
										 		@ready="scrollChatToBottom"
										 	/>
										 </template>
										 <div v-else class="chat-content">{{ msg.content }}</div>

									</div>
									<div class="chat-time">{{ msg.time }}</div>
								</div>
							</div>
						</div>
					<div class="chat-input-area">
						<textarea
							ref="chatInput"
							v-model="chatText"
							class="chat-textarea"
							rows="1"
							placeholder="输入消息，Enter 发送，Shift+Enter 换行"
							@input="autoResizeChat"
							@keydown="handleChatEnter"
						></textarea>
						<div class="chat-actions">
							<div class="left-actions">
								<el-upload
									class="upload-inline"
									action="#"
									:show-file-list="false"
									:auto-upload="false"
									:file-list="fileList"
									:http-request="dummyRequest"
									:on-change="handleFileChange"
									:on-remove="handleFileRemove"
                                    :limit="1"
								>
									<el-button size="medium" icon="el-icon-plus">上传附件</el-button>
								</el-upload>
								<div class="file-list" v-if="fileList.length">
									<span v-for="item in fileList" :key="item.uid" class="file-pill">
										<span class="file-name">{{ item.name }}</span>
										<el-button
											type="text"
											size="mini"
											icon="el-icon-close"
											@click="removeFile(item.uid)"
										></el-button>
									</span>
								</div>
							</div>
							<div class="right-actions">
								<el-button
									type="primary"
									icon="el-icon-s-promotion"
									size="medium"
									:loading="sendLoading"
									@click="sendMessage"
								>
									发送
								</el-button>
							</div>
						</div>
					</div>
				</div>
			</el-card>
		</main>
	</div>
</template>

<script>
import {
	GetConversationHistoryList,
	GetConversationHistoryById,
	AddConversationHistory,
	UpdateConversationHistory,
	DeleteConversationHistory,
	GetConversationHistoryMessage
} from './Api';

import ChatPop from '@/components/ChatPop.vue';
import ChatPopStream from '@/components/ChatPopStream.vue';
import { fetchEventSource } from '@microsoft/fetch-event-source';


export default {
	name: 'Dialog',
	components: {
		ChatPop,
		ChatPopStream
  	},
	data() {
		return {
			keyword: '',
			chatText: '',
			fileList: [],
			sendLoading: false,
			editingSessionId: null,
			editingName: '',
			selectedSessionId: null,
			selectedSessionItem: null,
			historySessions: [],
			messages: [],
			markdownItInstance: null,
			xssOptions: {
				// 放开脚本过滤以便 ECharts 内联脚本执行；如需更严格控制，请改用数据驱动渲染方案
				whiteList: { script: ['type', 'src'] },
				stripIgnoreTag: false,
				stripIgnoreTagBody: false
			},
			eventSource: null

		};
	},
	created() {
		// 初始化 markdown-it 并挂载 echarts 插件，供 mavon-editor 渲染图表
		//this.markdownItInstance.render("```echarts\n{\n  \"option\": {\n    \"title\": { \"text\": \"ECharts 示例\" },\n    \"tooltip\": {},\n    \"xAxis\": { \"data\": [\"A\", \"B\", \"C\", \"D\", \"E\"] },\n    \"yAxis\": {},\n    \"series\": [{\n      \"name\": \"销量\",\n      \"type\": \"bar\",\n      \"data\": [5, 20, 36, 10, 10]\n    }]\n  },\n  \"height\": 300\n}\n```");
	},
	async mounted() {
		await this.onSearch();
		this.$nextTick(() => {
			this.resizeChatTextarea();
		});
	},
	beforeDestroy() {
		this.closeEventSource();
	},
	watch: {
		messages: {
			handler() {
				// 任何 messages 变动（新增、内容流式更新）后自动置底
				this.$nextTick(() => requestAnimationFrame(() => this.scrollChatToBottom()));
			},
			deep: true
		}
	},
	computed: {
		currentSessionTitle() {
			const found = this.historySessions.find(item => item.id === this.selectedSessionId);
			return found?.name || this.selectedSessionItem?.name || '';
		}
	},
	methods: {
		closeEventSource() {
			if (this.eventSource) {
				if (typeof this.eventSource.abort === 'function') {
					this.eventSource.abort();
				} else if (typeof this.eventSource.close === 'function') {
					this.eventSource.close();
				}
				this.eventSource = null;
			}
		},
		async onSearch() {
			try {
				const res = await GetConversationHistoryList({
					condition: this.keyword || '',
					pageIndex: 1,
					pageSize: 50
				});
				const list = (res?.Datas || res?.data?.Datas || []).map(item => ({
					id: item.CID || item.cid || item.id,
					name: item.CCONVERSATION_TITLE || item.cconversation_title || item.name || '未命名会话',
					time: item.CDATETIME_CREATED || item.cdatetime_created || item.time || '',
					conversationId: item.CCONVERSATION_ID || item.cconversation_id || ''
				}));
				this.historySessions = list;
				//this.selectedSessionId = list[0]?.id || null;
				//this.$message && this.$message.success('会话列表已更新');
			} catch (err) {
				console.error(err);
				this.$message && this.$message.error('获取会话列表失败');
			}
		},
		autoResizeChat() {
			this.$nextTick(this.resizeChatTextarea);
		},
		resizeChatTextarea() {
			const el = this.$refs.chatInput;
			if (!el) return;
			const maxHeight = 200;
			el.style.height = 'auto';
			const height = Math.min(el.scrollHeight, maxHeight);
			el.style.height = `${height}px`;
			el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
		},
		handleChatEnter(event) {
            //console.log('handleChatEnter', event);
			if (event.shiftKey) {
				return; // 允许换行
			}
			// 普通 Enter 发送
			if (event.key === 'Enter') {
				event.preventDefault();
				this.sendMessage();
			}
			//this.sendMessage();
		},
		async sendMessage() {
			this.closeEventSource();
			const text = (this.chatText || '').trim();
			if (!text) {
				this.$message && this.$message.warning('请输入内容');
				this.chatText = '';
				this.$nextTick(this.resizeChatTextarea);
				return;
			}

			const isNewSession = !this.messages.length;
			const currentSession = this.historySessions.find(item => item.id === this.selectedSessionId);
			const conversationId = isNewSession ? '' : currentSession?.conversationId;
			if (!isNewSession && !conversationId) {
				this.$message && this.$message.warning('请选择会话');
				return;
			}

			this.sendLoading = true;
			const now = new Date();
			const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
			const userMessage = { sender: '我', content: text, time, self: true, renderKey: 0, loading: false };
			this.messages.push(userMessage);
			this.messages.push({ sender: 'AI', content: '', time, self: false, renderKey: 0, loading: true });
			this.chatText = '';
			this.$nextTick(() => {
				this.resizeChatTextarea();
				this.scrollChatToBottom();
			});

			const setTailLoading = (loading = false) => {
				const tailIndex = this.messages.length - 1;
				if (tailIndex < 0) return;
				const tail = this.messages[tailIndex];
				const updated = { ...tail, loading, renderKey: (tail.renderKey || 0) + 1 };
				if (this.$set) {
					this.$set(this.messages, tailIndex, updated);
				} else {
					this.messages.splice(tailIndex, 1, updated);
				}
			};

			let tailContent = '';
			const updateTailContent = (nextContent = '') => {
				tailContent = nextContent;
				const tailIndex = this.messages.length - 1;
				if (tailIndex < 0) return;
				const tail = this.messages[tailIndex];
				const updated = { ...tail, content: tailContent, renderKey: (tail.renderKey || 0) + 1 };
				if (this.$set) {
					this.$set(this.messages, tailIndex, updated);
				} else {
					this.messages.splice(tailIndex, 1, updated);
				}
			};

			let conversationCaptured = !!conversationId;
			const handleConversationId = async (cid) => {
				if (conversationCaptured || !cid) return;
				conversationCaptured = true;
				try {
					await AddConversationHistory({ CCONVERSATION_ID: cid });
					await this.onSearch();
					this.selectedSessionId = this.historySessions.find(item => item.conversationId === cid)?.id || null;
					this.$message && this.$message.success('新会话已创建');
				} catch (err) {
					console.error(err);
					this.$message && this.$message.error('新建会话失败');
				}
			};

			const controller = new AbortController();
			this.eventSource = controller;
			let finished = false;
			const finishStream = () => {
				if (finished) return;
				finished = true;
				setTailLoading(false);
				this.sendLoading = false;
				this.closeEventSource();
			};

			try {
				await fetchEventSource('http://218.95.67.64:28080/v1/chat-messages', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Authorization: 'Bearer app-Oy9NrOuRTRPOHjlvxYqZqbq7'
					},
					body: JSON.stringify({
						inputs: {},
						query: text,
						response_mode: 'streaming',
						conversation_id: conversationId || '',
						user: 'abc-123'
					}),
					signal: controller.signal,
					onmessage: (event) => {
						if (event.data === '[DONE]') {
							finishStream();
							return;
						}
						console.log('流式消息事件11', event);
						let parsed;
						try {
							parsed = JSON.parse(event.data);
						} catch (err) {
							console.error('流式消息解析失败', err);
							return;
						}
						const cid = parsed?.data?.conversation_id || parsed?.conversation_id || parsed?.data?.conversationId || parsed?.conversationId;
						if (cid) handleConversationId(cid);
						const chunk = parsed?.data?.answer ?? parsed?.answer ?? parsed?.choices?.[0]?.delta?.content ?? parsed?.choices?.[0]?.message?.content;
						if (chunk) {
							tailContent += chunk;
							updateTailContent(tailContent);
							this.$nextTick(() => this.scrollChatToBottom());
						}
					},
					onclose: () => {
						finishStream();
					},
					onerror: (err) => {
						console.error('流式请求失败', err);
						finishStream();
						return err;
					}
				});
			} catch (err) {
				console.error('发送消息失败', err);
				finishStream();
			}
		},
		dummyRequest({ onSuccess }) {
			// prevent actual upload; just mark success for UI feedback
			if (onSuccess) onSuccess();
		},
		handleFileChange(file, fileList) {
			this.fileList = fileList;
		},
		handleFileRemove(file, fileList) {
			this.fileList = fileList;
		},
		removeFile(uid) {
			this.fileList = this.fileList.filter(item => item.uid !== uid);
		},
		createSession() {
			// 重置当前会话状态
			this.messages = [];
			this.selectedSessionId = null;
			this.selectedSessionItem = null;
			this.sendLoading = false;
			this.closeEventSource();
			this.$message && this.$message.success('新会话已创建');
		},
		async handleHistoryClick(item) {
			if (this.editingSessionId) return;
			this.sendLoading = false;
			this.closeEventSource();
			this.selectedSessionId = item.id;
			this.selectedSessionItem = item;

			//console.log('点击会话', item);
			try {
				const res = await GetConversationHistoryMessage({ conversationId: item.conversationId });
				const dataList = res?.Datas || res?.data?.Datas || res?.data?.data?.Datas || [];
				this.messages = dataList.map(msg => ({
					sender: msg.Role || msg.role || (msg.Self ? '我' : 'AI'),
					content: msg.Content || msg.content || '',
					time: msg.Timestamp || msg.timestamp || '',
					self: msg.Self !== undefined ? msg.Self : !!msg.self
				}));
					await this.$nextTick();
					this.scrollChatToBottom();
					requestAnimationFrame(() => this.scrollChatToBottom());
				//this.$message && this.$message.info(`切换到：${item.name}`);
			} catch (err) {
				console.error(err);
				this.$message && this.$message.error('获取会话消息失败');
			}
		},
		toggleHistoryEdit(item) {
			if (this.editingSessionId !== item.id) {
				this.editingSessionId = item.id;
				this.editingName = item.name;
				return;
			}
			this.saveHistoryEdit(item);
		},
		async saveHistoryEdit(item) {
			if (this.editingSessionId !== item.id) return;
			const name = (this.editingName || '').trim();
			if (!name) {
				this.$message && this.$message.warning('名称不能为空');
				return;
			}
			try {
				await UpdateConversationHistory({
					CID: item.id,
					CCONVERSATION_TITLE: name
				});
				this.historySessions = this.historySessions.map(session =>
					session.id === item.id ? { ...session, name } : session
				);
				this.editingSessionId = null;
				this.editingName = '';
				this.$message.success('会话名称已更新');
			} catch (err) {
				console.error(err);
				this.$message && this.$message.error('会话名称更新失败');
			}
		},
		async deleteHistory(id) {
			const doDelete = async () => {
				await DeleteConversationHistory({ cid: id });
				this.historySessions = this.historySessions.filter(session => session.id !== id);
				if (this.editingSessionId === id) {
					this.editingSessionId = null;
					this.editingName = '';
				}
				if (this.selectedSessionId === id) {
					const next = this.historySessions[0];
					this.selectedSessionId = next ? next.id : null;
				}
				this.$message && this.$message.success('会话已删除');
			};
			try {
				if (this.$confirm) {
					this.$confirm('确认删除该会话吗？', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(() => doDelete());
				} else {
					await doDelete();
				}
			} catch (err) {
				console.error(err);
				this.$message && this.$message.error('删除会话失败');
			}
		},
		scrollChatToBottom() {
			const el = this.$refs.chatList;
			if (!el) return;
			el.scrollTop = el.scrollHeight;
		}
	},
};
</script>

<style scoped>
.Dialog {
	display: flex;
	height: calc(100vh - 122px);
	gap: 0;
	box-sizing: border-box;
	background: #f6f7fb;
	color: #333;
}

.sidebar {
	width: 25%;
	min-width: 260px;
	height: 100%;
}

.content {
	width: 75%;
	height: 100%;
}

.pane-card {
	height: 100%;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
}

.search-card {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.history-card {
	margin-top: 12px;
	padding-top: 4px;
	border-top: 1px solid #ebeef5;
}

.history-title {
	margin-bottom: 8px;
	font-size: 14px;
	font-weight: 600;
	color: #303133;
}

.history-list {
	display: flex;
	flex-direction: column;
	gap: 6px;
	height: calc(100vh - 300px);
	overflow-y: auto;
}

.history-item {
	position: relative;
	padding: 8px 70px 8px 10px;
	border: 1px solid #ebeef5;
	border-radius: 4px;
	background: #f8fafc;
	cursor: pointer;
	transition: border-color 0.2s, background 0.2s;
}

.history-item.is-active {
	border-color: #409eff;
	background: #e8f2ff;
	border: 2px solid #409eff !important;
}

.history-item:hover {
	border-color: #c0d9ff;
	background: #f1f6ff;
}

.history-name {
	font-size: 14px;
	color: #303133;
	max-width: 14ch;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.history-edit-input {
	width: 70%;
	height: 30px;
	padding: 6px 8px;
	border: 1px solid #dcdfe6;
	border-radius: 4px;
	font-size: 14px;
	box-sizing: border-box;
}

.history-time {
	margin-top: 4px;
	font-size: 12px;
	color: #909399;
}

.history-actions {
	position: absolute;
	top: 6px;
	right: 8px;
	display: flex;
	gap: 2px;
}

.title {
	margin: 0;
	font-size: 16px;
	font-weight: 600;
}

.search-box {
	position: relative;
	display: flex;
	width: 100%;
}

.search-textarea {
	flex: 1;
	width: 100%;
	height: 38px;
	padding: 8px 36px 8px 10px;
	border: 1px solid #dcdfe6;
	border-radius: 4px;
	font-size: 14px;
	line-height: 1.5;
	outline: none;
	transition: border-color 0.2s;
	overflow: hidden;
	resize: none;
	box-sizing: border-box;
}

.search-textarea:focus {
	border-color: #409eff;
}

.new-session-btn {
	margin-top: 10px;
	width: 100%;
	height: 38px;
	padding: 8px 10px;
	border: 1px solid #409eff;
	border-radius: 4px;
	background: #409eff;
	color: #fff;
	font-size: 14px;
	line-height: 1.5;
	cursor: pointer;
	box-sizing: border-box;
	transition: background 0.2s, border-color 0.2s;
}

.new-session-btn:hover {
	background: #66b1ff;
	border-color: #66b1ff;
}

.search-icon {
	position: absolute;
	top: 0;
	right: 8px;
	height: 100%;
	display: flex;
	align-items: center;
	color: #909399;
	cursor: pointer;
	transition: color 0.2s;
}

.search-icon:hover {
	color: #409eff;
}

.search-box button {
	padding: 0 14px;
	border: none;
	border-radius: 4px;
	background: #409eff;
	color: #fff;
	font-size: 14px;
	cursor: pointer;
	transition: background 0.2s;
}

.search-box button:hover {
	background: #66b1ff;
}

.hint {
	margin: 0;
	color: #909399;
	font-size: 12px;
}

.placeholder {
	display: none;
}

.chat-panel {
	height: 100%;
	display: flex;
	flex-direction: column;
	gap: 8px;
	position: relative;
}

.chat-title-box {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 10px 12px;
	border: 1px solid #ebeef5;
	/* border-bottom: 1px solid #ebeef5; */
	border-radius: 6px;
	background: #ffffff;
}

.chat-title-label {
	font-size: 13px;
	color: #ffffff;
}

.chat-title-text {
	flex: 1;
	font-size: 15px;
	font-weight: 600;
	color: #303133;
	text-align: left;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.chat-header {
	font-size: 15px;
	font-weight: 600;
	color: #303133;
}

.chat-scroll {
	flex: 1;
	width: 100%;
	overflow-x: hidden !important;
	padding-bottom: 136px; /* keep last message clear of fixed input */
}

.chat-list {
	display: flex;
	flex-direction: column;
	gap: 12px;
	padding-right: 8px;
	height: calc(100vh - 307px);
	overflow-y: auto;
}

.chat-item {
	display: flex;
}

.chat-item.is-self {
	justify-content: flex-end;
}

.chat-stack {
	display: flex;
	flex-direction: column;
	gap: 4px;
	max-width: 75%;
}

.chat-stack.align-end {
	align-items: flex-end;
}

.chat-stack.align-start {
	align-items: flex-start;
}

.chat-bubble {
	background: #ffffff;
	border: 1px solid #e4e7ed;
	border-radius: 8px;
	padding: 4px 10px;
	box-sizing: border-box;
}

.chat-item.is-self .chat-bubble {
	background: #e8f4ff;
	border-color: #cce5ff;
}

.chat-sender {
	font-size: 13px;
	color: #606266;
	margin-bottom: 4px;
}

.chat-content {
	font-size: 14px;
	color: #303133;
	line-height: 1.5;
	white-space: pre-wrap;
}

.chat-time {
	margin-top: 4px;
	font-size: 12px;
	color: #909399;
	text-align: right;
	background: transparent;
}

.chat-loading {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	color: #606266;
}

.chat-loading__text {
	font-size: 13px;
}

.chat-input-area {
	margin-top: 0;
	border-top: 1px solid #ebeef5;
	padding-top: 8px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	position: sticky;
	bottom: 0;
	background: #fff;
	padding-bottom: 12px;
	box-shadow: 0 -6px 14px rgba(0, 0, 0, 0.04);
	z-index: 2;
}

.chat-textarea {
	width: 100%;
	min-height: 46px;
	max-height: 200px;
	padding: 8px 10px;
	border: 1px solid #dcdfe6;
	border-radius: 4px;
	font-size: 14px;
	line-height: 1.5;
	box-sizing: border-box;
	overflow: hidden;
	resize: none;
	transition: border-color 0.2s;
}

.chat-textarea:focus {
	border-color: #409eff;
}

.chat-actions {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.left-actions {
	display: flex;
	align-items: center;
	gap: 8px;
}

.right-actions {
	display: flex;
	align-items: center;
}

.upload-inline {
	display: inline-flex;
}

.file-list {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-left: 8px;
	font-size: 12px;
	color: #606266;
}

.file-pill {
	height: 34px;
	padding: 0 8px;
	background: #f4f6fb;
	border: 1px solid #e4e7ed;
	border-radius: 4px;
	display: inline-flex;
	align-items: center;
	gap: 4px;
}

.file-name {
	max-width: 140px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

</style>
