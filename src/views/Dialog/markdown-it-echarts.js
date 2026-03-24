// markdown-it-echarts.js
// 将 ```echarts 代码块渲染为可执行的 ECharts 容器 + 初始化脚本
// 依赖：全局已加载 echarts（通过 <script src="..."></script> 或 import 注入到 window）。
export default function markdownItEcharts(md) {
  const defaultFence = md.renderer.rules.fence;

  md.renderer.rules.fence = function (tokens, idx, options, env, self) {
    const token = tokens[idx];
    const info = (token.info || '').trim();
    const [lang, ...params] = info.split(/\s+/);
    const content = token.content || '';

    if (lang === 'echarts') {
      const chartId = `echarts-container-${Math.random().toString(36).slice(2, 10)}`;
      const heightParam = params.find(p => p.startsWith('height='));
      const height = heightParam ? heightParam.split('=')[1] : '400px';

      // 将代码块内容安全地嵌入脚本（字符串形式），先尝试 JSON.parse，失败则回退 Function 解析
      const escapedOption = JSON.stringify(content);

      console.log('Rendering ECharts with option:', escapedOption);

      return `
<div id="${chartId}" class="md-echarts" style="width:100%;height:${height};"></div>
<script>
(function(){
  try {
    var mount = function() {
      var el = document.getElementById('${chartId}');
      if (!el) return;
      if (typeof echarts === 'undefined') {
        console.warn('ECharts is not available on window.');
        return;
      }
      var optionStr = ${escapedOption};
      var option;
      try {
        option = JSON.parse(optionStr);
      } catch (_) {
        try { option = new Function('return ' + optionStr)(); } catch (e) { console.error('ECharts option parse failed', e); return; }
      }
      var chart = echarts.getInstanceByDom(el) || echarts.init(el);
      chart.setOption(option);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function onReady(){
        document.removeEventListener('DOMContentLoaded', onReady);
        mount();
      });
    } else {
      // v-html 注入后再下一帧初始化，避免还未插入 DOM
      requestAnimationFrame(mount);
    }
  } catch (err) {
    console.error('ECharts render error:', err);
  }
})();
</script>
`;
    }

    // 非 echarts 代码块，回退默认渲染
    return typeof defaultFence === 'function'
      ? defaultFence(tokens, idx, options, env, self)
      : self.renderToken(tokens, idx, options, env, self);
  };
}