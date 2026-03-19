<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getSiteList } from "../../api/site";
import { login } from "../../api/auth";
import { setToken, removeToken, getToken } from "../../utils/request";

const sites = ref<any[]>([]);
const isLoggedIn = ref(false);
const loginForm = ref({
  username: "",
  password: "",
});
const loading = ref(false);
const errorMessage = ref("");

const handleLogin = async () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    errorMessage.value = "请输入用户名和密码";
    return;
  }

  loading.value = true;
  errorMessage.value = "";

  try {
    const res = await login(loginForm.value);
    if (res.success && res.token) {
      setToken(res.token);
      isLoggedIn.value = true;
      console.log("登录成功:", res);
    } else {
      errorMessage.value = res.message || "登录失败";
    }
  } catch (error) {
    console.error("登录错误:", error);
    errorMessage.value = "登录失败，请检查网络连接";
  } finally {
    loading.value = false;
  }
};

const handleLogout = () => {
  removeToken();
  isLoggedIn.value = false;
  loginForm.value = { username: "", password: "" };
};

const fetchSites = async () => {
  try {
    const res = await getSiteList();
    console.log("Site list:", res);
    sites.value = Array.isArray(res) ? res : (res as any).data || [];
  } catch (error) {
    console.error("Error fetching sites:", error);
  }
};

onMounted(() => {
  const token = getToken();
  if (token) {
    isLoggedIn.value = true;
    fetchSites();
  }
});
</script>

<template>
  <div>
    <div v-if="!isLoggedIn" class="login-container">
      <h2>用户登录</h2>
      <div class="login-form">
        <div class="form-item">
          <label>用户名：</label>
          <input
            v-model="loginForm.username"
            type="text"
            placeholder="请输入用户名"
            @keyup.enter="handleLogin"
          />
        </div>
        <div class="form-item">
          <label>密码：</label>
          <input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            @keyup.enter="handleLogin"
          />
        </div>
        <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
        <button @click="handleLogin" :disabled="loading" class="login-btn">
          {{ loading ? "登录中..." : "登录" }}
        </button>
      </div>
      <div class="hint">测试账号：admin / admin123</div>
    </div>

    <div v-else class="main-container">
      <div class="header">
        <h2>Site List</h2>
        <button @click="handleLogout" class="logout-btn">退出登录</button>
      </div>
      <ul v-if="sites.length">
        <li v-for="site in sites" :key="site.id || site.name">
          {{ site.name }} - {{ site.url }}
        </li>
      </ul>
      <p v-else>Loading or no data...</p>
      <button @click="fetchSites">Refresh List</button>
      <router-link
        to="/user"
        style="margin-left: 10px; text-decoration: none; color: #42b883"
        >用户管理</router-link
      >
    </div>
  </div>
</template>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 30px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.login-container h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item label {
  font-weight: bold;
  color: #555;
}

.form-item input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-item input:focus {
  outline: none;
  border-color: #42b883;
}

.error-message {
  color: #ff4444;
  font-size: 14px;
  text-align: center;
}

.login-btn {
  padding: 12px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover:not(:disabled) {
  background-color: #3aa876;
}

.login-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.hint {
  margin-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #999;
}

.main-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.logout-btn {
  padding: 8px 16px;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background-color: #cc0000;
}
</style>