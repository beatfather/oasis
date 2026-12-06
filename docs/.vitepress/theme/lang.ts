import { computed } from 'vue'
import { useData } from 'vitepress'

export function useEnglish() {
  const { lang } = useData()
  return computed(() => lang.value.toLowerCase().startsWith('en'))
}
