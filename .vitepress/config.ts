import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SFDT',
  titleTemplate: '变电站防汛数字孪生',
  description: '变电站防汛应急数字孪生与智能决策仿真系统 - Substation Flood Digital Twin',
  base: '/sfdt-site/',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/sfdt-site/favicon.svg' }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '学术', link: '/academic/' },
      { text: '产品', link: '/product/' },
      { text: '在线演示', link: 'https://zebedee2021.github.io/sfdt-demo/' },
    ],
    sidebar: {
      '/academic/': [
        {
          text: '学术资料',
          items: [
            { text: '论文概要', link: '/academic/' },
            { text: '技术方法', link: '/academic/method' },
            { text: '实验结果', link: '/academic/experiments' },
            { text: '在线演示', link: '/academic/demo' },
            { text: '引用信息', link: '/academic/citation' },
          ],
        },
      ],
      '/product/': [
        {
          text: '产品展示',
          items: [
            { text: '产品概览', link: '/product/' },
            { text: '功能模块', link: '/product/features' },
            { text: '技术架构', link: '/product/architecture' },
            { text: '系统截图', link: '/product/screenshots' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zebedee2021' },
    ],
    footer: {
      message: 'Substation Flood Digital Twin Project',
      copyright: 'MIT License',
    },
    outline: { label: '页面导航' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新' },
  },
})
