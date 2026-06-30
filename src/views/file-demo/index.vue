<template>
  <page-container title="文件操作演示">
    <!-- 非 Tauri 环境提示 -->
    <el-alert
      v-if="!isTauriEnv"
      title="桌面应用功能受限"
      description="文件读写、对话框、系统通知等功能需要在 Tauri 桌面应用环境中运行（pnpm tauri:dev）。当前浏览器环境下这些功能不可用。"
      type="warning"
      show-icon
      :closable="false"
      style="margin-bottom: 16px"
    />

    <!-- 文件操作卡片 -->
    <el-card shadow="never" class="file-card">
      <div slot="header">文件读取</div>

      <!-- 选择文件 -->
      <div class="action-row">
        <el-input
          v-model="filePath"
          placeholder="文件路径（点击「选择文件」按钮选择）"
          clearable
          style="flex: 1"
          readonly
        />
        <el-button type="primary" icon="el-icon-folder-opened" @click="handleSelectFile" :disabled="!isTauriEnv">
          选择文件
        </el-button>
        <el-button type="success" icon="el-icon-document" @click="handleReadFile" :disabled="!isTauriEnv || !filePath" :loading="readLoading">
          读取内容
        </el-button>
      </div>

      <!-- 文件内容展示 -->
      <el-input
        v-model="fileContent"
        type="textarea"
        :rows="10"
        placeholder="文件内容将显示在此处…"
        style="margin-top: 12px"
      />
    </el-card>

    <!-- 文件保存卡片 -->
    <el-card shadow="never" class="file-card">
      <div slot="header">文件保存</div>

      <el-input
        v-model="saveContent"
        type="textarea"
        :rows="6"
        placeholder="在此输入要保存的内容…"
      />

      <div class="action-row" style="margin-top: 12px">
        <el-button type="primary" icon="el-icon-download" @click="handleSaveFile" :disabled="!isTauriEnv" :loading="saveLoading">
          选择保存位置并保存
        </el-button>
      </div>
    </el-card>

    <!-- 通知演示卡片 -->
    <el-card shadow="never" class="file-card">
      <div slot="header">系统通知演示</div>

      <div class="action-row">
        <el-input v-model="notifTitle" placeholder="通知标题" style="width: 200px" />
        <el-input v-model="notifBody" placeholder="通知内容" style="flex: 1" />
        <el-button type="warning" icon="el-icon-bell" @click="handleSendNotification" :loading="notifLoading">
          发送通知
        </el-button>
      </div>
    </el-card>
  </page-container>
</template>

<script>
import PageContainer from '@/components/PageContainer/index.vue'
import { isTauri } from '@/utils/tauri'
import { openFile, saveFile } from '@/utils/tauri/dialog'
import { readTextFile, writeTextFile } from '@/utils/tauri/fs'
import { sendNotification } from '@/utils/tauri/notification'

export default {
  name: 'FileDemoPage',
  components: { PageContainer },
  data() {
    return {
      isTauriEnv: isTauri(),
      // 文件读取
      filePath: '',
      fileContent: '',
      readLoading: false,
      // 文件保存
      saveContent: '这是一段示例文本，点击「选择保存位置并保存」按钮将其写入文件。',
      saveLoading: false,
      // 系统通知
      notifTitle: '来自 Tauri Vue2 框架的通知',
      notifBody: '这是一条系统通知示例！',
      notifLoading: false,
    }
  },
  methods: {
    // 选择文件
    async handleSelectFile() {
      const path = await openFile({
        multiple: false,
        filters: [
          { name: '文本文件', extensions: ['txt', 'md', 'json', 'yaml', 'toml', 'js', 'ts', 'vue', 'rs'] },
          { name: '所有文件', extensions: ['*'] },
        ],
      })
      if (path) {
        this.filePath = path
        this.fileContent = ''
      }
    },

    // 读取文件内容
    async handleReadFile() {
      if (!this.filePath) return
      this.readLoading = true
      try {
        this.fileContent = await readTextFile(this.filePath)
        this.$message.success('文件读取成功')
      } catch (e) {
        this.$message.error('读取失败：' + (e.message || e))
      } finally {
        this.readLoading = false
      }
    },

    // 保存文件
    async handleSaveFile() {
      this.saveLoading = true
      try {
        const savePath = await saveFile({
          filters: [
            { name: '文本文件', extensions: ['txt'] },
            { name: '所有文件', extensions: ['*'] },
          ],
          defaultPath: 'output.txt',
        })
        if (savePath) {
          await writeTextFile(savePath, this.saveContent)
          this.$message.success('文件保存成功：' + savePath)
        }
      } catch (e) {
        this.$message.error('保存失败：' + (e.message || e))
      } finally {
        this.saveLoading = false
      }
    },

    // 发送系统通知
    async handleSendNotification() {
      this.notifLoading = true
      try {
        await sendNotification(this.notifTitle, this.notifBody)
        this.$message.success('通知已发送')
      } catch (e) {
        this.$message.error('发送失败：' + (e.message || e))
      } finally {
        this.notifLoading = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.file-card {
  margin-bottom: 16px;
}

.action-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
