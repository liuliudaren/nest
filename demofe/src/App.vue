﻿<script setup lang="ts">
import HelloWorld from "./components/HelloWorld.vue";
import { ref, onMounted } from "vue";
import { getSiteList, findSite, findAll1, findAll2, create } from "./api/site";
import { testItem } from "./api/user";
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

onMounted(() => {});
</script>

<template>
  <router-view></router-view>
</template>

<style scoped></style>
