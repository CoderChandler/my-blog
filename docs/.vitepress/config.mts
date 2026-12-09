/**
 * ============================================================
 * VitePress 站点总配置
 * ============================================================
 * 这是全站唯一的配置文件，改「网站长什么样、有什么栏目」都在这里。
 *
 * 改哪里：
 *   ✅ 常改：title（网站名）、description（描述）、nav（顶部导航）、
 *            sidebar（左侧目录）、socialLinks（社交图标）
 *   ⚠️ 谨慎改：base（站点路径前缀，改了网站所有链接都会变）
 *   🚫 不用改：第 11 行的 import 语句（固定写法）
 *
 * 注意：改完这个文件必须重启 dev server（配置不支持热更新），
 *      可以先 Ctrl+C 再重新执行 npm run docs:dev。
 * ============================================================
 */
import { defineConfig } from 'vitepress'
// Teek 主题配置（外观、博客功能都在 teek-config.ts 里改）
import { teekConfig } from './teek-config'

export default defineConfig({
  // 注册 Teek 主题配置
  extends: teekConfig,

  vite: {
    build: {
      target: 'esnext',
      // esbuild 在 Windows 11 + Node 24 上有已知临时文件竞态（evanw/esbuild#4559），
      // 大 chunk 压缩会随机失败，因此改用 terser。
      minify: 'terser'
    }
  },

  /**
   * ⚠️ 谨慎改：站点部署的子路径（前后都要带斜杠）
   *
   * 现在的值对应：仓库 github.com/CoderChandler/my-blog
   *              → 站点 https://coderchandler.github.io/my-blog/
   *
   * 什么时候要改：
   *   ① 仓库改名了 → 改成 /新仓库名/
   *   ② 仓库改成「用户主页仓库」（名字叫 用户名.github.io）→ 改成 '/'
   *   ③ 换了自定义域名 → 改成 '/'
   * 改错的表现：线上页面样式全丢、点链接全 404。
   */
  base: '/my-blog/',

  // ✅ 要改：网站名。浏览器标签页标题、搜索结果里的站点名都用它。
  title: "ChandlerWu.",

  // ✅ 要改：网站描述。写进 <meta> 标签，是搜索结果里显示的那段简介。
  description: "This is my programming park",

  themeConfig: {
    /**
     * ✅ 要改：顶部导航栏。
     * 新增一个顶级栏目 = 往数组里加一项：
     *   { text: '显示的名字', link: '/页面路径' }   ← 注意路径不带 .md
     * 例如加一个「项目」页：{ text: '项目', link: '/projects' }
     */
    nav: [
      { text: 'Home', link: '/' },
      { text: '计算机系统', link: '/notes/system/' },
      { text: '数构解析&算法详解', link: '/notes/dsa/' },
      { text: '硅基电子', link: '/notes/electronics/' },
      { text: '茶余偶谈', link: '/notes/essays/' }
    ],

    /**
     * ✅ 要改：左侧侧边栏。
     *
     * 键 '/notes/' 表示：只要页面路径以 /notes/ 开头，就用下面这套侧边栏。
     * 想要别的目录也带侧边栏，就再复制一段，把键改成 '/其他目录/'。
     *
     * 🌟 最容易忘的一步：
     *   新建一篇笔记后，必须在这里的 items 里加一行，否则侧边栏看不到它：
     *     { text: '侧边栏显示的名字', link: '/notes/文件名' }
     *   （不加也能通过网址直接访问，只是没人能找到入口）
     */
    sidebar: {
      '/notes/system/': [
        {
          text: '计算机系统', // ✅ 分组标题，随便改
          items: [
            // 🌟 你的笔记列表：一行对应 docs/notes/system/ 下的一个 .md 文件
            { text: '计算机系统', link: '/notes/system' }
          ]
        }
      ],
      '/notes/electronics/': [
        {
          text: '硅基电子', // ✅ 分组标题，随便改
          items: [
            // 🌟 你的笔记列表：一行对应 docs/notes/electronics/ 下的一个 .md 文件
            { text: '硅基电子', link: '/notes/electronics' }
          ]
        }
      ],
      '/notes/dsa/': [
        {
          text: '数构解析&算法详解', // ✅ 分组标题，随便改
          items: [
            // 🌟 你的笔记列表：一行对应 docs/notes/dsa/ 下的一个 .md 文件
            { text: '数构解析&算法详解', link: '/notes/dsa' }
          ]
        }
      ],
      '/notes/essays/': [
        {
          text: '茶余偶谈', // ✅ 分组标题，随便改
          items: [
            // 🌟 你的笔记列表：一行对应 docs/notes/essays/ 下的一个 .md 文件
            { text: '茶余偶谈', link: '/notes/essays' }
          ]
        }
      ],

    },

    /**
     * ✅ 要改：右上角的社交图标。
     * icon 只能是内置名字：github / x / discord / youtube / bilibili ...（写错就不显示）
     * link 换成你自己的主页地址。
     *
     * ⚠️ 提醒：这里还是旧用户名 ChandlerWucz（GitHub 会自动跳转，能用）。
     *          建议改成 https://github.com/CoderChandler/my-blog
     */
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ChandlerWucz/my-blog' }
    ],

    /**
     * 🚫 一般不用改：本地搜索。
     * provider: 'local' 表示构建时生成搜索索引，不需要服务器、不需要 API Key。
     * 文章写多了它会自动收录，不用维护。
     */
    search: {
      provider: 'local'
    }
  }
})
