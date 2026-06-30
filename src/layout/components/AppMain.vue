<template>
  <div class="app-main">
    <!-- 路由过渡动画 -->
    <transition name="fade-transform" mode="out-in">
      <router-view :key="$route.fullPath" />
    </transition>
  </div>
</template>

<script>
export default {
  name: 'AppMain',
}
</script>

<style lang="scss" scoped>
.app-main {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px;
  box-sizing: border-box;
  background-color: #f0f2f5;
}
</style>
