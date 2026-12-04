<template>
  <div>
    <div class="flex items-end justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-800 mb-2">我的站点</h1>
        <p class="text-gray-500">管理你创建的所有短剧官网站点</p>
      </div>
      <div v-if="sites.length > 0" class="text-sm text-gray-500">
        共 <span class="font-semibold text-indigo-600">{{ sites.length }}</span> 个站点
      </div>
    </div>

    <div v-if="loading" class="py-20 text-center text-gray-400">
      <el-icon class="text-4xl animate-spin mb-3"><Loading /></el-icon>
      <div>加载中...</div>
    </div>

    <div v-else-if="sites.length === 0" class="bg-white rounded-2xl border-2 border-dashed border-gray-200 py-24 text-center">
      <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
        <el-icon class="text-4xl text-indigo-500"><Menu /></el-icon>
      </div>
      <h3 class="text-xl font-bold text-gray-700 mb-2">还没有创建站点</h3>
      <p class="text-gray-500 mb-8">只需30秒，创建属于你的短剧官网</p>
      <router-link
        to="/create"
        class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-md hover:shadow-lg transition-all"
      >
        <el-icon><Plus /></el-icon>
        立即创建
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="site in sites"
        :key="site.id"
        class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
      >
        <div class="relative h-40 bg-gradient-to-br overflow-hidden">
          <iframe
            :srcdoc="getTemplatePreviewHtml(site)"
            class="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none absolute"
            sandbox="allow-scripts"
          ></iframe>
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

          <div class="absolute top-3 right-3 flex gap-2">
            <span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/90 text-gray-700 backdrop-blur-sm">
              {{ getTemplateName(site.templateId) }}
            </span>
          </div>

          <div class="absolute bottom-3 left-3 right-3 flex items-end gap-3">
            <img
              :src="site.appIcon"
              class="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-lg"
            />
            <div class="flex-1 min-w-0">
              <div class="text-white font-bold text-lg truncate drop-shadow">{{ site.siteName }}</div>
              <div class="text-white/80 text-xs truncate">
                <span v-if="site.customDomain" class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-500/80 text-white font-medium mr-1">
                  🌐 {{ site.customDomain }}
                </span>
                <span v-else>/{{ site.slug }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="p-4">
          <div class="text-xs text-gray-400 mb-4">
            更新于 {{ formatDate(site.updatedAt) }}
          </div>

          <div class="grid grid-cols-4 gap-2 action-grid">
            <el-button size="small" class="w-full flex-1 justify-center" @click="previewSite(site)">
              <el-icon class="mr-1"><View /></el-icon>
              访问
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" type="primary" plain @click="openNewTab(site)">
              <el-icon class="mr-1"><Link /></el-icon>
              新窗口
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" @click="editSite(site)">
              <el-icon class="mr-1"><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" @click="changeTemplate(site)">
              <el-icon class="mr-1"><Brush /></el-icon>
              换模板
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" type="primary" plain @click="copyDeleteAccountUrl(site)">
              <el-icon class="mr-1"><CopyDocument /></el-icon>
              注销链接
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" type="success" plain @click="copyAdsTxtUrl(site)">
              <el-icon class="mr-1"><CopyDocument /></el-icon>
              ads.txt
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" type="success" plain @click="exportZip(site)">
              <el-icon class="mr-1"><Download /></el-icon>
              导出ZIP
            </el-button>
            <el-button size="small" class="w-full flex-1 justify-center" type="danger" plain @click="removeSite(site)">
              <el-icon class="mr-1"><Delete /></el-icon>
              删除
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Loading, Menu, Plus, View, Link, Edit, Brush, Download, Delete, CopyDocument } from '@element-plus/icons-vue'
import type { Site } from '@/types'
import { getAllSites, deleteSite, getSite } from '@/stores/siteStore'
import { TEMPLATES, getTemplate, renderTemplate } from '@/templates'
import { packSiteToZip } from '@/utils/zipPacker'

const router = useRouter()
const sites = ref<Site[]>([])
const loading = ref(true)

async function loadSites() {
  loading.value = true
  try {
    sites.value = await getAllSites()
  } finally {
    loading.value = false
  }
}

function formatDate(ts: number) {
  return new Date(ts).toLocaleString('zh-CN', {
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
  })
}

function getTemplateName(id: string) {
  return getTemplate(id)?.name || '未知模板'
}

function getTemplatePreviewHtml(site: Site) {
  const html = renderTemplate(site)
  return html.replace('</head>', '<base target="_blank"></head>')
}

function previewSite(site: Site) {
  router.push(`/s/${site.slug}`)
}

function openNewTab(site: Site) {
  const url = router.resolve(`/s/${site.slug}`).href
  window.open(url, '_blank')
}

function editSite(site: Site) {
  router.push(`/edit/${site.id}`)
}

function changeTemplate(site: Site) {
  router.push(`/change-template/${site.id}`)
}

async function exportZip(site: Site) {
  try {
    const full = await getSite(site.id)
    await packSiteToZip(full || site)
    ElMessage.success(`已导出「${site.siteName}」站点压缩包`)
  } catch (e) {
    console.error(e)
    ElMessage.error('导出失败，请重试')
  }
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
      return true
    }
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.left = '-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    console.warn('clipboard copy failed', e)
    return false
  }
}

async function copyDeleteAccountUrl(site: Site) {
  const url = site.customDomain
    ? `https://${site.customDomain}/delete-account`
    : window.location.origin + router.resolve(`/s/${site.slug}/delete-account`).href
  const ok = await copyToClipboard(url)
  ElMessage[ok ? 'success' : 'error'](ok ? '注销账户链接已复制' : '复制失败，请手动复制')
}

async function copyAdsTxtUrl(site: Site) {
  const full = await getSite(site.id)
  if (!full?.adsTxtContent || !full.adsTxtContent.trim()) {
    ElMessage.warning('该站点尚未上传 app-ads.txt')
    return
  }
  if (site.customDomain) {
    const url = `https://${site.customDomain}/app-ads.txt`
    const ok = await copyToClipboard(url)
    ElMessage[ok ? 'success' : 'error'](ok ? `app-ads.txt 根路径链接已复制（${site.customDomain}）` : '复制失败，请手动复制')
    return
  }
  const path = `/static/${site.slug}/app-ads.txt`
  const url = window.location.origin + path
  const ok = await copyToClipboard(url)
  ElMessage[ok ? 'success' : 'error'](ok ? 'app-ads.txt 链接已复制（提示：建议绑定自定义域名后可访问根路径 /app-ads.txt）' : '复制失败，请手动复制')
}

async function removeSite(site: Site) {
  try {
    await ElMessageBox.confirm(
      `确定要删除站点「${site.siteName}」吗？此操作不可恢复。`,
      '删除确认',
      { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' }
    )
    await deleteSite(site.id)
    ElMessage.success('删除成功')
    await loadSites()
  } catch {
    // cancel
  }
}

onMounted(loadSites)
</script>

<style scoped>
.action-grid :deep(.el-button + .el-button) {
  margin-left: 0;
}
</style>
