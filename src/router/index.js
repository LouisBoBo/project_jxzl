

import Vue from "vue";
import VueRouter from "vue-router";
Vue.use(VueRouter);
/**
 * require.context('@/views',true,/\.vue$/) 
 * 通过正则获取匹配到的文件:
 * 第一个参数表示相对的文件目录，
 * 第二个参数表示是否包括子目录中的文件（true，false），
 * 如果有二级目录既可以设置为true，第三个参数表示引入的文件匹配的正则表达式。
 * 
 * */
const routers = [], contexts = require.context('@/views',true, /\.vue$/);
contexts.keys().forEach(key =>{
  // 获取组件配置
  const componentConfig = contexts(key).default;
	// 剥去文件名开头的 `./` 和`.vue`结尾的扩展名 
  const testReg = /index.vue$/g; // 正则匹配 index.vue
	const routePath = key.replace(/^\.\//,'');
  // console.log('@/views/'+routePath,'componentConfig');
  if(testReg.test(routePath)) {
    routers.push({
      path: '/'+componentConfig.name,
      name: componentConfig.name, //缺少name属性！
      component: resolve => require([`@/views/${routePath}`],resolve)
    })
  }
})
// console.log(routers,'routers');
const homePath = '/Dialog';
const hasHomeRoute = routers.some(item => item.path === homePath);
const defaultPath = hasHomeRoute ? homePath : (routers.length > 0 ? routers[0].path : '/');
const routes = [
  {
    path: '/',
    redirect: defaultPath,
  },
  ...routers,
  {
    // 兜底路由，避免 history 模式下空白页
    path: '*',
    redirect: defaultPath,
  },
];

const router = new VueRouter({
  mode: "history",
  base: window.__POWERED_BY_QIANKUN__ ? "/JXZL" : process.env.BASE_URL,
  routes,
});

export default router;





