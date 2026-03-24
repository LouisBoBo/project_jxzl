<template>
  <div class="horizontal-bar-chart">
    
    
    <div ref="chartRef" class="chart-container"></div>
    <!-- <div class="chart-header">
      <div class="legend-container">
        <div class="legend-item">
          <span 
            class="legend-color" 
            :style="{ backgroundColor: seriesColors[0] }"
          ></span>
          <span class="legend-label">{{ seriesNames[0] }}</span>
        </div>
        <div class="legend-item">
          <span 
            class="legend-color" 
            :style="{ backgroundColor: seriesColors[1] }"
          ></span>
          <span class="legend-label">{{ seriesNames[1] }}</span>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick, computed } from 'vue';
import * as echarts from 'echarts';

// 定义组件props
const props = defineProps({
  // 图表标题
  title: {
    type: String,
    default: '完成情况统计'
  },
  // 分类数据（横向条形图的Y轴）
  categories: {
    type: Array,
    required: true,
    default: () => []
  },
  // 总数数据
  totalData: {
    type: Array,
    required: true,
    default: () => []
  },
  // 完成数数据
  completedData: {
    type: Array,
    required: true,
    default: () => []
  },
  // 系列名称配置
  seriesNames: {
    type: Array,
    default: () => ['总数', '完成数']
  },
  // 系列颜色配置
  seriesColors: {
    type: Array,
    default: () => ['#5470c6', '#91cc75']
  },
  // X轴名称（数值轴名称）
  xAxisName: {
    type: String,
    default: ''
  },
  // Y轴名称（分类轴名称）
  yAxisName: {
    type: String,
    default: ''
  },
  // 是否显示数据标签
  showLabel: {
    type: Boolean,
    default: true
  },
  // 图表高度
  height: {
    type: String,
    default: '500px'
  },

  //图标宽度
  width:{
    type: String,
    default: '350px'
  },

  // 条形宽度
  barWidth: {
    type: [String, Number],
    default: '40%'
  },
  // 条形之间的间距
  barGap: {
    type: String,
    default: '30%'
  },
  // 是否显示网格线
  showGrid: {
    type: Boolean,
    default: true
  }
});

// 图表容器引用
const chartRef = ref(null);
// ECharts实例
let chartInstance = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;
  
  // 销毁已有实例
  if (chartInstance) {
    chartInstance.dispose();
  }
  
  // 创建新实例
  chartInstance = echarts.init(chartRef.value);
  
  // 配置选项
  const option = {
    // 标题
    title: {
      text: props.title,
      left: 'center',
      textStyle: {
        fontSize: 18,
        fontWeight: 'bold'
      }
    },
    // 提示框
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        const totalParam = params.find(p => p.seriesName === props.seriesNames[0]);
        const completedParam = params.find(p => p.seriesName === props.seriesNames[1]);
        
        let result = `<div style="margin-bottom: 5px;"><b>${totalParam.name}</b></div>`;
        
        if (totalParam) {
          const totalValue = totalParam.value;
          const completedValue = completedParam ? completedParam.value : 0;
          const rate = totalValue > 0 ? Math.round((completedValue / totalValue) * 100) : 0;
          
          result += `
            <div style="display: flex; align-items: center; margin: 5px 0;">
              <span style="display: inline-block; width: 12px; height: 12px; border-radius: 2px; background-color: ${props.seriesColors[0]}; margin-right: 8px;"></span>
              <span>${props.seriesNames[0]}: <b>${totalValue}</b></span>
            </div>
            <div style="display: flex; align-items: center; margin: 5px 0;">
              <span style="display: inline-block; width: 12px; height: 12px; border-radius: 2px; background-color: ${props.seriesColors[1]}; margin-right: 8px;"></span>
              <span>${props.seriesNames[1]}: <b>${completedValue}</b></span>
              <span style="margin-left: 10px; color: #666; font-size: 12px;">(${rate}%)</span>
            </div>
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #eee; color: #999; font-size: 12px;">
              完成率: ${rate}%
            </div>
          `;
        }
        
        return result;
      }
    },
    // 工具栏 - 只保留保存图片功能
    toolbox: {
      feature: {
        saveAsImage: {
          title: '保存为图片',
          pixelRatio: 2
        }
      },
      right: 20
    },
    // 网格
    grid: {
      left: '30px',
      right: '30px',
      bottom: '30px',
      top: '30px',
      containLabel : true
    },
    // X轴（横向条形图时，X轴显示数值）
    xAxis: {
      type: 'value',
      name: props.xAxisName,
      nameLocation: 'middle',
      nameGap: 25,
      axisLabel: {
        formatter: '{value}'
      },
      splitLine: {
        show: props.showGrid,
        lineStyle: {
          type: 'dashed',
          opacity: 0.3
        }
      }
    },
    // Y轴（横向条形图时，Y轴显示分类）
    yAxis: {
      type: 'category',
      data: props.categories,
      name: props.yAxisName,
      nameLocation: 'middle',
      nameGap: 35,
      axisLabel: {
        fontSize: 14
      },
      axisLine: {
        show: true
      }
    },

    // ECharts自带图例
    legend: {
      bottom: 0,
      left: 'center',
      itemWidth: 16,
      itemHeight: 12,
      textStyle: {
        fontSize: 14,
        fontWeight: 600
      }
    },

    // 系列 - 两个系列并行显示
    series: [
      {
        name: props.seriesNames[0],
        type: 'bar',
        data: props.totalData,
        itemStyle: {
          color: props.seriesColors[0],
          borderRadius: [0, 5, 5, 0]
        },
        label: props.showLabel ? {
          show: true,
          position: 'right',
          formatter: '{c}',
          fontSize: 12,
          fontWeight: 'bold',
          color: '#333'
        } : {},
        barWidth: props.barWidth,
        barGap: props.barGap,
        animationDuration: 1000,
        animationEasing: 'elasticOut'
      },
      {
        name: props.seriesNames[1],
        type: 'bar',
        data: props.completedData,
        itemStyle: {
          color: props.seriesColors[1],
          borderRadius: [0, 5, 5, 0]
        },
        label: props.showLabel ? {
          show: true,
          position: 'right',
          formatter: '{c}',
          fontSize: 12,
          fontWeight: 'bold',
          color: '#333'
        } : {},
        barWidth: props.barWidth,
        barGap: props.barGap,
        animationDuration: 1200,
        animationEasing: 'elasticOut'
      }
    ]
  };
  
  // 设置选项
  chartInstance.setOption(option);
};

// 窗口大小改变时，重新调整图表大小
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

// 监听数据变化
watch(() => [props.categories, props.totalData, props.completedData], () => {
  if (chartInstance) {
    // 更新数据
    chartInstance.setOption({
      yAxis: {
        data: props.categories
      },
      series: [
        { data: props.totalData },
        { data: props.completedData }
      ]
    });
  }
}, { deep: true });

// 挂载时初始化图表
onMounted(() => {
  nextTick(() => {
    initChart();
    window.addEventListener('resize', handleResize);
  });
});

// 组件销毁前清理
onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.horizontal-bar-chart {
  width: 100%;
  margin: 0 auto;
  padding: 10px;
  font-family: 'Segoe UI', 'Microsoft YaHei', sans-serif;
  /* box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1); */
  border-radius: 12px;
  background-color: #fff;
  box-sizing: border-box;
}

.chart-header {
  margin-bottom: 20px;
}

.horizontal-bar-chart h2 {
  text-align: center;
  color: #333;
  margin-bottom: 15px;
  font-weight: 600;
  font-size: 1.5rem;
}

.legend-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  margin-top: 10px;
}

.legend-item {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 6px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
}

.legend-color {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  margin-right: 8px;
}

.legend-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.chart-container {
  width: v-bind(width);
  height: v-bind(height);
  margin: 0 auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .horizontal-bar-chart {
    padding: 15px;
    max-width: 95%;
  }
  
  .chart-container {
    height: 400px;
  }
  
  .horizontal-bar-chart h2 {
    font-size: 1.3rem;
  }
  
  .legend-container {
    gap: 20px;
  }
}

@media (max-width: 480px) {
  .chart-container {
    height: 350px;
  }
  
  .horizontal-bar-chart h2 {
    font-size: 1.2rem;
  }
  
  .legend-item {
    padding: 4px 8px;
  }
  
  .legend-label {
    font-size: 13px;
  }
}
</style>