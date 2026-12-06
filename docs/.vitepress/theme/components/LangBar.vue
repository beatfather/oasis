<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { site, localeIndex, page, hash } = useData()

function hrefFor(key: string, link?: string) {
  const current = site.value.locales?.[localeIndex.value]
  const currentLink =
    current?.link || (localeIndex.value === 'root' ? '/' : `/${localeIndex.value}/`)
  const rel = page.value.relativePath.slice(Math.max(0, currentLink.length - 1))
  let path = rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  if (path.endsWith('/')) path = path.slice(0, -1)
  const base = (link || (key === 'root' ? '/' : `/${key}/`)).replace(/\/$/, '')
  const href = path ? `${base}/${path}` : base || '/'
  return href + (hash.value || '')
}

const items = computed(() =>
  Object.entries(site.value.locales || {}).map(([key, value]) => ({
    key,
    label: value.label || key,
    current: key === localeIndex.value,
    href: hrefFor(key, value.link)
  }))
)
</script>

<template>
  <nav class="lang-switch" aria-label="Language">
    <a
      v-for="item in items"
      :key="item.key"
      :href="item.href"
      :aria-current="item.current ? 'page' : undefined"
      :class="{ current: item.current }"
    >
      {{ item.label }}
    </a>
  </nav>
</template>

<style scoped>
.lang-switch {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  margin-right: 2px;
}

a {
  border-radius: 999px;
  padding: 0.12rem 0.55rem;
  color: var(--vp-c-text-2);
  font-size: 0.86rem;
  line-height: 1.5;
  text-decoration: none;
}

a.current {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-weight: 650;
}

@media (min-width: 768px) {
  .lang-switch {
    display: none;
  }
}
</style>
