<script setup lang="ts">
import HelloWorld from "./components/HelloWorld.vue";
import { ref, onMounted } from "vue";
import { getSiteList, findSite, findAll1, findAll2, create } from "./api/site";
import { addUser as apiAddUser, getAllUser, testItem } from "./api/user";
import { login } from "./api/auth";
import { setToken, removeToken, getToken } from "./utils/request";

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

const fetchSite = async (id?: string) => {
  try {
    const res = await findAll1({
      a: 1,
      b: 2,
      c: 3,
    });
    console.log("findAll1:", res);
    const res1 = await findAll2({
      a: 1,
      b: 2,
      c: 3,
    });
    console.log("findAll2:", res1);
  } catch (error) {
    console.error("Error fetching site:", error);
  }
};

const createSite = async () => {
  try {
    const res = await create({
      name: "Test Site",
      url: "https://test.com",
    });
    console.log("create:", res);
  } catch (error) {
    console.error("Error creating site:", error);
  }
};
const arr = [
  {
    name: "小明",
    age: 18,
    sex: 1,
  },
  {
    name: "小丽",
    age: 18,
    sex: 2,
  },
  {
    name: "老赵",
    age: 33,
    sex: 2,
  },
  {
    name: "华子",
    age: 22,
    sex: 1,
  },
];

const userIndex = ref(0);

const addUser = async () => {
  if (userIndex.value >= arr.length) {
    console.log("All users have been added.");
    return;
  }

  const user = arr[userIndex.value];
  try {
    const res = await apiAddUser(user);
    console.log("User added:", res);
    userIndex.value++;
  } catch (error) {
    console.error("Error adding user:", user.name, error);
  }
};

const findAllUser = async () => {
  try {
    const res = await getAllUser();
    console.log("All users:", res);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

const testItem1 = async () => {
  try {
    const res = await testItem({
      name: "Test Item",
      age: 18,
      extraField: "3",
    });
    console.log("testItem:", res);
  } catch (error) {
    console.error("Error testing item:", error);
  }
};

onMounted(() => {
  fetchSites();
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
      <button @click="addUser" style="margin-left: 10px">Add Users</button>
      <button @click="findAllUser" style="margin-left: 10px">
        Get All Users
      </button>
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

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
