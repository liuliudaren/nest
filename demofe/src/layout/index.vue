<template>
  <div class="layout-container">
    <!-- 左侧导航栏 -->
    <el-aside width="220px" class="layout-aside">
      <!-- 品牌Logo -->
      <div class="brand-logo">
        <h3>管理系统</h3>
      </div>

      <!-- 导航菜单 -->
      <el-menu
        :default-active="activeMenu"
        class="layout-menu"
        router
        :unique-opened="true"
        :collapse-transition="false"
      >
        <!-- 系统设置 -->
        <el-sub-menu index="system">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </template>
          <el-menu-item index="/aaa/user">
            <span>用户管理</span>
          </el-menu-item>
          <el-menu-item index="/aaa/site">
            <span>站点管理</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container class="layout-main">
      <!-- 内容区域 -->
      <el-main class="layout-content" style="position: relative">
        <div
          class="header-right"
          style="position: absolute; top: 10px; right: 10px"
        >
          <el-button @click="handleLogout" type="text">
            <el-icon><SwitchButton /></el-icon>
            <span>退出登录</span>
          </el-button>
        </div>
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  House,
  User,
  Collection,
  SwitchButton,
  Shop,
  Document,
  Service,
  Lightning,
  Cpu,
  MagicStick,
  Setting,
} from "@element-plus/icons-vue";
import { removeToken } from "../utils/request";
import { ElMessage } from "element-plus";

const route = useRoute();
const router = useRouter();

// 计算当前激活的菜单
const activeMenu = computed(() => {
  return route.path;
});

// 面包屑数据
const breadcrumbItems = ref([]);

// 更新面包屑
const updateBreadcrumb = (path: string) => {
  const pathMap: Record<string, string> = {
    "/": "首页",
    "/user": "用户管理",
    "/site": "站点管理",
  };

  const items = [];
  const pathSegments = path.split("/").filter(Boolean);

  pathSegments.forEach((segment, index) => {
    const currentPath = `/${pathSegments.slice(0, index + 1).join("/")}`;
    if (pathMap[currentPath]) {
      items.push({
        path: currentPath,
        label: pathMap[currentPath],
      });
    }
  });

  breadcrumbItems.value = items;
};

// 监听路由变化，更新面包屑
watch(
  () => route.path,
  (newPath) => {
    updateBreadcrumb(newPath);
  },
  { immediate: true },
);

// 退出登录
const handleLogout = () => {
  removeToken();
  ElMessage.success("退出登录成功");
  router.push("/login");
};
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
  font-family: "Microsoft YaHei", Arial, sans-serif;
}

.layout-aside {
  background-color: #f5f7fa;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  border-right: 1px solid #eaeaea;
}

.brand-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #eaeaea;
  background-color: #fff;
}

.brand-logo h3 {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.layout-menu {
  border-right: none;
  height: calc(100vh - 60px);
  margin-top: 0;
  background-color: #f5f7fa;
}

.layout-menu :deep(.el-sub-menu__title) {
  color: #333;
  height: 48px;
  line-height: 48px;
  margin: 0 10px;
  border-radius: 4px;
}

.layout-menu :deep(.el-sub-menu__title:hover) {
  background-color: rgba(24, 144, 255, 0.1);
}

.layout-menu :deep(.el-menu-item) {
  color: #666;
  height: 40px;
  line-height: 40px;
  margin: 0 20px;
  border-radius: 4px;
}

.layout-menu :deep(.el-menu-item.is-active) {
  color: #1890ff;
  background-color: rgba(24, 144, 255, 0.1);
}

.layout-menu :deep(.el-menu-item:hover) {
  color: #1890ff;
  background-color: rgba(24, 144, 255, 0.1);
}

.layout-menu :deep(.el-menu-item.is-active::before) {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 16px;
  background-color: #1890ff;
  border-radius: 0 2px 2px 0;
}

.layout-main {
  margin-left: 220px;
  width: calc(100vw - 220px);
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.layout-header {
  background-color: #fff;
  border-bottom: 1px solid #eaeaea;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header-left {
  flex: 1;
}

.header-right {
  display: flex;
  align-items: center;
}

.layout-content {
  flex: 1;
  /* overflow-y: auto; */
  padding: 20px;
  background-color: #f0f2f5;
  height: calc(100vh - 260px) !important;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
