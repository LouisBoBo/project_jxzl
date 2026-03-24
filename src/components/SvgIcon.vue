<template>
  <svg class="icon" aria-hidden="true">
    <use :xlink:href="'#' + iconClass" class="useIcon"></use>
  </svg>
</template>
<script>
export default {
  name: "SvgIcon",
  props: {
    iconClass: {
      require: true,
      type: String,
    },
  },
};
</script>
<style lang="scss" scoped>
.icon {
  width: 22px;
  height: 22px; //宽高可设成100% 这样可以根据父级元素改变图标大小
  fill: currentColor;
  overflow: hidden;
}

.useIcon {
  color: #6b7a99;
}
</style>
