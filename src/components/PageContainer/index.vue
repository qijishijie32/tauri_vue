<template>
  <!--
    通用页面容器组件
    提供统一的页面内边距、标题栏与内容区样式
    用法：
      <page-container title="页面标题">
        <template slot="actions">
          <el-button>操作</el-button>
        </template>
        <div>页面内容</div>
      </page-container>
  -->
  <div class="page-container">
    <!-- 页面头部 -->
    <div v-if="title || $slots.actions" class="page-container__header">
      <h2 v-if="title" class="page-container__title">{{ title }}</h2>
      <div v-if="$slots.actions" class="page-container__actions">
        <slot name="actions" />
      </div>
    </div>

    <!-- 页面内容区 -->
    <div class="page-container__content">
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: 'PageContainer',
  props: {
    /**
     * 页面标题（显示在页面顶部）
     */
    title: {
      type: String,
      default: '',
    },
  },
}
</script>

<style lang="scss" scoped>
.page-container {
  // 撑满 AppMain 的滚动区域
  min-height: 100%;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__title {
    font-size: 18px;
    font-weight: 600;
    color: $text-primary;
    line-height: 1.4;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__content {
    // 内容区撑满，子组件可按需添加卡片
  }
}
</style>
