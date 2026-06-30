<template>
  <page-container title="系统信息">
    <!-- 加载状态 -->
    <div v-if="loading" v-loading="true" class="loading-placeholder"></div>

    <div v-else>
      <!-- 系统信息展示 -->
      <el-card shadow="never" class="info-card">
        <div slot="header">操作系统信息</div>
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="操作系统">{{ systemInfo.os_name }}</el-descriptions-item>
          <el-descriptions-item label="系统版本">{{ systemInfo.os_version }}</el-descriptions-item>
          <el-descriptions-item label="CPU 架构">{{ systemInfo.arch }}</el-descriptions-item>
          <el-descriptions-item label="逻辑 CPU 核数">{{ systemInfo.cpu_count }}</el-descriptions-item>
          <el-descriptions-item label="主机名" :span="2">{{ systemInfo.hostname }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- Greet 命令演示 -->
      <el-card shadow="never" class="info-card">
        <div slot="header">Rust Command 演示（greet）</div>
        <div class="greet-demo">
          <el-input
            v-model="greetName"
            placeholder="请输入你的名字"
            clearable
            style="width: 280px"
            @keyup.enter.native="handleGreet"
          />
          <el-button type="primary" @click="handleGreet" :loading="greetLoading">
            打招呼
          </el-button>
        </div>
        <div v-if="greetResult" class="greet-result">
          <i class="el-icon-s-comment"></i> {{ greetResult }}
        </div>
      </el-card>

      <!-- 非 Tauri 环境提示 -->
      <el-alert
        v-if="!isTauriEnv"
        title="当前在浏览器中运行"
        description="系统信息功能需要在 Tauri 桌面应用中运行（pnpm tauri:dev）。浏览器环境下显示模拟数据。"
        type="warning"
        show-icon
        :closable="false"
      />
    </div>
  </page-container>
</template>

<script>
import PageContainer from '@/components/PageContainer/index.vue'
import { getSystemInfo, greet } from '@/utils/tauri/invoke'
import { isTauri } from '@/utils/tauri'

export default {
  name: 'SystemInfoPage',
  components: { PageContainer },
  data() {
    return {
      loading: true,
      isTauriEnv: isTauri(),
      systemInfo: {
        os_name: '',
        os_version: '',
        arch: '',
        cpu_count: 0,
        hostname: '',
      },
      greetName: '',
      greetResult: '',
      greetLoading: false,
    }
  },
  async mounted() {
    await this.loadSystemInfo()
  },
  methods: {
    async loadSystemInfo() {
      this.loading = true
      try {
        if (isTauri()) {
          this.systemInfo = await getSystemInfo()
        } else {
          // 浏览器环境使用模拟数据
          this.systemInfo = {
            os_name: navigator.platform || 'browser',
            os_version: navigator.userAgent,
            arch: 'unknown',
            cpu_count: navigator.hardwareConcurrency || 0,
            hostname: 'localhost',
          }
        }
      } catch (e) {
        this.$message.error('获取系统信息失败：' + e.message)
      } finally {
        this.loading = false
      }
    },
    async handleGreet() {
      if (!this.greetName.trim()) {
        this.$message.warning('请输入名字')
        return
      }
      this.greetLoading = true
      try {
        this.greetResult = await greet(this.greetName.trim())
      } catch (e) {
        this.$message.error('调用 greet 命令失败：' + e.message)
      } finally {
        this.greetLoading = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.loading-placeholder {
  height: 200px;
}

.info-card {
  margin-bottom: 16px;
}

.greet-demo {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.greet-result {
  margin-top: 12px;
  padding: 12px 16px;
  background-color: #f0f9ff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
  color: #409eff;
  font-size: 14px;
  line-height: 1.5;
}
</style>
