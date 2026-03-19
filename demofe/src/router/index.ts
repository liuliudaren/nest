import { createRouter, createWebHistory } from "vue-router";
import Layout from "../layout/index.vue";
import Home from "../pages/home/index.vue";
import UserPage from "../pages/user/index.vue";
import Login from "../login/index.vue";
import Site from "../site/index.vue";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/aaa",
    component: Layout,
    children: [
      {
        path: "",
        name: "Home",
        component: Home,
      },
      {
        path: "user",
        name: "User",
        component: UserPage,
      },
      {
        path: "site",
        name: "Site",
        component: Site,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  // 不需要登录的页面
  if (to.path === "/login") {
    next();
    return;
  }

  // 需要登录的页面
  // if (!token) {
  //   next("/login");
  //   return;
  // }

  next();
});

export default router;
