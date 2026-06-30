<template>
  <div class="navbar">
    <!-- 左侧：折叠/展开按钮 + 面包屑 -->
    <div class="navbar__left">
      <!-- 侧边栏折叠/展开按钮 -->
      <button class="toggle-btn" @click="toggleSidebar" :title="sidebarCollapsed ? '展开菜单' : '收起菜单'">
        <i :class="sidebarCollapsed ? 'el-icon-s-unfold' : 'el-icon-s-fold'"></i>
      </button>

      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item
          v-for="(item, index) in breadcrumbs"
          :key="index"
          :to="index < breadcrumbs.length - 1 ? item.path : undefined"
        >
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 右侧：用户信息下拉菜单 -->
    <div class="navbar__right">
      <el-dropdown trigger="click" @command="handleCommand">
        <div class="user-info">
          <!-- 头像（无头像时显示默认图标） -->
          <el-avatar
            v-if="userAvatar"
            :src="userAvatar"
            :size="28"
            class="user-avatar"
          />
          <el-avatar v-else :size="28" class="user-avatar user-avatar--default">
            <i class="el-icon-user"></i>
          </el-avatar>
          <span class="user-name">{{ userName }}</span>
          <i class="el-icon-arrow-down"></i>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="settings">
            <i class="el-icon-setting"></i> 设置
          </el-dropdown-item>
          <el-dropdown-item command="about">
            <i class="el-icon-info"></i> 关于
          </el-dropdown-item>
          <el-dropdown-item divided command="logout">
            <i class="el-icon-switch-button"></i> 退出
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Navbar',
  computed: {
    ...mapGetters(['sidebarCollapsed', 'userName', 'userAvatar']),
    // 根据当前路由的 matched 列表生成面包屑
    breadcrumbs() {
      const matched = this.$route.matched || []
      return matched
        .filter((r) => r.meta && r.meta.title)
        .map((r) => ({
          title: r.meta.title,
          path: r.path,
        }))
    },
  },
  methods: {
    toggleSidebar() {
      this.$store.dispatch('app/toggleSidebar')
    },
    handleCommand(command) {
      if (command === 'settings') {
        this.$router.push('/settings')
      } else if (command === 'about') {
        this.$router.push('/about')
      } else if (command === 'logout') {
        this.$store.dispatch('user/logout')
        this.$message.success('已退出登录')
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: $navbar-height;
  padding: 0 16px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  flex-shrink: 0;

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
    overflow: hidden;
  }

  &__right {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
}

.toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 18px;
  color: #606266;
  border-radius: 4px;
  flex-shrink: 0;
  transition: background-color 0.15s, color 0.15s;

  &:hover {
    background-color: #f2f3f5;
    color: #303133;
  }
}

.breadcrumb {
  font-size: 13px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: #606266;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.15s;

  &:hover {
    background-color: #f2f3f5;
  }
}

.user-avatar {
  background-color: #409eff;

  &--default {
    font-size: 16px;
  }
}

.user-name {
  font-size: 13px;
  color: #303133;
}
</style>
