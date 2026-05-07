import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-Cn',
  title: "Summer",
  description: "Summer's Personal Library",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Library',
        items: [
          { 
            text: 'Vision',
            collapsed: false,
            items: [
              {
                text: 'ROS',
                collapsed: false,
                items: [
                  { text: 'mid360', link: '/document/ROS/mid_360配置教程' },
                  { text: 'Lidar In RasperryPi', link: '/document/ROS/Lidar%20In%20RasperryPi' },
                  { text: 'ROS2', link: '/document/ROS/ROS2'},
                  { text: 'Workspace', link: '/document/ROS/工作空间'}
                ]
              },
              {
                text: '基础工具',
                collapsed: false,
                items: [
                  { text: 'Anaconda', link: '/document/基础工具/Anaconda' },
                  { text: 'uv', link: '/document/基础工具/uv' },
                  { text: 'Python', link: '/document/基础工具/Python' },
                  { text: 'X11Forwarding', link: '/document/基础工具/x11forwarding链接远程服务桌面' },
                ]
              }
            ]
          },
          { 
            text: 'Tools'

          },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
