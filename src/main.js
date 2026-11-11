import './scss/base/fonts.scss'
import './scss/main.scss'
import { initLangDropdown } from './js/lang-dropdown.js'

initLangDropdown()

if (document.querySelector('.hero-demo')) {
  import('./js/demo.js').then(({ initDemo }) => initDemo())
}
