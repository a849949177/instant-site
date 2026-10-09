<template>
  <div v-if="customDomainMode" class="site-view min-h-screen">
    <div v-if="loading" class="fixed inset-0 flex items-center justify-center bg-gray-50 z-[999]">
      <div class="text-center">
        <svg class="animate-spin text-5xl text-indigo-500 mb-4" viewBox="0 0 24 24" fill="none" width="1em" height="1em">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25"></circle>
          <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" class="opacity-75"></path>
        </svg>
        <div class="text-gray-500">加载中...</div>
      </div>
    </div>

    <div v-else-if="!site" class="min-h-screen flex items-center justify-center bg-white">
      <div class="text-center max-w-md mx-auto px-6">
        <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gray-100 flex items-center justify-center">
          <svg class="text-4xl text-gray-400" viewBox="0 0 24 24" fill="none" width="1em" height="1em">
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path>
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">站点不存在</h2>
        <p class="text-gray-500 mb-8">该站点未配置或已被删除</p>
      </div>
    </div>

    <div v-else id="site-render-root" class="min-h-screen">
    </div>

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
      <button @click="goEdit" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10 text-sm px-3 py-1.5 rounded-lg border">
        编辑
      </button>
      <button @click="goChangeTpl" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10 text-sm px-3 py-1.5 rounded-lg border">
        换模板
      </button>
      <button @click="exportZip" class="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10 text-sm px-3 py-1.5 rounded-lg border">
        导出
      </button>
    </div>
  </div>

  <router-view v-else />
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { Site } from '@/types'
import { getSiteByCurrentDomain, getSiteBySlug } from '@/stores/siteStore'
import { renderTemplate } from '@/templates'
import { packSiteToZip } from '@/utils/zipPacker'
import { checkAuth } from '@/stores/authStore'

const router = useRouter()

const customDomainMode = ref(false)
const loading = ref(true)
const site = ref<Site | null>(null)
const showAdminBar = ref(false)

async function detectAndLoad() {
  loading.value = true
  site.value = null
  showAdminBar.value = false

  const pathname = window.location.pathname
  const isDeleteAccountPath = /^\/delete-account\/?$/.test(pathname)
  const isSiteViewPath = /^\/s\//.test(pathname)

  if (isDeleteAccountPath || isSiteViewPath) {
    customDomainMode.value = false
    loading.value = false
    return
  }

  const s = await getSiteByCurrentDomain()
  if (s) {
    customDomainMode.value = true
    site.value = s
    try {
      showAdminBar.value = await checkAuth()
    } catch {
      showAdminBar.value = false
    }
    loading.value = false
    await nextTick()
    renderToDom()
  } else {
    customDomainMode.value = false
    loading.value = false
  }
}

function renderToDom() {
  const root = document.getElementById('site-render-root')
  if (!root || !site.value) return
  const fullHtml = renderTemplate(site.value)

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

  const bodyMatch = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/)
  const bodyContent = bodyMatch ? bodyMatch[1] : fullHtml
  root.innerHTML = bodyContent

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

async function exportZip() {
  if (!site.value) return
  try {
    await packSiteToZip(site.value)
    ElMessage.success('已导出压缩包')
  } catch (e) {
    ElMessage.error('导出失败')
  }
}

onMounted(detectAndLoad)
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}
.admin-bar button {
  font-family: inherit;
}
</style>
