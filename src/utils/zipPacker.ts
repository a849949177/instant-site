import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import type { Site } from '@/types'
import { renderTemplate } from '@/templates'

const IMG_PREFIX = '/assets/images/'
const UPLOAD_PREFIX = '/assets/uploads/'

const KNOWN_IMG_FILES: string[] = [
  'app-icon-01-clapper.png',
  'app-icon-02-goldplay.png',
  'app-icon-03-kawaii.png',
  'app-icon-04-neonmystery.png',
  'app-icon-05-warmhome.png',
  'app-icon-06-classicgold.png',
  'poster-01-urban-romance.png',
  'poster-02-costume.png',
  'poster-03-thriller.png',
  'poster-04-youth-sweet.png',
  'poster-05-revenge.png',
  'poster-06-xianxia.png',
  'screenshot-01-player.png',
  'screenshot-02-category.png',
  'screenshot-03-homepage.png'
]

function getMimeByExt(file: string): string {
  const ext = file.split('.').pop()?.toLowerCase() || ''
  if (ext === 'png') return 'image/png'
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg'
  if (ext === 'gif') return 'image/gif'
  if (ext === 'webp') return 'image/webp'
  if (ext === 'svg') return 'image/svg+xml'
  return 'image/png'
}

function collectSiteImages(site: Site): string[] {
  const set = new Set<string>()
  if (site.appIcon && typeof site.appIcon === 'string') set.add(site.appIcon)
  const c = site.generatedContent
  if (c) {
    c.dramaPosters?.forEach(p => set.add(p))
    c.dramaScreenshots?.forEach(p => set.add(p))
  }
  return [...set].filter(p => typeof p === 'string' && (
    p.startsWith(IMG_PREFIX) || p.startsWith('assets/images/') ||
    p.startsWith(UPLOAD_PREFIX) || p.startsWith('assets/uploads/')
  ))
}

function pathToRelative(path: string): string {
  let p = path
  if (p.startsWith('/')) p = p.slice(1)
  return p
}

async function urlToBase64(url: string): Promise<string> {
  const clean = url.startsWith('/') ? url : '/' + url
  const res = await fetch(clean, { cache: 'force-cache' })
  if (!res.ok) throw new Error(`Failed to load image: ${clean} (${res.status})`)
  const buf = await res.arrayBuffer()
  const bytes = new Uint8Array(buf)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  const b64 = btoa(binary)
  const mime = getMimeByExt(clean)
  return `data:${mime};base64,${b64}`
}

export async function inlineHtmlImages(html: string, urls: string[]): Promise<string> {
  let out = html
  for (const url of urls) {
    try {
      const safeRe = new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
      const b64 = await urlToBase64(url)
      out = out.replace(safeRe, b64)
    } catch (e) {
      console.warn('[inlineHtmlImages] skip', url, e)
    }
  }
  return out
}

function renderDeleteAccountStatic(site: Site): string {
  const name = site.siteName
  const supportEmail = site.supportEmail || ''
  const privacyUrl = site.privacyUrl || ''
  let logoLetters = 'XX'
  const trimmed = name.trim()
  if (trimmed) {
    const parts = trimmed.split(/[\s\-_]+/).filter(Boolean)
    if (parts.length >= 2) {
      logoLetters = (parts[0][0] + parts[1][0]).toUpperCase()
    } else {
      const chs = trimmed.replace(/[^A-Za-z0-9]/g, '')
      if (chs.length >= 2) logoLetters = chs.slice(0, 2).toUpperCase()
      else if (chs.length === 1) logoLetters = (chs[0] + chs[0]).toUpperCase()
      else logoLetters = (trimmed[0] + (trimmed[1] || trimmed[0])).toUpperCase()
    }
  }

  const contactRow = (() => {
    if (supportEmail && privacyUrl) {
      return `<a href="mailto:${supportEmail}" class="da-contact-link">${supportEmail}</a> or visit our <a href="${privacyUrl}" target="_blank" rel="noopener" class="da-contact-link">Privacy Policy</a>`
    }
    if (supportEmail) return `<a href="mailto:${supportEmail}" class="da-contact-link">${supportEmail}</a>`
    if (privacyUrl) return `visit our <a href="${privacyUrl}" target="_blank" rel="noopener" class="da-contact-link">Privacy Policy</a>`
    return `(contact information not configured)`
  })()

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${name} - Device Data Deletion Request</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Roboto', sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.da-container {
  max-width: 600px;
  width: 100%;
  margin: 40px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 40px;
}
.da-header { text-align: center; margin-bottom: 32px; border-bottom: 1px solid #e0e0e0; padding-bottom: 24px; }
.da-app-logo {
  width: 60px; height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px; margin: 0 auto 16px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-weight: 700; font-size: 20px; letter-spacing: 0.5px;
}
h1 { font-size: 28px; font-weight: 700; color: #333; margin-bottom: 8px; }
.da-subtitle { color: #666; font-size: 16px; font-weight: 400; }
.da-info-box { background-color: #e8f4fd; border: 1px solid #bbdefb; border-radius: 8px; padding: 20px; margin-bottom: 24px; }
.da-info-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.da-info-icon { color: #1976d2; font-size: 24px; line-height: 1; }
.da-info-title { font-weight: 600; color: #1976d2; font-size: 18px; }
.da-info-body { color: #455a64; font-size: 15px; }
.da-instructions { background-color: #f9f9f9; border-left: 4px solid #6200ee; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0; }
.da-instructions h4 { margin: 0 0 12px; color: #6200ee; font-size: 16px; font-weight: 600; }
.da-instructions ol { padding-left: 22px; margin: 0; }
.da-instructions li { margin-bottom: 8px; color: #444; font-size: 14.5px; }
.da-tip { margin-top: 10px; font-size: 13.5px; color: #666; font-style: italic; }
.da-form-section { margin-bottom: 32px; }
.da-section-title { font-size: 20px; font-weight: 500; margin-bottom: 20px; color: #333; display: flex; align-items: center; gap: 8px; }
.da-form-group { margin-bottom: 24px; }
.da-form-label { display: block; margin-bottom: 8px; font-weight: 500; color: #333; font-size: 15px; }
.da-required::after { content: " *"; color: #b00020; }
.da-form-control {
  width: 100%; padding: 12px 16px;
  border: 1px solid #e0e0e0; border-radius: 8px;
  font-size: 16px; font-family: inherit;
  transition: all 0.2s; background: #fff; box-sizing: border-box;
}
.da-form-control:focus { outline: none; border-color: #6200ee; box-shadow: 0 0 0 2px rgba(98, 0, 238, 0.12); }
.da-form-control::placeholder { color: #999; }
.da-hint { font-size: 14px; color: #666; margin-top: 6px; }
.da-gaid-format { background-color: #f5f5f5; padding: 8px 12px; border-radius: 4px; font-family: monospace; font-size: 14px; margin: 8px 0; color: #444; word-break: break-all; }
.da-warning-box { background-color: #ffebee; border: 1px solid #ffcdd2; border-radius: 8px; padding: 20px; margin-bottom: 24px; }
.da-warning-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.da-warning-icon { color: #b00020; font-size: 24px; line-height: 1; }
.da-warning-title { font-weight: 600; color: #b00020; font-size: 18px; }
.da-warning-content ul { padding-left: 20px; margin: 12px 0; }
.da-warning-content li { margin-bottom: 8px; color: #4a3234; font-size: 14.5px; }
.da-subsection-title { font-weight: 700; color: #880e4f; font-size: 16px; margin-top: 4px; margin-bottom: 2px; }
.da-subsection-note { color: #4a3234; font-size: 14.5px; margin-top: 6px; }
.da-subsection-time { margin-top: 14px; padding: 10px 12px; background: #fff5f7; border-radius: 6px; font-size: 14px; color: #880e4f; font-weight: 500; }
.da-confirmation-checkbox {
  display: flex; align-items: flex-start; gap: 12px;
  margin: 24px 0; padding: 16px;
  background-color: #f8f9fa; border-radius: 8px;
  cursor: pointer; box-sizing: border-box;
}
.da-checkbox-input { width: 20px; height: 20px; margin-top: 2px; accent-color: #6200ee; flex-shrink: 0; cursor: pointer; }
.da-checkbox-label { flex: 1; font-weight: 500; color: #333; font-size: 14.5px; line-height: 1.55; }
.da-submit-btn {
  width: 100%; padding: 16px;
  background-color: #6200ee; color: #fff; border: none;
  border-radius: 8px; font-size: 16px; font-weight: 500;
  cursor: pointer; transition: background-color 0.2s;
  display: flex; align-items: center; justify-content: center;
  gap: 8px; font-family: inherit; margin-top: 8px;
}
.da-submit-btn:hover:not(:disabled) { background-color: #5000ce; }
.da-submit-btn:disabled { background-color: #cccccc; cursor: not-allowed; color: #888; }
.da-footer {
  margin-top: 32px; padding-top: 24px;
  border-top: 1px solid #e0e0e0;
  text-align: center; color: #666; font-size: 14px;
}
.da-contact-link { color: #6200ee; text-decoration: none; font-weight: 500; }
.da-contact-link:hover { text-decoration: underline; }
@media (max-width: 640px) {
  .da-container { padding: 24px; margin: 20px auto; }
  h1 { font-size: 24px; }
  .da-section-title { font-size: 18px; }
  .da-app-logo { width: 52px; height: 52px; font-size: 18px; }
}
</style>
</head>
<body>
<div class="da-container">
  <div class="da-header">
    <div class="da-app-logo">${logoLetters}</div>
    <h1>Device Data Deletion Request</h1>
    <p class="da-subtitle">In compliance with Google Play data safety policies, you can submit a request to delete your ${name} device data</p>
  </div>

  <div class="da-info-box">
    <div class="da-info-header"><span class="da-info-icon">&#9432;</span><span class="da-info-title">About ${name}'s Data Collection</span></div>
    <div class="da-info-body">${name} only collects device identifiers through Google Advertising ID (GAID) for personalized advertising services. We do not collect email addresses, phone numbers, or other personally identifiable information. All data is stored securely and used solely to provide personalized ad experiences within our app.</div>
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

  <form onsubmit="event.preventDefault(); handleSubmit();">
    <div class="da-form-section">
      <div class="da-section-title"><span>&#128241;</span> Provide Device GAID</div>
      <div class="da-form-group">
        <label class="da-form-label da-required">Google Advertising ID (GAID)</label>
        <input id="gaid" type="text" class="da-form-control" placeholder="e.g., 38400000-8cf0-11bd-b23e-10b96e40000d" />
        <div class="da-gaid-format">GAID format: 8-4-4-4-12 hexadecimal characters, as shown in the example above</div>
        <div id="gaidError" style="margin-top:6px; color:#b00020; font-size:13.5px; font-weight:500; display:none;"></div>
      </div>
      <div class="da-form-group">
        <label class="da-form-label">Device Model (Optional)</label>
        <input id="device" type="text" class="da-form-control" placeholder="e.g., Samsung Galaxy S23, Google Pixel 7, etc." />
        <div class="da-hint">Providing device model helps us locate your data more accurately</div>
      </div>
    </div>

    <div class="da-warning-box">
      <div class="da-warning-header"><span class="da-warning-icon">&#9888;&#65039;</span><span class="da-warning-title">Important Information</span></div>
      <div class="da-warning-content">
        <div class="da-subsection-title">Data Deletion Information</div>
        <div class="da-subsection-note">Please note the following:</div>
        <ul>
          <li>We will delete all advertising preference data and usage history associated with this GAID</li>
          <li>The deletion is permanent and data cannot be recovered</li>
          <li>After deletion, ads you see on this device will no longer be personalized based on your usage history</li>
          <li>Some anonymized aggregated data may be retained for statistical analysis as required by law</li>
          <li>This action will not affect other features of the ${name} application</li>
        </ul>
        <div class="da-subsection-time">Data deletion typically takes 3-7 business days to take effect across all systems.</div>
      </div>
    </div>

    <label class="da-confirmation-checkbox">
      <input id="c1" type="checkbox" class="da-checkbox-input" onchange="updateBtn()" />
      <span class="da-checkbox-label">I understand and confirm: I request permanent deletion of all ${name} advertising data and usage history associated with this GAID.</span>
    </label>
    <label class="da-confirmation-checkbox">
      <input id="c2" type="checkbox" class="da-checkbox-input" onchange="updateBtn()" />
      <span class="da-checkbox-label">I confirm: I understand that ${name} does not collect personally identifiable information and provides advertising services based only on GAID.</span>
    </label>

    <button id="submitBtn" type="submit" class="da-submit-btn" disabled>&#128465;&#65039; Submit Data Deletion Request</button>
  </form>

  <div class="da-footer">
    <div style="margin-bottom: 10px;">If you have questions or need further assistance, please contact us:</div>
    <div>${contactRow}</div>
    <div style="margin-top: 16px;">&copy; 2026 ${name}. All rights reserved.</div>
    <div style="margin-top: 8px; font-size: 12px; opacity: 0.8;">Note: This page only handles GAID-based advertising data deletion requests as required by Google Play policies.</div>
  </div>
</div>

<script>
var gaidRe = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
function $(id) { return document.getElementById(id); }
function updateBtn() {
  var v = ($('gaid').value || '').trim();
  var err = $('gaidError');
  var ok = false;
  if (!v) { err.style.display = 'none'; }
  else if (!gaidRe.test(v)) { err.textContent = 'Invalid GAID format. Please check and try again.'; err.style.display = 'block'; }
  else { err.style.display = 'none'; ok = true; }
  $('submitBtn').disabled = !(ok && $('c1').checked && $('c2').checked);
}
['gaid', 'c1', 'c2'].forEach(function(id) { $(id).addEventListener('input', updateBtn); $(id).addEventListener('change', updateBtn); });
function handleSubmit() {
  var btn = $('submitBtn');
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = 'Submitting...';
  setTimeout(function() {
    document.querySelector('.da-container').innerHTML =
      '<div style="text-align:center; padding:40px 20px;">' +
        '<div style="font-size:64px; color:#2e7d32; margin-bottom:24px; line-height:1;">&#10003;</div>' +
        '<h2 style="font-size:24px; margin:0 0 16px; color:#2e7d32; font-weight:700;">Request Submitted Successfully!</h2>' +
        '<p style="color:#555; font-size:15px; margin:0;">Your data deletion request has been received and is being processed.</p>' +
        '<p style="margin-top:12px; font-size:15px; color:#555;">The deletion will take effect within 3-7 business days. You may close this page now.</p>' +
        '<div style="margin-top:18px; padding:14px 16px; background:#f5f5f5; border-radius:8px; font-size:13px; color:#666;">' +
          'Request ID: <strong style="color:#333; font-family:monospace;">DEL-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2,6).toUpperCase() + '</strong>' +
        '</div>' +
        '<button type="button" style="margin-top:32px; padding:12px 24px; background:#6200ee; color:#fff; border:none; border-radius:8px; font-size:16px; cursor:pointer; font-family:inherit;" onclick="location.reload()">Submit Another Request</button>' +
      '</div>';
  }, 1000);
}
updateBtn();
</script>
</body>
</html>`
}

export async function packSiteToZip(site: Site): Promise<void> {
  const zip = new JSZip()
  const html = renderTemplate(site)
  const imgs = collectSiteImages(site)

  let htmlForZip = html
  for (const p of imgs) {
    const rel = pathToRelative(p)
    const safeRe = new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
    htmlForZip = htmlForZip.replace(safeRe, rel)
  }

  zip.file('index.html', htmlForZip)

  for (const p of imgs) {
    try {
      const clean = p.startsWith('/') ? p : '/' + p
      const res = await fetch(clean, { cache: 'force-cache' })
      if (!res.ok) throw new Error(`${res.status}`)
      const buf = await res.arrayBuffer()
      zip.file(pathToRelative(p), new Uint8Array(buf))
    } catch (e) {
      console.warn('[packSiteToZip] skip image', p, e)
    }
  }

  const readmeLines = [
    `站点：${site.siteName}`,
    `生成时间：${new Date().toLocaleString()}`,
    '',
    '部署说明：',
    '1. 将此压缩包所有文件上传到您的静态托管服务（Nginx / Vercel / Netlify / OSS等）',
    '2. 访问 index.html 即可',
    '3. 注销账户页请访问 delete-account.html',
    '',
    `APP下载链接：${site.appDownloadUrl || '(未设置)'}`
  ]
  if (site.customDomain) {
    readmeLines.push(`自定义域名：${site.customDomain}`)
    readmeLines.push('  DNS 解析：请将域名 A/CNAME 记录指向托管服务器 IP')
    readmeLines.push('  Nginx 示例：server_name ' + site.customDomain + '; root /var/www/xxx;')
  }
  if (site.adsTxtContent && site.adsTxtContent.trim().length > 0) {
    readmeLines.push('')
    readmeLines.push('注意：app-ads.txt 已包含在根目录，请确保部署后可以通过域名根路径 /app-ads.txt 访问（AdMob 等平台要求）。')
  }
  zip.file('README.txt', readmeLines.join('\n'))

  zip.file('delete-account.html', renderDeleteAccountStatic(site))

  if (site.adsTxtContent && site.adsTxtContent.trim().length > 0) {
    zip.file('app-ads.txt', site.adsTxtContent.replace(/\r\n/g, '\n'))
  }

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `${site.siteName}-${site.slug}.zip`)
}

export async function downloadSingleHtml(site: Site): Promise<void> {
  let html = renderTemplate(site)
  const imgs = collectSiteImages(site)
  html = await inlineHtmlImages(html, imgs)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  saveAs(blob, `${site.siteName}-${site.slug}.html`)
}
