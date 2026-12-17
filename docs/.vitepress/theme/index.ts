import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import TechnologyGrid from './components/TechnologyGrid.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TechnologyGrid', TechnologyGrid)
  }
} satisfies Theme
