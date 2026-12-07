/**
 * ============================================================
 * 主题入口（固定写法，一般不用改）
 * ============================================================
 * VitePress 会加载这个文件作为整站主题。
 * 这里把官方默认主题替换成 Teek，并引入 Teek 的样式。
 *
 * 如果以后要加自定义组件/自定义 CSS，
 * 也在这里 import 或扩展，不要直接改 node_modules。
 * ============================================================
 */
import Teek from 'vitepress-theme-teek'
import 'vitepress-theme-teek/index.css'
import './custom.css'
// 自定义 Layout：在 Teek 布局里挂首页星空动画
import Layout from './Layout.vue'

export default {
  extends: Teek,
  Layout
}
