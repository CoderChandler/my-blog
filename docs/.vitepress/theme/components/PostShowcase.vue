<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

type HomePost = {
  url: string
  title: string
  excerpt?: string
  capture?: string
  frontmatter: {
    coverImg?: string | string[]
    date?: string
    description?: string
    categories?: string[]
    inHomePost?: boolean
  }
}

const props = defineProps<{ posts: HomePost[] }>()

const { theme } = useData()

// Teek 的 HomePost 在部分直开场景下要等路由变化才填充 currentPosts，这里直接用主题文章数据兜底，保证首屏和 SSR 都有内容
const fallbackPosts = computed<HomePost[]>(() => {
  const data = theme.value as {
    posts?: { sortPostsByDateAndSticky?: HomePost[] }
    page?: { pageSize?: number }
  }
  const all = data.posts?.sortPostsByDateAndSticky || []
  const pageSize = data.page?.pageSize ?? 10
  return all
    .filter((post) => post.frontmatter?.inHomePost !== false)
    .slice(0, pageSize)
})

const list = computed(() => (props.posts?.length ? props.posts : fallbackPosts.value))

const coverOf = (post: HomePost) => {
  const img = post.frontmatter.coverImg
  return Array.isArray(img) ? img[0] || '' : img || ''
}
const dateOf = (post: HomePost) => post.frontmatter.date || ''
const categoryOf = (post: HomePost) => post.frontmatter.categories?.[0] || ''
const excerptOf = (post: HomePost) =>
  post.frontmatter.description || post.excerpt || post.capture || ''
</script>

<template>
  <div v-if="!list.length" class="tk-showcase__empty">
    <p class="tk-showcase__empty-title">暂无文章</p>
    <p class="tk-showcase__empty-desc">笔记整理中，敬请期待。</p>
  </div>
  <ul v-else class="tk-showcase">
    <li v-for="(post, index) in list" :key="post.url">
      <a
        class="tk-showcase__item"
        :class="{ 'is-reversed': index % 2 === 1 }"
        :href="withBase(post.url)"
      >
        <div class="tk-showcase__media">
          <img
            v-if="coverOf(post)"
            :src="withBase(coverOf(post))"
            :alt="post.title"
            loading="lazy"
          />
          <div v-else class="tk-showcase__media--empty" aria-hidden="true" />
        </div>
        <div class="tk-showcase__body">
          <div class="tk-showcase__kicker">
            <span v-if="categoryOf(post)" class="tk-showcase__category">{{ categoryOf(post) }}</span>
            <span v-if="categoryOf(post) && dateOf(post)" class="tk-showcase__sep" aria-hidden="true">·</span>
            <span v-if="dateOf(post)" class="tk-showcase__date">{{ dateOf(post) }}</span>
          </div>
          <h2 class="tk-showcase__title">{{ post.title }}</h2>
          <p v-if="excerptOf(post)" class="tk-showcase__excerpt">{{ excerptOf(post) }}</p>
          <span class="tk-showcase__more">
            阅读全文
            <span class="tk-showcase__arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.tk-showcase {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tk-showcase__empty {
  padding: 72px 0;
  text-align: center;
}

.tk-showcase__empty-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.tk-showcase__empty-desc {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--tk-text-color-secondary);
}

.tk-showcase > li + li {
  margin-top: 64px;
}

.tk-showcase__item {
  display: flex;
  align-items: center;
  gap: 48px;
  color: inherit;
  text-decoration: none;
}

.tk-showcase__media {
  flex: 0 0 42%;
  max-width: 42%;
  overflow: hidden;
}

.tk-showcase__media img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.tk-showcase__media--empty {
  width: 100%;
  aspect-ratio: 3 / 2;
  background: linear-gradient(135deg, rgba(15, 118, 110, 0.16), rgba(99, 102, 241, 0.12));
}

.tk-showcase__item:hover .tk-showcase__media img {
  transform: scale(1.04);
}

.tk-showcase__body {
  flex: 1;
  min-width: 0;
}

.tk-showcase__kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--tk-text-color-secondary);
}

.tk-showcase__category {
  font-weight: 600;
  color: var(--tk-theme-color);
}

.tk-showcase__date {
  font-variant-numeric: tabular-nums;
}

.tk-showcase__title {
  margin: 14px 0 0;
  font-size: clamp(22px, 2vw, 28px);
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  transition: color var(--tk-transition-duration-fast, 0.2s);
}

.tk-showcase__item:hover .tk-showcase__title {
  color: var(--tk-theme-color);
}

.tk-showcase__excerpt {
  display: -webkit-box;
  margin: 14px 0 0;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  max-width: 52ch;
  font-size: 15px;
  line-height: 1.8;
  color: var(--tk-text-color-secondary);
}

.tk-showcase__more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--tk-theme-color);
}

.tk-showcase__arrow {
  transition: transform var(--tk-transition-duration-fast, 0.2s);
}

.tk-showcase__item:hover .tk-showcase__arrow {
  transform: translateX(4px);
}

.tk-showcase__item.is-reversed .tk-showcase__media {
  order: 2;
}

.tk-showcase__item.is-reversed .tk-showcase__body {
  order: 1;
}

@media (max-width: 860px) {
  .tk-showcase > li + li {
    margin-top: 44px;
  }

  .tk-showcase__item,
  .tk-showcase__item.is-reversed {
    flex-direction: column;
    align-items: stretch;
    gap: 18px;
  }

  .tk-showcase__media,
  .tk-showcase__item.is-reversed .tk-showcase__media {
    order: -1;
    flex: none;
    max-width: none;
    width: 100%;
  }

  .tk-showcase__body,
  .tk-showcase__item.is-reversed .tk-showcase__body {
    order: 0;
  }

  .tk-showcase__excerpt {
    max-width: none;
  }

  .tk-showcase__title {
    font-size: 22px;
  }
}
</style>
