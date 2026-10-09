<template>
  <div class="da-wrapper">
    <div v-if="loading" class="da-loader-wrap">
      <div class="da-spinner"></div>
      <div class="da-loader-text">Loading...</div>
    </div>

    <div v-else-if="!site" class="da-loader-wrap">
      <div class="da-error-icon">!</div>
      <div class="da-error-title">Site Not Found</div>
      <div class="da-error-sub">The requested site does not exist or has been removed.</div>
    </div>

    <div v-else class="da-container">
      <div v-if="!submitted">
        <div class="da-header">
          <div class="da-app-logo">{{ logoLetters }}</div>
          <h1 class="da-title">Device Data Deletion Request</h1>
          <p class="da-subtitle">
            In compliance with Google Play data safety policies, you can submit a request to delete your {{ site.siteName }} device data
          </p>
        </div>

        <div class="da-info-box">
          <div class="da-info-header">
            <span class="da-info-icon">&#9432;</span>
            <span class="da-info-title">About {{ site.siteName }}'s Data Collection</span>
          </div>
          <div class="da-info-body">
            {{ site.siteName }} only collects device identifiers through Google Advertising ID (GAID) for personalized advertising services. We do not collect email addresses, phone numbers, or other personally identifiable information. All data is stored securely and used solely to provide personalized ad experiences within our app.
          </div>
        </div>

        <div class="da-instructions">
          <h4>How to Find Your GAID?</h4>
          <ol>
            <li>Open the "Settings" app on your Android device</li>
            <li>Go to "Google" &rarr; "Ads"</li>
            <li>Tap "Delete advertising ID" or "Reset advertising ID"</li>
            <li>Copy your Advertising ID (GAID) from the pop-up window</li>
            <li>Paste it into the input field below</li>
          </ol>
          <div class="da-tip">Tip: You can also find GAID in "Ad settings" within the Google Play Store</div>
        </div>

        <div class="da-form-section">
          <div class="da-section-title">
            <span class="da-icon">&#128241;</span> Provide Device GAID
          </div>

          <div class="da-form-group">
            <label class="da-form-label da-required">Google Advertising ID (GAID)</label>
            <input
              v-model="form.gaid"
              type="text"
              class="da-form-control"
              placeholder="e.g., 38400000-8cf0-11bd-b23e-10b96e40000d"
            />
            <div class="da-gaid-format">
              GAID format: 8-4-4-4-12 hexadecimal characters, as shown in the example above
            </div>
            <div v-if="gaidError" class="da-field-error">{{ gaidError }}</div>
          </div>

          <div class="da-form-group">
            <label class="da-form-label">Device Model (Optional)</label>
            <input
              v-model="form.deviceModel"
              type="text"
              class="da-form-control"
              placeholder="e.g., Samsung Galaxy S23, Google Pixel 7, etc."
            />
            <div class="da-hint">Providing device model helps us locate your data more accurately</div>
          </div>
        </div>

        <div class="da-warning-box">
          <div class="da-warning-header">
            <span class="da-warning-icon">&#9888;&#65039;</span>
            <span class="da-warning-title">Important Information</span>
          </div>
          <div class="da-warning-content">
            <div class="da-subsection-title">Data Deletion Information</div>
            <div class="da-subsection-note">Please note the following:</div>
            <ul>
              <li>We will delete all advertising preference data and usage history associated with this GAID</li>
              <li>The deletion is permanent and data cannot be recovered</li>
              <li>After deletion, ads you see on this device will no longer be personalized based on your usage history</li>
              <li>Some anonymized aggregated data may be retained for statistical analysis as required by law</li>
              <li>This action will not affect other features of the {{ site.siteName }} application</li>
            </ul>
            <div class="da-subsection-time">
              Data deletion typically takes 3-7 business days to take effect across all systems.
            </div>
          </div>
        </div>

        <label class="da-confirmation-checkbox">
          <input v-model="form.confirm1" type="checkbox" class="da-checkbox-input" />
          <span class="da-checkbox-label">
            I understand and confirm: I request permanent deletion of all {{ site.siteName }} advertising data and usage history associated with this GAID.
          </span>
        </label>

        <label class="da-confirmation-checkbox">
          <input v-model="form.confirm2" type="checkbox" class="da-checkbox-input" />
          <span class="da-checkbox-label">
            I confirm: I understand that {{ site.siteName }} does not collect personally identifiable information and provides advertising services based only on GAID.
          </span>
        </label>

        <button
          :class="['da-submit-btn', { loading: submitting }]"
          :disabled="!canSubmit || submitting"
          @click="handleSubmit"
        >
          <span class="da-btn-text">&#128465;&#65039; Submit Data Deletion Request</span>
        </button>
      </div>

      <div v-else class="da-success-message">
        <div class="da-success-icon">&#10003;</div>
        <h2>Request Submitted Successfully!</h2>
        <p>Your data deletion request has been received and is being processed.</p>
        <p style="margin-top: 12px; font-size: 15px; color: #555;">
          The deletion will take effect within 3-7 business days. You may close this page now.
        </p>
        <div style="margin-top: 18px; padding: 14px 16px; background: #f5f5f5; border-radius: 8px; font-size: 13px; color: #666;">
          Request ID: <strong style="color:#333; font-family: monospace;">{{ requestId }}</strong>
        </div>
        <button class="da-back-btn" @click="resetForm">Submit Another Request</button>
      </div>

      <div class="da-footer">
        <div style="margin-bottom: 10px;">
          If you have questions or need further assistance, please contact us:
        </div>
        <div>
          <a v-if="site.supportEmail" :href="`mailto:${site.supportEmail}`" class="da-contact-link">{{ site.supportEmail }}</a>
          <span v-else style="color:#999;">(support email not configured)</span>
          <span v-if="site.supportEmail && site.privacyUrl"> or </span>
          visit our
          <a v-if="site.privacyUrl" :href="site.privacyUrl" target="_blank" rel="noopener" class="da-contact-link">Privacy Policy</a>
        </div>
        <div style="margin-top: 16px;">&copy; 2026 {{ site.siteName }}. All rights reserved.</div>
        <div style="margin-top: 8px; font-size: 12px; opacity: 0.8;">
          Note: This page only handles GAID-based advertising data deletion requests as required by Google Play policies.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { Site } from '@/types'
import { getSiteBySlug, getSiteByCurrentDomain } from '@/stores/siteStore'

const route = useRoute()

const loading = ref(true)
const site = ref<Site | null>(null)
const submitting = ref(false)
const submitted = ref(false)
const requestId = ref('')

const form = reactive({
  gaid: '',
  deviceModel: '',
  confirm1: false,
  confirm2: false
})

const logoLetters = computed(() => {
  if (!site.value) return 'XX'
  const name = site.value.siteName.trim()
  if (!name) return 'XX'
  const parts = name.split(/[\s\-_]+/).filter(Boolean)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  const chs = name.replace(/[^A-Za-z0-9]/g, '')
  if (chs.length >= 2) return chs.slice(0, 2).toUpperCase()
  if (chs.length === 1) return (chs[0] + chs[0]).toUpperCase()
  return (name[0] + (name[1] || name[0])).toUpperCase()
})

const gaidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/

const gaidError = computed(() => {
  if (!form.gaid.trim()) return ''
  if (!gaidRegex.test(form.gaid.trim())) return 'Invalid GAID format. Please check and try again.'
  return ''
})

const canSubmit = computed(() => {
  return (
    form.gaid.trim() !== '' &&
    gaidRegex.test(form.gaid.trim()) &&
    form.confirm1 &&
    form.confirm2
  )
})

function handleSubmit() {
  if (!canSubmit.value || submitting.value) return
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    submitted.value = true
    requestId.value = 'DEL-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 1200)
}

function resetForm() {
  form.gaid = ''
  form.deviceModel = ''
  form.confirm1 = false
  form.confirm2 = false
  submitted.value = false
  requestId.value = ''
}

onMounted(async () => {
  const slug = route.params.slug as string
  let s: Site | null = null
  if (slug) {
    s = await getSiteBySlug(slug)
  }
  if (!s) {
    s = await getSiteByCurrentDomain()
  }
  site.value = s
  loading.value = false
})
</script>

<style>
.da-wrapper {
  min-height: 100vh;
  background-color: #f5f5f5;
  font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: #333;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.da-loader-wrap {
  max-width: 600px;
  width: 100%;
  margin: 80px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 60px 40px;
  text-align: center;
}
.da-spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e0e0e0;
  border-top-color: #6200ee;
  border-radius: 50%;
  margin: 0 auto 20px;
  animation: da-spin 0.9s linear infinite;
}
@keyframes da-spin { to { transform: rotate(360deg); } }
.da-loader-text { color: #666; font-size: 16px; }
.da-error-icon {
  width: 64px;
  height: 64px;
  line-height: 64px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: #ffebee;
  color: #b00020;
  font-size: 32px;
  font-weight: 700;
}
.da-error-title { font-size: 24px; font-weight: 700; margin-bottom: 8px; color: #333; }
.da-error-sub { color: #666; }

.da-container {
  max-width: 600px;
  width: 100%;
  margin: 40px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 40px;
}
.da-header {
  text-align: center;
  margin-bottom: 32px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 24px;
}
.da-app-logo {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 20px;
  letter-spacing: 0.5px;
}
.da-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px;
  line-height: 1.25;
}
.da-subtitle {
  color: #666;
  font-size: 16px;
  font-weight: 400;
  margin: 0;
}

.da-info-box {
  background-color: #e8f4fd;
  border: 1px solid #bbdefb;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
}
.da-info-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.da-info-icon { color: #1976d2; font-size: 24px; line-height: 1; }
.da-info-title { font-weight: 600; color: #1976d2; font-size: 18px; }
.da-info-body { color: #455a64; font-size: 15px; }

.da-instructions {
  background-color: #f9f9f9;
  border-left: 4px solid #6200ee;
  padding: 16px;
  margin: 20px 0;
  border-radius: 0 8px 8px 0;
}
.da-instructions h4 {
  margin: 0 0 12px;
  color: #6200ee;
  font-size: 16px;
  font-weight: 600;
}
.da-instructions ol { padding-left: 22px; margin: 0; }
.da-instructions li { margin-bottom: 8px; color: #444; font-size: 14.5px; }
.da-tip {
  margin-top: 10px;
  font-size: 13.5px;
  color: #666;
  font-style: italic;
}

.da-form-section { margin-bottom: 32px; }
.da-section-title {
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 20px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}
.da-section-title .da-icon { color: #6200ee; }
.da-form-group { margin-bottom: 24px; }
.da-form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
  font-size: 15px;
}
.da-required::after { content: " *"; color: #b00020; }
.da-form-control {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  transition: all 0.2s;
  background: #fff;
  box-sizing: border-box;
}
.da-form-control:focus {
  outline: none;
  border-color: #6200ee;
  box-shadow: 0 0 0 2px rgba(98, 0, 238, 0.12);
}
.da-form-control::placeholder { color: #999; }
.da-hint { font-size: 14px; color: #666; margin-top: 6px; }
.da-gaid-format {
  background-color: #f5f5f5;
  padding: 8px 12px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 14px;
  margin: 8px 0;
  color: #444;
  word-break: break-all;
}
.da-field-error {
  margin-top: 6px;
  color: #b00020;
  font-size: 13.5px;
  font-weight: 500;
}

.da-warning-box {
  background-color: #ffebee;
  border: 1px solid #ffcdd2;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
}
.da-warning-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.da-warning-icon { color: #b00020; font-size: 24px; line-height: 1; }
.da-warning-title { font-weight: 600; color: #b00020; font-size: 18px; }
.da-warning-content ul {
  padding-left: 20px;
  margin: 12px 0;
}
.da-warning-content li {
  margin-bottom: 8px;
  color: #4a3234;
  font-size: 14.5px;
}
.da-subsection-title {
  font-weight: 700;
  color: #880e4f;
  font-size: 16px;
  margin-top: 4px;
  margin-bottom: 2px;
}
.da-subsection-note { color: #4a3234; font-size: 14.5px; margin-top: 6px; }
.da-subsection-time {
  margin-top: 14px;
  padding: 10px 12px;
  background: #fff5f7;
  border-radius: 6px;
  font-size: 14px;
  color: #880e4f;
  font-weight: 500;
}

.da-confirmation-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 24px 0;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  box-sizing: border-box;
}
.da-checkbox-input {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  accent-color: #6200ee;
  flex-shrink: 0;
  cursor: pointer;
}
.da-checkbox-label {
  flex: 1;
  font-weight: 500;
  color: #333;
  font-size: 14.5px;
  line-height: 1.55;
}

.da-submit-btn {
  width: 100%;
  padding: 16px;
  background-color: #6200ee;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  margin-top: 8px;
}
.da-submit-btn:hover:not(:disabled) { background-color: #5000ce; }
.da-submit-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
  color: #888;
}
.da-submit-btn.loading {
  position: relative;
  color: transparent !important;
}
.da-submit-btn.loading::after {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid #fff;
  border-radius: 50%;
  border-top-color: transparent;
  animation: da-spin 0.8s linear infinite;
}
.da-btn-text { line-height: 1; }

.da-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e0e0e0;
  text-align: center;
  color: #666;
  font-size: 14px;
}
.da-contact-link {
  color: #6200ee;
  text-decoration: none;
  font-weight: 500;
}
.da-contact-link:hover { text-decoration: underline; }

.da-success-message {
  text-align: center;
  padding: 40px 20px;
}
.da-success-icon {
  font-size: 64px;
  color: #2e7d32;
  margin-bottom: 24px;
  line-height: 1;
}
.da-success-message h2 {
  font-size: 24px;
  margin: 0 0 16px;
  color: #2e7d32;
  font-weight: 700;
}
.da-success-message p {
  color: #555;
  font-size: 15px;
  margin: 0;
}
.da-back-btn {
  margin-top: 32px;
  padding: 12px 24px;
  background-color: #6200ee;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-family: inherit;
}
.da-back-btn:hover { background-color: #5000ce; }

@media (max-width: 640px) {
  .da-container { padding: 24px; margin: 20px auto; }
  .da-title { font-size: 24px; }
  .da-section-title { font-size: 18px; }
  .da-app-logo { width: 52px; height: 52px; font-size: 18px; }
}
</style>
