<template>
	<div class="chat-pop-stream">
		<ChatPop :content="renderContent" @ready="handleReady" />
		<div class="chat-pop-stream__status">
			<span v-if="isStreaming">流式输出中…</span>
			<span v-else-if="isDone">已完成</span>
			<span v-else>待开始</span>
			<button v-if="isStreaming" class="chat-pop-stream__btn" @click="interrupt">中断</button>
			<button v-else class="chat-pop-stream__btn" @click="startStream">重新开始</button>
		</div>
	</div>
</template>

<script>
import ChatPop from './ChatPop.vue';

export default {
	name: 'ChatPopStream',
	components: { ChatPop },
	props: {
		endpoint: {
			type: String,
			required: true
		},
		query: {
			type: Object,
			default: () => ({})
		},
		typingDelay: {
			type: Number,
			default: 28
		},
		autoStart: {
			type: Boolean,
			default: true
		},
		placeholder: {
			type: String,
			default: '等待流式输出...'
		},
		stopOnError: {
			type: Boolean,
			default: true
		}
	},
	data() {
		return {
			eventSource: null,
			buffer: [],
			displayText: '',
			isStreaming: false,
			isDone: false,
			typingTimer: null,
			interrupted: false
		};
	},
	computed: {
		renderContent() {
			return this.displayText || this.placeholder;
		}
	},
	mounted() {
		if (this.autoStart) {
			this.startStream();
		}
	},
	beforeDestroy() {
		this.teardown();
	},
	methods: {
		buildUrl(extraQuery = {}) {
			const params = { ...this.query, ...extraQuery };
			const qs = new URLSearchParams();
			Object.entries(params).forEach(([key, value]) => {
				if (value !== undefined && value !== null) {
					qs.append(key, value);
				}
			});
			const queryString = qs.toString();
			return queryString ? `${this.endpoint}?${queryString}` : this.endpoint;
			
		},
		startStream(extraQuery = {}) {
			this.teardown();
			this.displayText = '';
			this.buffer = [];
			this.isStreaming = true;
			this.isDone = false;
			this.interrupted = false;

			const url = this.buildUrl(extraQuery);
			const es = new EventSource(url);
			this.eventSource = es;

			es.onmessage = this.handleMessage;
			es.onerror = this.handleError;
		},
		handleMessage(evt) {
			console.log('Received SSE chunk:', evt.data);
			// A->B: 建立 SSE 连接，判断是否收到事件
			if (evt.data === '[DONE]') {
				this.isDone = true;
				this.isStreaming = false;
				if (!this.typingTimer && !this.buffer.length) {
					this.$emit('done', this.displayText);
				}
				return;
			}

			let chunk = evt.data;
			try {
				const parsed = JSON.parse(evt.data);
				// C: 提取字符；兼容常见 SSE payload 结构
				chunk =
					parsed?.data ||
					parsed?.message ||
					parsed?.choices?.[0]?.delta?.content ||
					parsed?.choices?.[0]?.message?.content ||
					evt.data;
			} catch (_) {
				// 非 JSON chunk 直接透传
			}

			if (!chunk) return;
			this.buffer.push(...String(chunk).split(''));
			this.startTypingLoop();
		},
		startTypingLoop() {
			if (this.typingTimer) return;
			// D->E: 逐字追加并控制速度
			this.typingTimer = setInterval(() => {
				if (this.buffer.length) {
					const nextChar = this.buffer.shift();
					this.displayText += nextChar;
					this.$emit('update', this.displayText);
					return;
				}

				// F: 判断是否中断
				if (this.isDone || this.interrupted || !this.isStreaming) {
					this.stopTypingLoop();
					this.$emit('done', this.displayText);
				}
			}, this.typingDelay);
		},
		stopTypingLoop() {
			if (this.typingTimer) {
				clearInterval(this.typingTimer);
				this.typingTimer = null;
			}
		},
		interrupt() {
			this.interrupted = true;
			this.teardown();
			this.$emit('interrupted', this.displayText);
		},
		handleError(err) {
			this.$emit('error', err);
			if (this.stopOnError) {
				this.interrupt();
			}
		},
		teardown() {
			// G: 继续输出或停止的收尾
			if (this.eventSource) {
				this.eventSource.close();
				this.eventSource = null;
			}
			this.stopTypingLoop();
			this.isStreaming = false;
		},
		handleReady() {
			// ChatPop 渲染完成后可在此扩展，如滚动到最新输出
		}
	}
};
</script>

<style scoped>
.chat-pop-stream {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.chat-pop-stream__status {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 13px;
	color: #606266;
}

.chat-pop-stream__btn {
	border: 1px solid #dcdfe6;
	background: #fff;
	border-radius: 4px;
	padding: 4px 10px;
	cursor: pointer;
}

.chat-pop-stream__btn:hover {
	border-color: #409eff;
	color: #409eff;
}
</style>
