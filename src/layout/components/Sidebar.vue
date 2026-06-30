<template>
  <div
    class="sidebar-container"
    :class="{ 'sidebar-container--collapsed': sidebarCollapsed }"
  >
    <el-menu
      :default-active="activeMenu"
      :collapse="sidebarCollapsed"
      :collapse-transition="false"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409EFF"
      router
      unique-opened
      class="sidebar-menu"
    >
      <template v-for="route in menuRoutes">
        <el-menu-item :index="'/' + route.path" :key="route.path">
          <i :class="route.meta && route.meta.icon"></i>
          <span slot="title">{{ route.meta && route.meta.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Sidebar',
  computed: {
    ...mapGetters(['sidebarCollapsed']),
    // 当前激活的菜单项（根据当前路由路径匹配）
    activeMenu() {
      return this.$route.path
    },
    // 从路由表中提取侧边栏菜单项（过滤掉 hidden 的路由）
    menuRoutes() {
      const layout = this.$router.options.routes.find((r) => r.path === '/')
      if (!layout || !layout.children) return []
      return layout.children.filter((r) => !r.hidden)
    },
  },
}
</script>

<style lang="scss" scoped>
.sidebar-container {
  width: $sidebar-width;
  height: 100%;
  overflow: hidden;
  background-color: #304156;
  transition: width 0.28s;
  flex-shrink: 0;

  // 折叠状态下宽度变窄
  &--collapsed {
    width: $sidebar-collapsed-width;
  }
}

.sidebar-menu {
  // 菜单宽度跟随容器
  width: 100% !important;
  height: 100%;
  border-right: none;

  // 折叠时隐藏文字，只显示图标
  &:not(.el-menu--collapse) {
    width: $sidebar-width;
  }
}
</style>
