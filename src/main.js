import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import VueParticles from 'vue-particles'
import actions from '@/micors/actions'
import * as echarts from 'echarts'//这里要用这种方式引入
import SvgIcon from '@/components/SvgIcon'
// 引入vxe-table表格插件
import VXETable from "vxe-table";
import "vxe-table/lib/style.css";

import VXETablePluginExportXLSX from 'vxe-table-plugin-export-xlsx'  
import ExcelJS from 'exceljs'
// ...

// 方式1：NPM 安装，注入 ExcelJS 对象
VXETable.use(VXETablePluginExportXLSX, {
  ExcelJS
})

import "./variables.scss";
import contentmenu from 'v-contextmenu'
import 'v-contextmenu/dist/index.css'
Vue.use(contentmenu)
//引入国际化组件
import i18n from "../public/static/lang/index";
import { setLocalStorageStore,getCookie} from '@/util/setStore'
 if(getCookie('userInfo')){
  setLocalStorageStore('userInfo',getCookie('userInfo'))
 }
Vue.use(ElementUI, {
  i18n: (k, v) => i18n.t(k, v),
});
Vue.use(VXETable);
Vue.use(ElementUI);
Vue.config.productionTip = false
Vue.prototype.$VXETable = VXETable;

Vue.use(VueParticles)
Vue.prototype.$eventBus = new Vue()
Vue.component(SvgIcon.name, SvgIcon)
Vue.prototype.$echarts = echarts
Vue.prototype.$actions = actions;
let instance = null;
function render(props) {
  if (props) actions.setActions(props)
  instance = new Vue({
    router,
    store,
    i18n,
    render: h => h(App)
  }).$mount('#appJXZL')
}
// 动态注入路径
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
// 不使用乾坤
if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

// 子组件协议
export async function bootstrap(props) {
  // console.log(props);
}
export async function mount(props) {
  console.log(props);
  Vue.prototype.$parentRouter = props.mainRouter;
  Vue.prototype.$echarts = props.echarts
  render(props)
 
    actions.setGlobalState({
      type: "loading",
    });
  

}
export async function unmount(props) {
  // console.log(props);
  instance.$destroy()
}

