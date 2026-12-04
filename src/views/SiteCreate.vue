<template>
  <div class="max-w-5xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">创建站点</h1>
      <p class="text-gray-500">只需三步，生成你的短剧官网</p>
    </div>

    <el-steps :active="step - 1" finish-status="success" simple class="mb-10">
      <el-step title="填写信息" />
      <el-step title="选择模板" />
      <el-step title="生成完成" />
    </el-steps>

    <!-- Step 1 -->
    <div v-show="step === 1" class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h2 class="text-xl font-bold text-gray-800 mb-6">基础信息</h2>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
        label-position="right"
      >
        <el-form-item label="站点名称" prop="siteName">
          <el-input
            v-model="form.siteName"
            placeholder="例如：剧多多、短剧宝、DramaBox"
            size="large"
            maxlength="24"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="APP下载链接" prop="appDownloadUrl">
          <el-input
            v-model="form.appDownloadUrl"
            placeholder="https://play.google.com/... 或 https://apps.apple.com/..."
            size="large"
            clearable
          />
        </el-form-item>

        <el-form-item label="站点图标" prop="appIcon">
          <div class="flex items-center gap-4 flex-wrap">
            <div
              v-for="(ic, idx) in presetIcons"
              :key="idx"
              @click="form.appIcon = ic"
              class="w-16 h-16 rounded-2xl cursor-pointer overflow-hidden border-3 transition-all"
              :class="form.appIcon === ic ? 'border-indigo-500 scale-110 shadow-lg' : 'border-transparent hover:scale-105'"
            >
              <img :src="ic" class="w-full h-full object-cover" />
            </div>

            <div
              class="w-16 h-16 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-indigo-400 hover:text-indigo-500 transition-colors text-gray-400"
              @click="triggerIconInput()"
            >
              <el-icon class="text-2xl"><UploadFilled /></el-icon>
            </div>
            <input
              ref="iconInput"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleIconUpload"
            />

            <div v-if="form.appIcon" class="flex items-center gap-2">
              <span class="text-sm text-gray-400">当前:</span>
              <img :src="form.appIcon" class="w-12 h-12 rounded-xl object-cover border border-gray-200" />
            </div>
          </div>
          <div class="text-xs text-gray-400 mt-2 ml-[120px]">
            建议尺寸 512×512 像素，PNG/JPG 格式
          </div>
        </el-form-item>

        <el-divider />

        <el-form-item label="隐私政策链接" prop="privacyUrl">
          <el-input
            v-model="form.privacyUrl"
            placeholder="https://your-domain.com/privacy-policy"
            size="large"
            clearable
          />
        </el-form-item>

        <el-form-item label="联系邮箱" prop="supportEmail">
          <el-input
            v-model="form.supportEmail"
            type="email"
            placeholder="support@example.com"
            size="large"
            clearable
          />
        </el-form-item>

        <el-form-item label="自定义域名" prop="customDomain">
          <el-input
            v-model="form.customDomain"
            placeholder="game.cdf68.com（选填，绑定后 https://此域名/app-ads.txt 可直接访问）"
            size="large"
            clearable
          />
          <div class="text-xs text-gray-400 mt-2">
            填写后请将该域名 A 记录解析到本服务器 IP
          </div>
        </el-form-item>

        <el-form-item label="app-ads.txt" prop="adsTxtContent">
          <div class="w-full">
            <div class="flex items-center gap-3 flex-wrap">
              <el-button size="large" @click="triggerAdsInput">
                <el-icon class="mr-1"><UploadFilled /></el-icon>
                {{ form.adsTxtContent ? '重新上传 app-ads.txt' : '上传 app-ads.txt' }}
              </el-button>
              <input
                ref="adsInput"
                type="file"
                accept=".txt,text/plain"
                class="hidden"
                @change="handleAdsUpload"
              />
              <span v-if="form.adsTxtContent" class="text-sm text-gray-500">
                已加载 {{ adsLineCount }} 行，{{ (form.adsTxtContent.length / 1024).toFixed(1) }} KB
              </span>
              <span v-else class="text-sm text-gray-400">
                用于 AdMob / 广告变现平台验证（上传后文件部署到 /static/{slug}/app-ads.txt）
              </span>
            </div>
          </div>
        </el-form-item>
      </el-form>

      <div class="mt-8 flex justify-end gap-3">
        <el-button size="large" @click="$router.back()">取消</el-button>
        <el-button size="large" type="primary" @click="nextStep">
          下一步：选择模板
          <el-icon class="ml-1"><ArrowRight /></el-icon>
        </el-button>
      </div>
    </div>

    <!-- Step 2 -->
    <div v-show="step === 2" class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <h2 class="text-xl font-bold text-gray-800 mb-2">选择模板</h2>
      <p class="text-gray-500 mb-6">选择一个适合你短剧风格的官网模板（创建后可随时更换）</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="tpl in TEMPLATES"
          :key="tpl.id"
          @click="form.templateId = tpl.id"
          class="rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-300 bg-white"
          :class="form.templateId === tpl.id
            ? 'border-indigo-500 shadow-xl scale-[1.02]'
            : 'border-gray-100 hover:border-gray-300 hover:shadow-md'"
        >
          <div class="relative h-44 bg-gray-50 overflow-hidden">
            <iframe
              :srcdoc="getTemplatePreview(tpl)"
              class="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
              sandbox="allow-scripts"
            ></iframe>
            <div
              v-if="form.templateId === tpl.id"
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
        <el-button size="large" @click="step = 1">
          <el-icon class="mr-1"><ArrowLeft /></el-icon>
          上一步
        </el-button>
        <el-button size="large" type="primary" :disabled="!form.templateId" @click="createSite">
          生成站点
          <el-icon class="ml-1"><MagicStick /></el-icon>
        </el-button>
      </div>
    </div>

    <!-- Step 3 -->
    <div v-show="step === 3" class="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
      <div v-if="creating" class="py-10">
        <el-icon class="text-6xl text-indigo-500 animate-spin mb-6"><Loading /></el-icon>
        <h2 class="text-xl font-bold text-gray-800 mb-2">正在生成站点...</h2>
        <p class="text-gray-500">请稍候</p>
      </div>

      <div v-else-if="createdSite">
        <div class="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-xl">
          <el-icon class="text-5xl text-white"><CircleCheckFilled /></el-icon>
        </div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">站点创建成功！</h2>
        <p class="text-gray-500 mb-8">「{{ createdSite.siteName }}」已就绪</p>

        <div class="bg-gray-50 rounded-2xl p-6 mb-8 max-w-xl mx-auto text-left">
          <div class="flex items-center gap-4 mb-4">
            <img :src="createdSite.appIcon" class="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow" />
            <div>
              <div class="font-bold text-gray-800 text-lg">{{ createdSite.siteName }}</div>
              <div class="text-sm text-gray-500">{{ getTemplateName(createdSite.templateId) }} 模板</div>
            </div>
          </div>
          <div class="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-200">
            <span class="text-sm text-gray-400 shrink-0">访问链接:</span>
            <span class="flex-1 truncate text-sm text-indigo-600 font-mono">{{ siteUrl }}</span>
            <el-button size="small" type="primary" plain @click="copyUrl">
              <el-icon class="mr-1"><CopyDocument /></el-icon>
              复制
            </el-button>
          </div>
        </div>

        <div class="flex flex-wrap justify-center gap-3">
          <el-button size="large" type="primary" @click="visitSite">
            <el-icon class="mr-1"><View /></el-icon>
            立即访问
          </el-button>
          <el-button size="large" @click="exportZip">
            <el-icon class="mr-1"><Download /></el-icon>
            导出HTML ZIP
          </el-button>
          <el-button size="large" @click="$router.push('/')">
            返回站点列表
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import {
  ArrowRight, ArrowLeft, UploadFilled, Check, MagicStick, Loading,
  CircleCheckFilled, View, Download, CopyDocument
} from '@element-plus/icons-vue'
import type { Site } from '@/types'
import { createSite as createSiteInStore } from '@/stores/siteStore'
import { compressImageFile } from '@/utils/image'
import { TEMPLATES, getTemplate, renderTemplate } from '@/templates'
import { packSiteToZip } from '@/utils/zipPacker'

const router = useRouter()
const step = ref(1)
const creating = ref(false)
const createdSite = ref<Site | null>(null)

const PRESET_ICON_ASSETS = [
  '/assets/images/app-icon-01-clapper.png',
  '/assets/images/app-icon-02-goldplay.png',
  '/assets/images/app-icon-03-kawaii.png',
  '/assets/images/app-icon-04-neonmystery.png',
  '/assets/images/app-icon-05-warmhome.png',
  '/assets/images/app-icon-06-classicgold.png'
]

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

const presetIcons = PRESET_ICON_ASSETS

const formRef = ref<FormInstance>()
const iconInput = ref<HTMLInputElement>()
const adsInput = ref<HTMLInputElement>()

const form = reactive({
  siteName: '',
  appDownloadUrl: '',
  appIcon: presetIcons[0],
  privacyUrl: '',
  supportEmail: '',
  adsTxtContent: '',
  customDomain: '',
  templateId: ''
})

const rules: FormRules = {
  siteName: [
    { required: true, message: '请输入站点名称', trigger: 'blur' },
    { min: 2, max: 24, message: '名称长度 2-24 字符', trigger: 'blur' }
  ],
  appDownloadUrl: [
    { type: 'url', message: '请输入合法的URL', trigger: 'blur' }
  ],
  appIcon: [
    { required: true, message: '请选择站点图标', trigger: 'change' }
  ],
  privacyUrl: [
    { type: 'url', message: '请输入合法的URL', trigger: 'blur' }
  ],
  supportEmail: [
    { type: 'email', message: '请输入合法的邮箱地址', trigger: 'blur' }
  ],
  customDomain: [
    {
      validator: (_rule, value, cb) => {
        if (!value) return cb()
        const v = value.trim().toLowerCase()
        if (v.includes('/') || v.startsWith('http')) return cb(new Error('请输入纯域名（不要包含 http:// 或 /）'))
        if (v !== encodeURIComponent(v)) return cb(new Error('域名格式不正确'))
        cb()
      },
      trigger: 'blur'
    }
  ]
}

const adsLineCount = computed(() => {
  if (!form.adsTxtContent) return 0
  return form.adsTxtContent.split(/\r?\n/).length
})

async function handleIconUpload(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    form.appIcon = await compressImageFile(file)
  } catch {
    ElMessage.error('图标处理失败，请更换图片重试')
  }
  input.value = ''
}

function triggerIconInput() {
  iconInput.value?.click()
}

function triggerAdsInput() {
  adsInput.value?.click()
}

function handleAdsUpload(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = ev => {
    const txt = ev.target?.result as string
    form.adsTxtContent = txt || ''
    ElMessage.success(`已加载 app-ads.txt (${file.size} bytes)`)
  }
  reader.readAsText(file, 'utf-8')
  input.value = ''
}

async function nextStep() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  step.value = 2
}

function getTemplatePreview(tpl: ReturnType<typeof getTemplate> & {}) {
  const demoSite: Site = {
    id: 'demo',
    slug: 'demo',
    siteName: form.siteName || 'My Drama App',
    appDownloadUrl: form.appDownloadUrl || 'https://example.com',
    appIcon: form.appIcon || presetIcons[0],
    templateId: tpl.id,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    generatedContent: {
      tagline: '海量短剧，随心看',
      description: '汇集全网超人气短剧，涵盖都市、古装、甜宠、逆袭、悬疑等多种题材。每日更新，高清画质，流畅播放。',
      highlights: ['海量短剧库：10000+精品短剧随心看', '每日更新：热门新剧抢先看', '高清播放：1080P蓝光画质', '离线缓存：没网也能看好剧'],
      dramaPosters: PRESET_POSTER_ASSETS.slice(0, 4),
      dramaScreenshots: PRESET_SCREENSHOT_ASSETS,
      testimonials: [
        { name: '王女士', text: '短剧太上头了！每天通勤都在看，根本停不下来！' },
        { name: '李先生', text: '作为短剧重度用户，这个APP剧多、更新快、还免费，简直是神仙软件！' },
        { name: '张小姐', text: '画质清晰播放流畅，我最爱的古装剧全都有！' }
      ]
    }
  }
  return renderTemplate(demoSite)
}

async function createSite() {
  if (!form.templateId) {
    ElMessage.warning('请先选择一个模板')
    return
  }
  creating.value = true
  step.value = 3
  try {
    createdSite.value = await createSiteInStore({
      siteName: form.siteName,
      appDownloadUrl: form.appDownloadUrl,
      appIcon: form.appIcon,
      templateId: form.templateId,
      privacyUrl: form.privacyUrl || undefined,
      supportEmail: form.supportEmail || undefined,
      adsTxtContent: form.adsTxtContent || undefined,
      customDomain: (form.customDomain?.trim().toLowerCase() ?? '') || ''
    })
  } catch (e) {
    console.error(e)
    ElMessage.error('创建失败，请重试')
    step.value = 2
  } finally {
    creating.value = false
  }
}

function getTemplateName(id: string) {
  return getTemplate(id)?.name || '-'
}

const siteUrl = computed(() => {
  if (!createdSite.value) return ''
  const route = router.resolve(`/s/${createdSite.value.slug}`)
  return window.location.origin + route.href
})

function copyUrl() {
  if (navigator.clipboard && siteUrl.value) {
    navigator.clipboard.writeText(siteUrl.value)
    ElMessage.success('链接已复制')
  }
}

function visitSite() {
  if (createdSite.value) router.push(`/s/${createdSite.value.slug}`)
}

async function exportZip() {
  if (!createdSite.value) return
  try {
    await packSiteToZip(createdSite.value)
    ElMessage.success('已导出压缩包')
  } catch (e) {
    ElMessage.error('导出失败')
  }
}
</script>
