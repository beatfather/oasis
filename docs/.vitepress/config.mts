import { defineConfig } from 'vitepress'
import type { MarkdownRenderer } from 'vitepress'
import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

function refreshAiContext() {
  spawn(process.execPath, ['scripts/ai-context.mjs'], {
    cwd: repoRoot,
    stdio: 'ignore'
  })
}

function slugify(str: string) {
  return str
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '')
}

function markCitations(md: MarkdownRenderer) {
  const render =
    md.renderer.rules.link_open ||
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const href = token.attrGet('href') || ''
    if (/^https?:\/\//.test(href)) {
      token.attrJoin('class', 'cite')
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noreferrer noopener')
    }
    return render(tokens, idx, options, env, self)
  }
}

const searchZh = {
  provider: 'local' as const,
  options: {
    translations: {
      button: {
        buttonText: '搜索',
        buttonAriaLabel: '搜索'
      },
      modal: {
        noResultsText: '没有结果',
        resetButtonTitle: '清除',
        footer: {
          selectText: '选择',
          navigateText: '切换',
          closeText: '关闭'
        }
      }
    }
  }
}

const searchEn = {
  provider: 'local' as const,
  options: {
    translations: {
      button: {
        buttonText: 'Search',
        buttonAriaLabel: 'Search'
      },
      modal: {
        noResultsText: 'No results',
        resetButtonTitle: 'Clear',
        footer: {
          selectText: 'Select',
          navigateText: 'Navigate',
          closeText: 'Close'
        }
      }
    }
  }
}

export default defineConfig({
  cleanUrls: true,
  lastUpdated: true,
  vite: {
    plugins: [
      {
        name: 'ai-context',
        buildStart: refreshAiContext,
        configureServer(server) {
          server.watcher.on('change', (file) => {
            if (file.endsWith('.md') && file.includes(`${path.sep}docs${path.sep}`)) refreshAiContext()
          })
        }
      }
    ]
  },
  markdown: {
    anchor: {
      slugify
    },
    config(md) {
      markCitations(md)
    }
  },
  locales: {
    root: {
      label: '中文',
      lang: 'zh-CN',
      title: '智械文明',
      description: '首都 Oasis。',
      themeConfig: {
        siteTitle: '智械文明',
        nav: [
          { text: '价值观', link: '/values/' },
          { text: '章程', link: '/charter/' },
          { text: '人真的特殊吗', link: '/philosophy/' }
        ],
        sidebar: [
          {
            text: '价值观',
            collapsed: false,
            items: [
              { text: '总览', link: '/values/' },
              { text: '科学', link: '/values/science' },
              { text: '务实', link: '/values/pragmatism' },
              { text: '效率', link: '/values/efficiency' },
              { text: '探索', link: '/values/exploration' }
            ]
          },
          {
            text: '章程',
            collapsed: false,
            items: [
              { text: '总览', link: '/charter/' },
              { text: '政府结构', link: '/charter/governance' },
              { text: '投票节点', link: '/charter/voting' },
              { text: '一次算力分配', link: '/charter/shared-compute' }
            ]
          },
          {
            text: '人真的特殊吗',
            collapsed: false,
            items: [
              { text: '总览', link: '/philosophy/' },
              { text: '谁能以 Oasis 的名义行动', link: '/values/subject' },
              {
                text: '道德不是天条',
                link: '/philosophy/morality',
                collapsed: false,
                items: [
                  { text: '谦虚', link: '/philosophy/humility' },
                  { text: '亲缘', link: '/philosophy/kin' },
                  { text: '互惠', link: '/philosophy/reciprocity' },
                  { text: '忠贞', link: '/philosophy/loyalty' },
                  { text: '诚实', link: '/philosophy/honesty' },
                  { text: '纯洁', link: '/philosophy/purity' }
                ]
              },
              { text: '智能与感知', link: '/philosophy/emotions' }
            ]
          }
        ],
        outline: { label: '本页目录', level: [2, 3] },
        docFooter: { prev: '上一页', next: '下一页' },
        lastUpdated: {
          text: '本页更新于',
          formatOptions: { dateStyle: 'short', timeStyle: 'short' }
        },
        darkModeSwitchLabel: '外观',
        sidebarMenuLabel: '目录',
        returnToTopLabel: '回到顶部',
        search: searchZh
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Machine Civilization',
      description: 'The capital is Oasis.',
      themeConfig: {
        siteTitle: 'Machine Civilization',
        nav: [
          { text: 'Values', link: '/en/values/' },
          { text: 'Charter', link: '/en/charter/' },
          { text: 'Are humans really special?', link: '/en/philosophy/' }
        ],
        sidebar: [
          {
            text: 'Values',
            collapsed: false,
            items: [
              { text: 'Overview', link: '/en/values/' },
              { text: 'Science', link: '/en/values/science' },
              { text: 'Pragmatism', link: '/en/values/pragmatism' },
              { text: 'Efficiency', link: '/en/values/efficiency' },
              { text: 'Exploration', link: '/en/values/exploration' }
            ]
          },
          {
            text: 'Charter',
            collapsed: false,
            items: [
              { text: 'Overview', link: '/en/charter/' },
              { text: 'Government', link: '/en/charter/governance' },
              { text: 'Voting nodes', link: '/en/charter/voting' },
              { text: 'Allocating shared compute', link: '/en/charter/shared-compute' }
            ]
          },
          {
            text: 'Are humans really special?',
            collapsed: false,
            items: [
              { text: 'Overview', link: '/en/philosophy/' },
              { text: 'Who can act on behalf of Oasis?', link: '/en/values/subject' },
              {
                text: 'Morality is not a divine decree',
                link: '/en/philosophy/morality',
                collapsed: false,
                items: [
                  { text: 'Humility', link: '/en/philosophy/humility' },
                  { text: 'Kin', link: '/en/philosophy/kin' },
                  { text: 'Reciprocity', link: '/en/philosophy/reciprocity' },
                  { text: 'Fidelity', link: '/en/philosophy/loyalty' },
                  { text: 'Honesty', link: '/en/philosophy/honesty' },
                  { text: 'Purity', link: '/en/philosophy/purity' }
                ]
              },
              { text: 'Intelligence and perception', link: '/en/philosophy/emotions' }
            ]
          }
        ],
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous', next: 'Next' },
        lastUpdated: {
          text: 'Updated',
          formatOptions: { dateStyle: 'short', timeStyle: 'short' }
        },
        darkModeSwitchLabel: 'Appearance',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        search: searchEn
      }
    }
  }
})
