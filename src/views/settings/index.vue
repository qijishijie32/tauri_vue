<template>
  <page-container title="设置">
    <div class="settings-page">
      <!-- 界面设置 -->
      <el-card shadow="never" class="settings-card">
        <div slot="header">界面设置</div>

        <el-form label-width="140px" size="small">
          <!-- 侧边栏折叠 -->
          <el-form-item label="默认折叠侧边栏">
            <el-switch
              v-model="sidebarCollapsedLocal"
              active-text="折叠"
              inactive-text="展开"
              @change="handleSidebarChange"
            />
          </el-form-item>

          <!-- 主题选择（示例） -->
          <el-form-item label="主题色">
            <el-radio-group v-model="selectedTheme" @change="handleThemeChange">
              <el-radio-button label="light">浅色</el-radio-button>
              <el-radio-button label="dark">深色（开发中）</el-radio-button>
            </el-radio-group>
          </el-form-item>

          <!-- 组件尺寸 -->
          <el-form-item label="组件默认尺寸">
            <el-select v-model="componentSize" placeholder="选择尺寸" @change="handleSizeChange">
              <el-option label="大（large）" value="large" />
              <el-option label="中（medium）" value="medium" />
              <el-option label="小（small）" value="small" />
              <el-option label="迷你（mini）" value="mini" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 其他设置 -->
      <el-card shadow="never" class="settings-card">
        <div slot="header">其他设置</div>
        <el-form label-width="140px" size="small">
          <el-form-item label="显示路由过渡动画">
            <el-switch v-model="enableTransition" />
          </el-form-item>
          <el-form-item label="记住窗口大小">
            <el-switch v-model="rememberWindowSize" />
            <span class="settings-tip">（下次启动时恢复上次窗口大小，需配合 Tauri 代码实现）</span>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 操作按钮 -->
      <div class="settings-actions">
        <el-button type="primary" @click="handleSave">保存设置</el-button>
        <el-button @click="handleReset">恢复默认</el-button>
      </div>
    </div>
  </page-container>
</template>

<script>
import PageContainer from '@/components/PageContainer/index.vue'
import { mapGetters } from 'vuex'
import { getItem, setItem } from '@/utils/storage'

export default {
  name: 'SettingsPage',
  components: { PageContainer },
  data() {
    return {
      // 侧边栏折叠（与 store 同步）
      sidebarCollapsedLocal: false,
      // 主题（light / dark）
      selectedTheme: 'light',
      // 组件尺寸
      componentSize: getItem('componentSize') || 'medium',
      // 路由过渡动画
      enableTransition: getItem('enableTransition') !== false,
      // 记住窗口大小
      rememberWindowSize: getItem('rememberWindowSize') === true,
    }
  },
  computed: {
    ...mapGetters(['sidebarCollapsed', 'theme']),
  },
  created() {
    // 从 store 初始化本地数据
    this.sidebarCollapsedLocal = this.sidebarCollapsed
    this.selectedTheme = this.theme || 'light'
  },
  methods: {
    // 侧边栏折叠状态变化：立即生效
    handleSidebarChange(val) {
      this.$store.dispatch('app/setSidebarCollapsed', val)
    },
    // 主题变化：立即生效
    handleThemeChange(val) {
      this.$store.dispatch('app/setTheme', val)
      if (val === 'dark') {
        this.$message.info('深色主题开发中，敬请期待')
      }
    },
    // 组件尺寸变化
    handleSizeChange(val) {
      setItem('componentSize', val)
      this.$message.success('组件尺寸设置已保存，刷新页面后生效')
    },
    // 保存所有设置
    handleSave() {
      setItem('enableTransition', this.enableTransition)
      setItem('rememberWindowSize', this.rememberWindowSize)
      this.$message.success('设置已保存')
    },
    // 恢复默认值
    handleReset() {
      this.sidebarCollapsedLocal = false
      this.selectedTheme = 'light'
      this.componentSize = 'medium'
      this.enableTransition = true
      this.rememberWindowSize = false
      this.handleSidebarChange(false)
      this.handleThemeChange('light')
      setItem('componentSize', 'medium')
      setItem('enableTransition', true)
      setItem('rememberWindowSize', false)
      this.$message.success('已恢复默认设置')
    },
  },
}
</script>

<style lang="scss" scoped>
.settings-page {
  max-width: 700px;
}

.settings-card {
  margin-bottom: 16px;
}

.settings-tip {
  margin-left: 8px;
  font-size: 12px;
  color: #909399;
}

.settings-actions {
  padding-top: 8px;
}
</style>
