<template>
  <div class="max-w-6xl mx-auto">
    <div class="mb-8 flex items-start justify-between gap-4">
      <div>
        <div class="text-xs text-gray-400 mb-2">
          <router-link to="/" class="text-indigo-500 hover:underline">站点列表</router-link>
          <span class="mx-2">/</span>
          更换模板
        </div>
        <h1 class="text-3xl font-bold text-gray-800 mb-2">更换模板</h1>
        <p class="text-gray-500">为「{{ site?.siteName || '-' }}」选择新的官网模板</p>
      </div>
      <router-link
        to="/"
        class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
      >
        <el-icon><Back /></el-icon>
        返回列表
      </router-link>
    </div>

    <div v-loading="loading" class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <div v-if="site" class="mb-6 rounded-2xl bg-gray-50 border border-gray-100 p-5">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <img :src="site.appIcon" class="w-14 h-14 rounded-2xl object-cover border border-white shadow" />
            <div class="min-w-0">
              <div class="font-bold text-gray-800 text-lg truncate">{{ site.siteName }}</div>
              <div class="text-sm text-gray-500 truncate">当前模板：{{ currentTplName }}</div>
              <div class="text-xs text-gray-400 mt-1">访问路径：/s/{{ site.slug }}</div>
            </div>
          </div>
          <a
            :href="`/s/${site.slug}`"
            target="_blank"
            class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            <el-icon><View /></el-icon>
            查看当前站点
          </a>
        </div>
      </div>

      <h2 class="text-xl font-bold text-gray-800 mb-2">选择模板</h2>
      <p class="text-gray-500 mb-6">点击卡片即可切换预览，确认后应用到当前站点</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="tpl in TEMPLATES"
          :key="tpl.id"
          @click="selectedId = tpl.id"
          class="rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-300 bg-white"
          :class="selectedId === tpl.id
            ? 'border-indigo-500 shadow-xl scale-[1.02]'
            : 'border-gray-100 hover:border-gray-300 hover:shadow-md'"
        >
          <div class="relative h-44 bg-gray-50 overflow-hidden">
            <iframe
              :srcdoc="getPreview(tpl.id)"
              class="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
              sandbox="allow-same-origin"
            ></iframe>
            <div
              v-if="selectedId === tpl.id"
              class="absolute top-2 right-2 w-7 h-7 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-lg"
            >
              <el-icon><Check /></el-icon>
            </div>
          </div>
          <div class="p-4">
            <div class="flex items-center justify-between mb-1">
              <div class="font-bold text-gray-800">{{ tpl.name }}</div>
              <span class="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">{{ tpl.category }}</span>
            </div>
            <p class="text-sm text-gray-500 line-clamp-1">{{ tpl.description }}</p>
          </div>
        </div>
      </div>

      <div class="mt-8 flex justify-between gap-3">
        <el-button size="large" @click="$router.push('/')">
          <el-icon class="mr-1"><ArrowLeft /></el-icon>
          返回列表
        </el-button>
        <el-button
          size="large"
          type="primary"
          :disabled="!selectedId || !site || selectedId === site.templateId"
          :loading="saving"
          @click="apply"
        >
          <el-icon class="mr-1"><MagicStick /></el-icon>
          {{ selectedId && selectedId === site?.templateId ? '已是当前模板' : '确认更换模板' }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Back, Check, MagicStick, View } from '@element-plus/icons-vue'
import { TEMPLATES, getTemplate, renderTemplate } from '@/templates'
import { getSite, updateSite } from '@/stores/siteStore'
import type { Site } from '@/types'

const PRESET_POSTER_ASSETS = [
  '/assets/images/poster-01-urban-romance.png',
  '/assets/images/poster-02-costume.png',
  '/assets/images/poster-03-thriller.png',
  '/assets/images/poster-04-youth-sweet.png',
  '/assets/images/poster-05-revenge.png',
  '/assets/images/poster-06-xianxia.png'
]

const PRESET_SCREENSHOT_ASSETS = [
  '/assets/images/screenshot-01-player.png',
  '/assets/images/screenshot-02-category.png',
  '/assets/images/screenshot-03-homepage.png'
]

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const saving = ref(false)
const site = ref<Site | null>(null)
const selectedId = ref('')

const currentTplName = computed(() => site.value ? getTemplate(site.value.templateId)?.name || '-' : '-')

function getPreview(templateId: string) {
  if (!site.value) return ''
  const demoSite: Site = {
    ...site.value,
    templateId,
    generatedContent: {
      ...site.value.generatedContent,
      dramaPosters: site.value.generatedContent.dramaPosters?.length
        ? site.value.generatedContent.dramaPosters
        : PRESET_POSTER_ASSETS.slice(0, 4),
      dramaScreenshots: site.value.generatedContent.dramaScreenshots?.length
        ? site.value.generatedContent.dramaScreenshots
        : PRESET_SCREENSHOT_ASSETS
    }
  }
  return renderTemplate(demoSite)
}

async function apply() {
  if (!site.value || !selectedId.value || selectedId.value === site.value.templateId) return
  saving.value = true
  try {
    const updated = await updateSite(site.value.id, { templateId: selectedId.value })
    if (updated) {
      ElMessage.success('模板更换成功')
      router.push('/')
    }
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const id = route.params.id as string
  const data = await getSite(id)
  if (!data) {
    ElMessage.error('站点不存在')
    router.push('/')
    return
  }
  site.value = data
  selectedId.value = data.templateId
  loading.value = false
})
</script>
