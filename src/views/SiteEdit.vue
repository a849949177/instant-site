<template>
  <div class="max-w-3xl mx-auto">
    <div class="mb-8 flex items-center gap-3">
      <el-button circle @click="$router.back()">
        <el-icon><ArrowLeft /></el-icon>
      </el-button>
      <div>
        <h1 class="text-2xl font-bold text-gray-800">编辑站点信息</h1>
        <p class="text-gray-500 text-sm">修改站点基础信息</p>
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

    <div v-else class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
      <div class="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
        <img :src="site.appIcon" class="w-14 h-14 rounded-2xl object-cover border-2 border-gray-100 shadow" />
        <div>
          <div class="font-bold text-gray-800 text-lg">{{ site.siteName }}</div>
          <div class="text-xs text-gray-400">访问路径: /s/{{ site.slug }}</div>
        </div>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
        label-position="right"
      >
        <el-form-item label="站点名称" prop="siteName">
          <el-input v-model="form.siteName" size="large" maxlength="24" show-word-limit />
        </el-form-item>

        <el-form-item label="APP下载链接" prop="appDownloadUrl">
          <el-input v-model="form.appDownloadUrl" size="large" clearable />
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
          </div>
          <div class="text-xs text-gray-400 mt-2 ml-[120px]">
            当前图标:
            <img v-if="form.appIcon" :src="form.appIcon" class="inline-block w-10 h-10 rounded-lg object-cover ml-2 align-middle border border-gray-200" />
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
                用于 AdMob / 广告变现平台验证（部署到 /static/{slug}/app-ads.txt）
              </span>
            </div>
          </div>
        </el-form-item>
      </el-form>

      <div class="mt-8 flex justify-end gap-3">
        <el-button size="large" @click="$router.back()">取消</el-button>
        <el-button size="large" type="primary" :loading="saving" @click="save">
          保存修改
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { ArrowLeft, Loading, UploadFilled } from '@element-plus/icons-vue'
import type { Site } from '@/types'
import { getSite, updateSite } from '@/stores/siteStore'
import { compressImageFile } from '@/utils/image'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const saving = ref(false)
const site = ref<Site | null>(null)
const formRef = ref<FormInstance>()
const iconInput = ref<HTMLInputElement>()
const adsInput = ref<HTMLInputElement>()

const presetIcons = [
  '/assets/images/app-icon-01-clapper.png',
  '/assets/images/app-icon-02-goldplay.png',
  '/assets/images/app-icon-03-kawaii.png',
  '/assets/images/app-icon-04-neonmystery.png',
  '/assets/images/app-icon-05-warmhome.png',
  '/assets/images/app-icon-06-classicgold.png'
]

const form = reactive({
  siteName: '',
  appDownloadUrl: '',
  appIcon: '',
  privacyUrl: '',
  supportEmail: '',
  adsTxtContent: '',
  customDomain: ''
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

async function save() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid || !site.value) return
  saving.value = true
  try {
    const result = await updateSite(site.value.id, {
      siteName: form.siteName,
      appDownloadUrl: form.appDownloadUrl,
      appIcon: form.appIcon,
      privacyUrl: form.privacyUrl || undefined,
      supportEmail: form.supportEmail || undefined,
      adsTxtContent: form.adsTxtContent || undefined,
      customDomain: (form.customDomain?.trim().toLowerCase() ?? '') || ''
    })
    if (result) {
      ElMessage.success('保存成功')
      router.push('/')
    } else {
      ElMessage.error('保存失败')
    }
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const id = route.params.id as string
  const s = await getSite(id)
  site.value = s
  if (s) {
    form.siteName = s.siteName
    form.appDownloadUrl = s.appDownloadUrl
    form.appIcon = s.appIcon
    form.privacyUrl = s.privacyUrl || ''
    form.supportEmail = s.supportEmail || ''
    form.adsTxtContent = s.adsTxtContent || ''
    form.customDomain = s.customDomain || ''
  }
  loading.value = false
})
</script>
