import { defineConfig } from 'vitepress'

const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/')
const isUserSite = repository?.toLowerCase() === `${owner.toLowerCase()}.github.io`
const base = process.env.VITEPRESS_BASE || (repository && !isUserSite ? `/${repository}/` : '/')

export default defineConfig({
  lang: 'zh-TW',
  title: 'Spring Multi HTTP Domain',
  description: 'Spring Multi HTTP Domain 繁體中文文件',
  base,
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首頁', link: '/' },
      { text: '概覽', link: '/guide/overview' },
      { text: '原始碼', link: 'https://github.com/hatchlane/spring-multi-http-domain' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '概覽', link: '/guide/overview' },
          { text: '安裝與快速開始', link: '/guide/getting-started' },
          { text: '路由與變數', link: '/guide/routing' },
          { text: '動態網域', link: '/guide/dynamic-hosts' },
          { text: '安全與疑難排解', link: '/guide/operations' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hatchlane/spring-multi-http-domain' }
    ],
    search: { provider: 'local' }
  }
})
