<template>
  <div class="admin-layout min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
            瞬
          </div>
          <div>
            <div class="text-xl font-bold text-gray-800">瞬站</div>
            <div class="text-xs text-gray-500 -mt-0.5">Instant Site</div>
          </div>
        </router-link>

        <div class="flex items-center gap-3">
          <el-dropdown trigger="click" @command="handleCommand">
            <div class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-sm font-bold shadow">
                {{ userInitial }}
              </div>
              <span class="text-sm font-medium text-gray-700 hidden md:inline">{{ currentUser || 'admin' }}</span>
              <el-icon class="text-gray-400 text-xs"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>
                  <el-icon class="mr-2"><User /></el-icon>
                  当前账号：{{ currentUser || 'admin' }}
                </el-dropdown-item>
                <el-dropdown-item divided command="logout">
                  <el-icon class="mr-2"><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <router-link
            to="/create"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <el-icon><Plus /></el-icon>
            新建站点
          </router-link>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="mt-20 py-8 border-t border-gray-200 text-center text-sm text-gray-400">
      © {{ new Date().getFullYear() }} 瞬站 Instant Site · 一键生成短剧官网
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, ArrowDown, User, SwitchButton } from '@element-plus/icons-vue'
import { logout, currentUser } from '@/stores/authStore'

const router = useRouter()

const userInitial = computed(() => {
  const u = currentUser.value || 'A'
  return u.charAt(0).toUpperCase()
})

async function handleCommand(cmd: string) {
  if (cmd === 'logout') {
    try {
      await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '退出',
        cancelButtonText: '取消',
        type: 'warning'
      })
      await logout()
      ElMessage.success('已退出登录')
      router.replace('/login')
    } catch {}
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
