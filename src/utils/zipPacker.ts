import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import type { Site } from '@/types'
import { renderTemplate } from '@/templates'

export async function packSiteToZip(site: Site): Promise<void> {
  const zip = new JSZip()
  const html = renderTemplate(site)

  zip.file('index.html', html)
  zip.file('README.txt', `站点：${site.siteName}\n生成时间：${new Date().toLocaleString()}\n\n部署说明：\n1. 将此压缩包所有文件上传到您的静态托管服务（Nginx / Vercel / Netlify / OSS等）\n2. 访问 index.html 即可\n\nAPP下载链接：${site.appDownloadUrl}`)

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `${site.siteName}-${site.slug}.zip`)
}

export function downloadSingleHtml(site: Site): void {
  const html = renderTemplate(site)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  saveAs(blob, `${site.siteName}-${site.slug}.html`)
}
