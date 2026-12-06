import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ReadState from './ReadState.vue'
import LangBar from './components/LangBar.vue'
import RocketSpace from './components/RocketSpace.vue'
import StoneFall from './components/StoneFall.vue'
import HumilityStory from './components/HumilityStory.vue'
import ImportAI from './components/ImportAI.vue'
import KnowledgeCopy from './components/KnowledgeCopy.vue'
import ProtocolDeal from './components/ProtocolDeal.vue'
import './read-state.css'
import './cite.css'
import './sidebar.css'
import './lang-bar.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(LangBar),
      'layout-bottom': () => h(ReadState)
    })
  },
  enhanceApp({ app }) {
    app.component('RocketSpace', RocketSpace)
    app.component('StoneFall', StoneFall)
    app.component('HumilityStory', HumilityStory)
    app.component('ImportAI', ImportAI)
    app.component('KnowledgeCopy', KnowledgeCopy)
    app.component('ProtocolDeal', ProtocolDeal)
  }
}
