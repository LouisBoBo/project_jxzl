<template>
	<div class="chat-pop" ref="container" :style="containerStyle">
		<div
			v-for="(segment, idx) in segments"
			:key="`${segment.type}-${idx}`"
			class="chat-pop__segment"
		>
			<!-- <div v-if="segment.type === 'markdown'" class="chat-pop__markdown" v-html="segment.html"></div> -->
             <markdown-it-vue v-if="segment.type === 'markdown'"  :content="segment.raw"></markdown-it-vue>
			<EchartBlock
				v-else
				:option-string="segment.raw"
				:height="segment.height"
				class="chat-pop__echarts"
			/>
		</div>
	</div>
</template>

<script>
import * as echarts from 'echarts';

// 1. 引入组件
import MarkdownItVue from 'markdown-it-vue'
// 2. 引入组件自带的样式，它包含了基础样式和代码高亮等
import 'markdown-it-vue/dist/markdown-it-vue.css'

// 独立的图表渲染块，负责初始化与释放 echarts 实例
const EchartBlock = {
	name: 'EchartBlock',
	props: {
		optionString: {
			type: String,
			default: ''
		},
		height: {
			type: [String, Number],
			default: 360
		}
	},
	data() {
		return {
			chart: null,
			renderRetry: 0
		};
	},
	mounted() {
		this.renderChart();
	},
	beforeDestroy() {
		if (this.chart) {
			this.chart.dispose();
			this.chart = null;
		}
	},
	watch: {
		optionString() {
			this.renderChart();
		}
	},
	methods: {
		parseOption() {
			const raw = this.optionString || '';
			let option = {};
			try {
				option = JSON.parse(raw);
			} catch (err) {
				try {
					option = new Function('return ' + raw)();
				} catch (e) {
					console.error('ECharts option parse failed', e);
				}
			}
			return option || {};
		},
		renderChart() {
			if (!this.$refs.chart) return;
			const option = this.parseOption();
			if (!Object.keys(option).length) return;

			this.$nextTick(() => {
				const el = this.$refs.chart;
				if (!el) return;
				const rect = el.getBoundingClientRect();
				if ((!rect.width || !rect.height) && this.renderRetry < 5) {
					this.renderRetry += 1;
					requestAnimationFrame(this.renderChart);
					return;
				}
				this.renderRetry = 0;

				// 支持在配置中附带 height 字段以便个性化高度
				const blockHeight = option.height || this.height;
				if (option.height) delete option.height;
				el.style.height = typeof blockHeight === 'number' ? `${blockHeight}px` : String(blockHeight);

				if (!this.chart) {
					this.chart = echarts.init(el);
				}
				this.chart.setOption(option, true);
				this.chart.resize();
			});
		}
	},
	render(h) {
		return h('div', {
			ref: 'chart',
			staticClass: 'echart-block'
		});
	}
};

export default {
	name: 'ChatPop',
	emits: ['ready'],
	components: {
		EchartBlock,
        MarkdownItVue
	},
	computed: {
		containerStyle() {
			return {
				display: 'inline-flex',
				flexDirection: 'column',
				gap: '16px',
				maxWidth: '800px',
				width: this.measuredWidth ? `${this.measuredWidth}px` : 'max-content'
			};
		}
	},
	props: {
		content: {
			type: String,
			default: ''
		}
	},
	data() {
		return {
			segments: [],
			measuredWidth: null
		};
	},
	created() {
		this.segments = this.parseContent(this.content);
	},
	mounted() {
		this.emitReady();
	},
	updated() {
		this.emitReady();
	},
	watch: {
		content(newVal) {
			this.segments = this.parseContent(newVal);
		}
	},
	methods: {
		measureWidth() {
			this.$nextTick(() => {
				requestAnimationFrame(() => {
					const container = this.$refs.container;
					if (!container) return;
					const children = Array.from(container.children || []);
					if (!children.length) return;
					const widths = children.map(el => {
						const rect = el.getBoundingClientRect();
						const style = window.getComputedStyle(el);
						const margin = parseFloat(style.marginLeft || 0) + parseFloat(style.marginRight || 0);
						return rect.width + margin;
					});
					const maxWidth = Math.max(...widths);
					const finalWidth = Math.min(maxWidth, 800);
					this.measuredWidth = finalWidth;
				});
			});
		},
		parseContent(text = '') {
			const segments = [];
			const fence = /```echarts([\s\S]*?)```/gi;
			let lastIndex = 0;
			let match;

			while ((match = fence.exec(text)) !== null) {
				const start = match.index;
				if (start > lastIndex) {
					const markdownChunk = text.slice(lastIndex, start);
					if (markdownChunk.trim()) {
						segments.push({
							type: 'markdown',
							raw: markdownChunk
						});
					}
				}

				const echartsChunk = (match[1] || '').trim();
				segments.push({
					type: 'echarts',
					raw: echartsChunk,
					height: this.extractHeightHint(echartsChunk)
				});
				lastIndex = fence.lastIndex;
			}

			if (lastIndex < text.length) {
				const tail = text.slice(lastIndex);
				if (tail.trim()) {
					segments.push({
						type: 'markdown',
						raw: tail
					});
				}
			}

			if (!segments.length && text) {
				segments.push({ type: 'markdown', raw: text });
			}

			return segments;
		},
		extractHeightHint(rawOption = '') {
			// 简易探测 height: 300 或 "height": 300，未命中则返回 undefined
			const heightMatch = rawOption.match(/"?height"?\s*:\s*([0-9]{2,4})/i);
			if (heightMatch) return Number(heightMatch[1]);
			return undefined;
			},
			emitReady() {
				this.measureWidth();
				this.$nextTick(() => {
					requestAnimationFrame(() => this.$emit('ready'));
				});
		}
	}
};
</script>

<style scoped>
.chat-pop__segment {
	background: #fff;
	border: 0px solid #ebeef5;
	border-radius: 8px;
	padding: 12px 14px;
	/* box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04); */
}

.chat-pop__markdown {
	font-size: 14px;
	line-height: 1.7;
	color: #303133;
}

.chat-pop__markdown h3,
.chat-pop__markdown h4,
.chat-pop__markdown h5 {
	margin: 10px 0 6px;
	font-weight: 600;
}

.chat-pop__markdown ul {
	padding-left: 18px;
}

.chat-pop__echarts .echart-block {
	width: 100%;
	min-height: 240px;
}
</style>
