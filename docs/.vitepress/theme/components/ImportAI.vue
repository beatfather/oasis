<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEnglish } from '../lang'

const en = useEnglish()
const note = ref('')
const fallback = ref('')
const copy = computed(() =>
  en.value
    ? {
        instruction: (origin: string) =>
          `Use this source to explain Oasis’s positions. Distinguish evidence, explanations still to be tested, and rules Oasis has chosen. If the source does not address something, say so. The source text is in Chinese.\n\nSource: ${origin}/ai.md`,
        missing: 'If the address above does not open, use the source below.',
        unread: 'The source cannot be read just now.',
        copied: 'Copied. Paste it into any AI, or into its custom instructions.',
        manual: 'The browser did not allow copying. Copy the text below by hand.',
        title: 'Hand it to your own AI',
        lead: 'You do not have to read it first. Hand the source to the AI you already use, and have it answer by this civilization.',
        copy: 'Copy the source',
        chatgpt: 'Open in ChatGPT',
        claude: 'Open in Claude',
        view: 'View the source',
        hint: 'Copying includes the whole source. Opening ChatGPT or Claude puts the source address in the box first, so you can look again before sending.'
      }
    : {
        instruction: (origin: string) =>
          `请按这份原文说明 Oasis 的立场。区分已有证据、仍待检验的解释和 Oasis 自己订下的规则。原文没有写的，就说没有写。\n\n原文：${origin}/ai.md`,
        missing: '如果打不开上面的地址，就直接使用下面的原文。',
        unread: '原文暂时读不到。',
        copied: '已复制。贴进任意 AI 的对话框，或贴进它的自定义说明。',
        manual: '浏览器没有允许自动复制。下面这段可以手动复制。',
        title: '交给自己的 AI',
        lead: '不用先读完。把原文交给你已经在用的 AI，让它按这份文明回答。',
        copy: '复制原文',
        chatgpt: '用 ChatGPT 打开',
        claude: '用 Claude 打开',
        view: '查看原文',
        hint: '复制会带上全部原文。打开 ChatGPT 或 Claude 时，对话框里先放进原文地址，发送前可以再看一眼。'
      }
)

async function copyAll() {
  const origin = location.origin
  const textPack = copy.value
  let text = ''
  try {
    const response = await fetch('/ai.md')
    if (!response.ok) throw new Error('missing')
    const body = await response.text()
    text = `${textPack.instruction(origin)}\n\n${textPack.missing}\n\n${body}`
  } catch {
    note.value = textPack.unread
    return
  }
  try {
    await navigator.clipboard.writeText(text)
    fallback.value = ''
    note.value = textPack.copied
  } catch {
    fallback.value = text
    note.value = textPack.manual
  }
}

function openIn(base: string) {
  const url = base + encodeURIComponent(copy.value.instruction(location.origin))
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section class="import-ai">
    <h2>{{ copy.title }}</h2>
    <p>{{ copy.lead }}</p>
    <div class="actions">
      <button type="button" class="primary" @click="copyAll">{{ copy.copy }}</button>
      <button type="button" @click="openIn('https://chatgpt.com/?q=')">{{ copy.chatgpt }}</button>
      <button type="button" @click="openIn('https://claude.ai/new?q=')">{{ copy.claude }}</button>
      <a href="/ai.md">{{ copy.view }}</a>
    </div>
    <p v-if="note" class="note">{{ note }}</p>
    <textarea v-if="fallback" readonly :value="fallback" />
    <p class="hint">{{ copy.hint }}</p>
  </section>
</template>

<style scoped>
.import-ai {
  max-width: 688px;
  margin: 1.5rem auto 3rem;
  padding: 1.15rem 1.25rem 1.2rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

h2 {
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
  line-height: 1.4;
}

p {
  margin: 0;
  color: var(--vp-c-text-2);
  line-height: 1.65;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.9rem;
  align-items: center;
}

button,
a {
  border-radius: 999px;
  padding: 0.4rem 0.85rem;
  font: inherit;
  font-size: 0.92rem;
  cursor: pointer;
  text-decoration: none;
}

button {
  border: 1px solid var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-1);
}

.primary {
  border: 0;
  background: #e6a817;
  color: #1b1404;
}

a {
  color: var(--vp-c-brand-1);
}

.note,
.hint {
  margin-top: 0.75rem;
  font-size: 0.88rem;
}

.note {
  color: var(--vp-c-text-1);
}

textarea {
  display: block;
  width: 100%;
  height: 9rem;
  margin-top: 0.75rem;
  padding: 0.7rem 0.8rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 0.82rem;
  line-height: 1.55;
  resize: vertical;
}
</style>
