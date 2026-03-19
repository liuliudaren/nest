﻿<template>
  <div class="user-page">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <h2>用户管理</h2>
          <el-button type="primary" @click="handleAddUser">
            <el-icon><Plus /></el-icon>
            添加用户
          </el-button>
        </div>
      </template>

      <!-- 筛选条件 -->
      <div class="filter-container">
        <el-form :inline="true" :model="filterForm" class="demo-form-inline">
          <el-form-item label="姓名">
            <el-input v-model="filterForm.name" placeholder="请输入姓名" />
          </el-form-item>
          <el-form-item label="年龄">
            <el-input
              v-model.number="filterForm.age"
              placeholder="请输入年龄"
              type="number"
            />
          </el-form-item>
          <el-form-item label="性别">
            <el-select
              v-model="filterForm.sex"
              placeholder="请选择性别"
              style="width: 120px"
            >
              <el-option label="男" :value="1" />
              <el-option label="女" :value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="filterForm.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 用户列表 -->
      <el-table :data="users" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="age" label="年龄" />
        <el-table-column prop="sex" label="性别">
          <template #default="scope">
            {{
              scope.row.sex === 1 ? "男" : scope.row.sex === 0 ? "女" : "未知"
            }}
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="createdAt" label="创建时间" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" @click="handleEditUser(scope.row)">
              编辑
            </el-button>
            <el-button
              size="small"
              type="danger"
              @click="handleDeleteUser(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑用户弹窗 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form
        :model="userForm"
        :rules="rules"
        ref="userFormRef"
        label-width="80px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input
            v-model.number="userForm.age"
            placeholder="请输入年龄"
            type="number"
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select
            v-model="userForm.sex"
            placeholder="请选择性别"
            style="width: 100%"
          >
            <el-option label="男" :value="1" />
            <el-option label="女" :value="0" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import {
  addUser as apiAddUser,
  getAllUser,
  testItem,
  deleteUser,
  updateUser,
} from "../../api/user";
import { Plus } from "@element-plus/icons-vue";
import { ElMessage, ElMessageBox } from "element-plus";

// 数据
const users = ref<any[]>([]);
const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

// 筛选表单
const filterForm: any = reactive({
  name: "",
  age: "",
  sex: "",
  email: "",
});

// 弹窗
const dialogVisible = ref(false);
const dialogTitle = ref("添加用户");
const currentUserId = ref<number | null>(null);
const userForm: any = reactive({
  name: "",
  age: "",
  email: "",
  sex: "",
});
const userFormRef = ref();

// 验证规则
const rules = {
  name: [{ required: true, message: "请输入姓名", trigger: "blur" }],
  age: [
    { required: true, message: "请输入年龄", trigger: "blur" },
    { type: "number", message: "年龄必须是数字", trigger: "blur" },
  ],
  email: [
    { required: true, message: "请输入邮箱", trigger: "blur" },
    { type: "email", message: "请输入有效的邮箱", trigger: "blur" },
  ],
};

// 生命周期
onMounted(() => {
  fetchUsers();
});

// 获取用户列表
const fetchUsers = async (filters?: any) => {
  loading.value = true;
  try {
    const res: any = await getAllUser(filters);
    if (res.success) {
      users.value = res.data || [];
      total.value = users.value.length;
    }
  } catch (error) {
    console.error("获取用户列表失败:", error);
  } finally {
    loading.value = false;
  }
};

// 搜索
const handleSearch = () => {
  // 这里可以根据筛选条件过滤数据
  console.log("搜索条件:", filterForm);
  // 实际项目中应该调用后端接口
  fetchUsers(filterForm);
};

// 重置
const resetFilter = () => {
  Object.keys(filterForm).forEach((key) => {
    filterForm[key] = "";
  });
};

// 分页
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  fetchUsers();
};

const handleCurrentChange = (current: number) => {
  currentPage.value = current;
  fetchUsers();
};

// 添加用户
const handleAddUser = () => {
  dialogTitle.value = "添加用户";
  currentUserId.value = null;
  Object.keys(userForm).forEach((key) => {
    userForm[key] = "";
  });
  dialogVisible.value = true;
};

// 编辑用户
const handleEditUser = (user: any) => {
  dialogTitle.value = "编辑用户";
  currentUserId.value = user.id;
  Object.assign(userForm, user);
  dialogVisible.value = true;
};

// 删除用户
const handleDeleteUser = async (id: number) => {
  try {
    await ElMessageBox.confirm("确定要删除这个用户吗？", "删除确认", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    const res: any = await deleteUser(id);
    if (res.success) {
      ElMessage.success("删除成功");
      fetchUsers();
    } else {
      ElMessage.error(res.message || "删除失败");
    }
  } catch (error) {
    if (error !== "cancel") {
      console.error("删除失败:", error);
      ElMessage.error("删除失败");
    }
  }
};

// 提交表单
const handleSubmit = async () => {
  if (!userFormRef.value) return;

  userFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      try {
        // 处理性别字段
        const formData = { ...userForm };
        if (formData.sex === "") {
          delete formData.sex;
        }

        let res: any;
        if (currentUserId.value) {
          // 编辑用户
          res = await updateUser(currentUserId.value, formData);
          if (res.success) {
            ElMessage.success("更新成功");
          } else {
            ElMessage.error(res.message || "更新失败");
          }
        } else {
          // 添加用户
          res = await apiAddUser(formData);
          if (res.success) {
            ElMessage.success("添加成功");
          } else {
            ElMessage.error(res.message || "添加失败");
          }
        }

        if (res.success) {
          dialogVisible.value = false;
          fetchUsers();
        }
      } catch (error) {
        console.error("操作失败:", error);
        ElMessage.error("操作失败");
      }
    }
  });
};
</script>

<style scoped>
.user-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter-container {
  margin-bottom: 20px;
  padding: 10px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
