<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>
/* 确保根元素占满全屏 */
#app {
  width: 100%;
  height: 100%;
}
</style>
