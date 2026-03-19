<template>
  <div class="login-container">
    <div class="login-wrapper">
      <!-- 左侧图片区域 -->
      <div class="login-left">
        <div class="login-banner">
          <h1>管理系统</h1>
          <p>高效管理，智能办公</p>
          <div class="login-features">
            <div class="feature-item">
              <el-icon><Lock /></el-icon>
              <span>安全可靠</span>
            </div>
            <div class="feature-item">
              <el-icon><Cpu /></el-icon>
              <span>智能管理</span>
            </div>
            <div class="feature-item">
              <el-icon><Clock /></el-icon>
              <span>高效办公</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录表单 -->
      <div class="login-right">
        <div class="login-card">
          <div class="login-header">
            <h2>用户登录</h2>
            <p>欢迎回来，请登录您的账号</p>
          </div>
          <div class="login-form">
            <el-form
              :model="loginForm"
              :rules="rules"
              ref="loginFormRef"
              label-position="top"
            >
              <el-form-item prop="username">
                <el-input
                  v-model="loginForm.username"
                  placeholder="请输入用户名"
                  @keyup.enter="handleLogin"
                  size="large"
                  prefix-icon="User"
                />
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  placeholder="请输入密码"
                  @keyup.enter="handleLogin"
                  size="large"
                  prefix-icon="Lock"
                />
              </el-form-item>
              <div v-if="errorMessage" class="error-message">
                <el-icon class="error-icon"><Warning /></el-icon>
                {{ errorMessage }}
              </div>
              <el-form-item>
                <el-button
                  type="primary"
                  @click="handleLogin"
                  :loading="loading"
                  size="large"
                  style="width: 100%"
                >
                  {{ loading ? "登录中..." : "登录" }}
                </el-button>
              </el-form-item>
            </el-form>
            <div class="login-footer">
              <div class="hint">测试账号：admin / admin123</div>
              <div class="copyright">© 2026 管理系统</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { login } from "../api/auth";
import { setToken, getToken } from "../utils/request";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { Lock, Cpu, Clock, Warning, User } from "@element-plus/icons-vue";

const router = useRouter();
const loginFormRef = ref();
const loading = ref(false);
const errorMessage = ref("");
const loginForm = reactive({
  username: "",
  password: "",
});

const rules = {
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
};

// 进入页面时检测token
onMounted(() => {
  const token = getToken();
  if (token) {
    router.push("/aaa/user");
  }
});

const handleLogin = async () => {
  if (!loginFormRef.value) return;

  loginFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true;
      errorMessage.value = "";

      try {
        const res = await login(loginForm);
        if (res.success) {
          // 设置token为固定值1
          setToken(res.token);
          ElMessage.success("登录成功");
          router.push("/aaa/user");
        } else {
          errorMessage.value = res.message || "登录失败";
        }
      } catch (error) {
        console.error("登录错误:", error);
        errorMessage.value = "登录失败，请检查网络连接";
      } finally {
        loading.value = false;
      }
    }
  });
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  /* background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); */
  font-family: "Microsoft YaHei", Arial, sans-serif;
}

.login-wrapper {
  display: flex;
  width: 900px;
  height: 500px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  animation: fadeIn 0.5s ease-in-out;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  padding: 40px;
}

.login-banner {
  text-align: center;
}

.login-banner h1 {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 16px;
  animation: slideInLeft 0.6s ease-out;
}

.login-banner p {
  font-size: 16px;
  margin-bottom: 40px;
  opacity: 0.9;
  animation: slideInLeft 0.6s ease-out 0.2s both;
}

.login-features {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: slideInLeft 0.6s ease-out 0.4s both;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.feature-item el-icon {
  font-size: 20px;
}

.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 320px;
  animation: slideInRight 0.6s ease-out;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-header h2 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  color: #666;
}

.login-form {
  width: 100%;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ff4d4f;
  font-size: 14px;
  margin: 16px 0;
  padding: 12px;
  background-color: #fff1f0;
  border: 1px solid #ffccc7;
  border-radius: 4px;
  animation: shake 0.5s ease-in-out;
}

.error-icon {
  font-size: 16px;
}

.login-footer {
  margin-top: 24px;
  text-align: center;
}

.hint {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.copyright {
  font-size: 12px;
  color: #999;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-wrapper {
    flex-direction: column;
    width: 90%;
    height: auto;
  }

  .login-left {
    padding: 30px;
  }

  .login-right {
    padding: 30px;
  }

  .login-banner h1 {
    font-size: 24px;
  }

  .login-banner p {
    font-size: 14px;
  }
}
</style>
