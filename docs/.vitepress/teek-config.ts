/**
 * ============================================================
 * Teek 主题配置
 * ============================================================
 * 这里只放「网站长什么样、博客功能开哪些」的配置。
 * 站点结构和导航（nav/sidebar）仍然在 config.mts 里，两者互不影响。
 *
 * 官方配置文档：https://vp.teek.top/reference/config
 * ============================================================
 */
import { defineTeekConfig } from 'vitepress-theme-teek/config'

export const teekConfig = defineTeekConfig({
  /**
   * ✅ 作者信息，显示在首页文章列表和文章页的署名处。
   */
  author: {
    name: 'ChandlerWu',
    link: 'https://github.com/CoderChandler'
  },

  /**
   * ✅ 文章日期格式。
   * dateUTC: false → frontmatter 的 2026-10-22 不会因时区变成 10-21。
   */
  articleAnalyze: {
    dateUTC: false,
    dateFormat: 'yyyy-MM-dd'
  },

  /**
   * ✅ 首页风格。
   * teekHome: true  → Teek 博客风首页（Banner + 文章列表）
   * vpHome: false   → 隐藏 VitePress 默认首页
   */
  teekHome: true,
  vpHome: false,

  /**
   * ✅ 首页 Banner。
   * bgStyle: 'fullImg' → 使用 imgSrc 里的图片铺满首屏。
   * 壁纸是 docs/public/banner.svg，路径不带 public 前缀（会自动加 base）。
   *
   * Banner 下方默认不放功能入口。以后想加，取消下面 features 的注释并改内容：
   * 每个入口需要 title、details、link，image 可选（放到 docs/public 下）。
   * 不需要入口时保持 features 不写或写成空数组。
   */
  banner: {
    enabled: true,
    name: 'ChandlerWu.',
    bgStyle: 'fullImg',
    imgSrc: ['/banner.svg'],
    mask: true,
    maskBg: 'rgba(3, 8, 18, 0.45)',
    textColor: '#ffffff',
    descStyle: 'switch',
    switchTime: 4000,
    description: [
      'This is my programming park',
      '记录 AI、单片机与算法笔记'
    ]
    // features: [
    //   {
    //     title: '入口标题',
    //     details: '一句说明',
    //     link: '/notes/ai/'
    //   }
    // ]
  },

  /**
   * ✅ 右侧博主卡片。
   * 头像文件在 docs/public/avatar.png。
   */
  blogger: {
    name: 'ChandlerWu',
    slogan: 'Keep coding, keep recording.',
    avatar: '/avatar.png',
    shape: 'circle-rotate',
    circleSize: 100
  },

  /**
   * ✅ 首页文章列表。
   * showCapture: true  → 显示摘要（优先用 frontmatter 里的 description）
   * coverImgMode: 'small' → 文章右侧小封面（封面图写在文章 frontmatter 的 coverImg）
   */
  post: {
    showCapture: true,
    coverImgMode: 'small'
  },

  /**
   * ✅ 首页文章列表分页。pageSize = 每页显示几篇。
   */
  page: {
    pageSize: 10
  },

  /**
   * ✅ 首页右侧卡片栏。
   * 'right' = 开启右栏；false = 关闭。
   * 作者简介固定第一，homeCardSort 控制其余顺序：精选文章。
   * 标签、分类卡片不展示；站点统计计数不准，保持关闭；友链暂时不用。
   */
  homeCardListPosition: 'right',
  homeCardSort: ['topArticle'],
  topArticle: {
    dateFormat: 'yyyy-MM-dd'
  },
  tag: {
    enabled: false
  },
  category: {
    enabled: false
  },
  docAnalysis: {
    enabled: false
  },
  friendLink: {
    enabled: false
  }
})
