<template>
  <div id="appJXZL">
    <keep-alive v-if="isCache" :exclude="exclude">
      <router-view />
    </keep-alive>
    <router-view v-else />
  </div>
</template>
<script>
 import emitter from "@/util/mitt";
export default {
  data() {
    return {
      isCache: true,
      exclude: [], //黑名单222
    };
  },
  computed: {
  
  },
  mounted() {
    //通信的地方
    this.$actions.onGlobalStateChange((state) => {
      if (state.type === "language") {
        this.$i18n.locale = state.language;
      }
       //标准弹框
       if(state.type === "getStandardBulletBox"){
          console.log('getStandardBulletBox',state.postData)
          emitter.emit("getStandardBulletBox",state.postData)
        }
      //导入模板
      if(state.type === "getcommonexport"){
          console.log('这里去刷新页面数据');
      }
      //动态路由缓存false代表单个清楚true代表全部清楚
      if (state.type == "router") {
        if (state.keepAlive == true) {
          this.isCache = false;
          setTimeout(() => {
            this.isCache = true;
          }, 200);
        } else {
          var arr = this.$router.options.routes?.filter(
            (item) => this.$router.options.base + item.path == state.keepValue
          );
          if (arr && arr.length > 0) {
            this.exclude.push(arr[0].name);
            setTimeout(() => {
              this.exclude = [];
            }, 800);
          }
        }
      }
    }, true);
  },
  methods: {

    clear() {
      this.isCache = false;
      setTimeout(() => {
        this.isCache = true;
      }, 1000);
    },
  },
};
</script>
<style lang="scss">
#appJXZL {
  height: calc(100% - 20px) !important;
  padding: 10px;
}

</style>
