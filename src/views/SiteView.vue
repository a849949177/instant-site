<template>
  <div class="site-view min-h-screen">
    <div v-if="loading" class="fixed inset-0 flex items-center justify-center bg-gray-50 z-[999]">
      <div class="text-center">
        <el-icon class="text-5xl text-indigo-500 animate-spin mb-4"><Loading /></el-icon>
        <div class="text-gray-500">加载中...</div>
      </div>
    </div>

    <div v-else-if="!site" class="min-h-screen flex items-center justify-center bg-white">
      <div class="text-center max-w-md mx-auto px-6">
        <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gray-100 flex items-center justify-center">
          <el-icon class="text-4xl text-gray-400"><WarningFilled /></el-icon>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">站点不存在</h2>
        <p class="text-gray-500 mb-8">该站点链接无效或已被删除</p>
        <router-link to="/" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors">
          <el-icon><HomeFilled /></el-icon>
          返回瞬站
        </router-link>
      </div>
    </div>

    <div v-else id="site-render-root" class="min-h-screen">
      <!-- Vue会通过v-html渲染完整HTML，包含head style和body内容 -->
    </div>

    <!-- 顶部浮动管理条 -->
    <div
      v-if="site && showAdminBar"
      class="admin-bar fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-black/85 backdrop-blur-xl text-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 border border-white/10"
    >
      <div class="flex items-center gap-2 px-2">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold">瞬</div>
        <div class="text-xs">
          <div class="opacity-60">正在管理</div>
          <div class="font-semibold leading-tight truncate max-w-[120px]">{{ site.siteName }}</div>
        </div>
      </div>
      <div class="w-px h-8 bg-white/10"></div>
      <el-button size="small" type="warning" plain @click="goEdit" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
        <el-icon class="mr-1"><Edit /></el-icon>
        编辑
      </el-button>
      <el-button size="small" type="primary" plain @click="goChangeTpl" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
        <el-icon class="mr-1"><Brush /></el-icon>
        换模板
      </el-button>
      <el-button size="small" type="success" plain @click="exportZip" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
        <el-icon class="mr-1"><Download /></el-icon>
        导出
      </el-button>
      <el-button size="small" text @click="goHome" class="!text-white/70 hover:!text-white">
        <el-icon><Back /></el-icon>
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Loading, WarningFilled, HomeFilled, Edit, Brush, Download, Back } from '@element-plus/icons-vue'
import type { Site } from '@/types'
import { getSiteBySlug } from '@/stores/siteStore'
import { renderTemplate } from '@/templates'
import { packSiteToZip } from '@/utils/zipPacker'
import { checkAuth } from '@/stores/authStore'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const site = ref<Site | null>(null)
const showAdminBar = ref(false)

async function loadSite() {
  loading.value = true
  site.value = null
  showAdminBar.value = false
  const slug = route.params.slug as string
  const s = await getSiteBySlug(slug)
  site.value = s
  loading.value = false

  if (s) {
    try {
      showAdminBar.value = await checkAuth()
    } catch {
      showAdminBar.value = false
    }
  }

  await nextTick()
  renderToDom()
}

function renderToDom() {
  const root = document.getElementById('site-render-root')
  if (!root || !site.value) return
  const fullHtml = renderTemplate(site.value)

  // 提取样式并注入head
  const styleMatch = fullHtml.match(/<style>([\s\S]*?)<\/style>/)
  const prevStyleId = 'site-view-injected-style'
  const prevStyle = document.getElementById(prevStyleId)
  if (prevStyle) prevStyle.remove()

  if (styleMatch) {
    const styleEl = document.createElement('style')
    styleEl.id = prevStyleId
    styleEl.textContent = styleMatch[1]
    document.head.appendChild(styleEl)
  }

  // 提取body内容
  const bodyMatch = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/)
  const bodyContent = bodyMatch ? bodyMatch[1] : fullHtml
  root.innerHTML = bodyContent

  // 处理 <title>
  const titleMatch = fullHtml.match(/<title>([^<]*)<\/title>/)
  if (titleMatch) {
    document.title = titleMatch[1]
  }
}

function goEdit() {
  if (site.value) router.push(`/edit/${site.value.id}`)
}

function goChangeTpl() {
  if (site.value) router.push(`/change-template/${site.value.id}`)
}

function goHome() {
  router.push('/')
}

async function exportZip() {
  if (!site.value) return
  try {
    await packSiteToZip(site.value)
    ElMessage.success('已导出压缩包')
  } catch (e) {
    ElMessage.error('导出失败')
  }
}

onMounted(loadSite)

watch(() => route.params.slug, () => {
  loadSite()
})
</script>

<style>
.admin-bar .el-button.is-text {
  padding: 6px;
}
</style>
