import './scss/base/fonts.scss'
import './scss/main.scss'
import { initHowReveal } from './js/how-reveal.js'
import { initLangDropdown } from './js/lang-dropdown.js'

initLangDropdown()
initHowReveal()

if (document.querySelector('.hero-demo')) {
  import('./js/demo.js').then(({ initDemo }) => initDemo())
}
