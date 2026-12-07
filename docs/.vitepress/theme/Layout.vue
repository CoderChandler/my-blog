<script setup lang="ts">
import { withBase } from 'vitepress'
import Teek from 'vitepress-theme-teek'
import Starfield from './components/Starfield.vue'
import PostShowcase from './components/PostShowcase.vue'

const TeekLayout = Teek.Layout
</script>

<template>
  <TeekLayout>
    <template #teek-home-banner-content-before>
      <Starfield />
    </template>

    <template #teek-home-post="{ currentPosts }">
      <PostShowcase :posts="currentPosts" />
    </template>

    <template #teek-home-card-my>
      <div class="tk-profile-card">
        <img class="tk-profile-card__avatar" :src="withBase('/avatar.png')" alt="ChandlerWu" />
        <div class="tk-profile-card__text">
          <span class="tk-profile-card__name">ChandlerWu</span>
          <span class="tk-profile-card__slogan">Keep coding, keep recording.</span>
        </div>
      </div>
    </template>
  </TeekLayout>
</template>

<style scoped>
.tk-profile-card {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 18px 20px;
  background: var(--tk-bg-color-elm);
  border: 1px solid var(--tk-line-color);
  border-radius: 12px;
  box-shadow: var(--tk-card-shadow);
}

.tk-profile-card__avatar {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
}

.tk-profile-card__text {
  min-width: 0;
}

.tk-profile-card__name {
  display: block;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
}

.tk-profile-card__slogan {
  display: block;
  margin-top: 2px;
  overflow: hidden;
  font-size: 12px;
  color: var(--tk-text-color-secondary);
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
