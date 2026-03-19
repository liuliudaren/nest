<template>
  <div class="site-page">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <h2>站点管理</h2>
        </div>
      </template>
      <div class="site-content">
        <el-empty description="站点管理功能开发中" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 站点管理功能开发中
</script>

<style scoped>
.site-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.site-content {
  min-height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>