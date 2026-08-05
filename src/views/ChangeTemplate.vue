<template>
  <div class="max-w-6xl mx-auto">
    <div class="mb-8 flex items-center gap-3">
      <el-button circle @click="$router.back()">
        <el-icon><ArrowLeft /></el-icon>
      </el-button>
      <div>
        <h1 class="text-2xl font-bold text-gray-800">更换模板</h1>
        <p class="text-gray-500 text-sm" v-if="site">
          当前站点：<span class="font-medium text-gray-700">{{ site.siteName }}</span>
          · 当前模板：<span class="font-medium text-indigo-600">{{ currentTplName }}</span>
        </p>
      </div>
    </div>

    <div v-if="loading" class="py-20 text-center text-gray-400">
      <el-icon class="text-4xl animate-spin mb-3"><Loading /></el-icon>
      <div>加载中...</div>
    </div>

    <div v-else-if="!site" class="py-20 text-center text-gray-400">
      <p>站点不存在</p>
      <el-button class="mt-4" @click="$router.push('/')">返回列表</el-button>
    </div>

    <div v-else>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <div
          v-for="tpl in TEMPLATES"
          :key="tpl.id"
          @click="selectedId = tpl.id"
          class="rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-300 bg-white"
          :class="selectedId === tpl.id
            ? 'border-indigo-500 shadow-xl scale-[1.02]'
            : site.templateId === tpl.id
              ? 'border-green-300 shadow-md'
              : 'border-gray-100 hover:border-gray-300 hover:shadow-md'"
        >
          <div class="relative h-44 bg-gray-50 overflow-hidden">
            <iframe
              :srcdoc="getPreview(tpl.id)"
              class="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
              sandbox="allow-scripts"
            ></iframe>
            <div
              v-if="selectedId === tpl.id"
              class="absolute top-2 right-2 w-7 h-7 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-lg"
            >
              <el-icon><Check /></el-icon>
            </div>
            <div
              v-else-if="site.templateId === tpl.id"
              class="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-green-500 text-white text-xs font-medium shadow"
            >
              当前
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

      <div class="sticky bottom-6 z-10 flex justify-center">
        <div class="bg-white/90 backdrop-blur-xl shadow-2xl rounded-2xl px-6 py-4 border border-gray-100 flex items-center gap-4">
          <div class="text-sm text-gray-500">
            已选择:
            <span class="font-bold text-gray-800 ml-1">{{ selectedTpl?.name || '无' }}</span>
            <span v-if="selectedId && selectedId !== site.templateId" class="text-yellow-600 ml-2">(新)</span>
          </div>
          <el-button size="large" @click="$router.back()">取消</el-button>
          <el-button
            size="large"
            type="primary"
            :disabled="!selectedId || selectedId === site.templateId"
            :loading="saving"
            @click="apply"
          >
            <el-icon class="mr-1"><Brush /></el-icon>
            应用此模板
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Loading, Check, Brush } from '@element-plus/icons-vue'
import type { Site } from '@/types'
import { getSite, updateSite } from '@/stores/siteStore'
import { TEMPLATES, getTemplate, renderTemplate } from '@/templates'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const saving = ref(false)
const site = ref<Site | null>(null)
const selectedId = ref('')

const currentTplName = computed(() => site.value ? getTemplate(site.value.templateId)?.name || '-' : '-')
const selectedTpl = computed(() => getTemplate(selectedId.value))

function makeImageUrl(p: string) {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(p)}&image_size=portrait_4_3`
}

function getPreview(tplId: string) {
  if (!site.value) return ''
  const demo: Site = {
    ...site.value,
    templateId: tplId
  }
  return renderTemplate(demo)
}

async function apply() {
  if (!site.value || !selectedId.value) return
  saving.value = true
  try {
    const r = await updateSite(site.value.id, { templateId: selectedId.value })
    if (r) {
      ElMessage.success('模板更换成功！')
      router.push('/')
    }
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const id = route.params.id as string
  const s = await getSite(id)
  site.value = s
  if (s) selectedId.value = s.templateId
  loading.value = false
})
</script>
