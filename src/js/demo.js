import { demoGlyphsByFace } from './demo-glyphs.js'

const CONVERT_MS = 1400
const START_DELAY = 500
const SUMMARY_PAUSE_MS = 2200
const POINTER_MOVE_MS = 1200
const POINTER_DRAG_MS = 1450
const POINTER_CLICK_MS = 520
const CONTROL_PAUSE_MS = 900
const LOOP_PAUSE_MS = 2200
const DRAG_OVER_PAUSE_MS = 700
const DROP_PAUSE_MS = 400
const CLEAR_PAUSE_MS = 700
const GLYPH_BROWSER_PAUSE_MS = 1800

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export function initDemo() {
  const heroDemo = document.querySelector('.hero-demo')
  const dragzone = heroDemo?.querySelector('.app-dragzone')
  const dragzoneStatus = heroDemo?.querySelector('.dragzone-status')
  const settingsBtn = heroDemo?.querySelector('[data-demo-open-settings]')
  const settingsBack = heroDemo?.querySelector('[data-demo-close-settings]')
  const pointer = heroDemo?.querySelector('.demo-pointer')
  const dragFiles = heroDemo?.querySelector('[data-demo-drag-files]')
  const clearJobsBtn = heroDemo?.querySelector('[data-demo-clear-jobs]')
  const jobsEmpty = heroDemo?.querySelector('[data-demo-jobs-empty]')
  const jobsList = heroDemo?.querySelector('[data-demo-jobs-list]')
  const emitOtfToggle = heroDemo?.querySelector('[data-demo-toggle="emit-otf"]')
  const settingsNavItems = [...(heroDemo?.querySelectorAll('[data-demo-settings-nav]') ?? [])]
  const settingsPanes = [...(heroDemo?.querySelectorAll('[data-demo-settings-pane]') ?? [])]
  const demoRows = [...(heroDemo?.querySelectorAll('[data-demo-row]') ?? [])]
  const demoToggles = [...(heroDemo?.querySelectorAll('[data-demo-control="toggle"]') ?? [])]
  const SETTINGS_TOUR_PANES = ['output', 'css', 'subsetting', 'variable', 'presets']
  const SETTINGS_TOGGLES_OFF = new Set([
    'emit-otf',
    'emit-ttf',
    'job-report',
    'css-family',
    'subset',
    'instantiate-vf',
  ])
  const TYPE_CHAR_MS = 110
  const cssFamilyToggle = heroDemo?.querySelector('[data-demo-css-family-toggle]')
  const cssFamilyFromFile = heroDemo?.querySelector('[data-demo-css-family-from-file]')
  const cssFamilyCustom = heroDemo?.querySelector('[data-demo-css-family-custom]')
  const cssFamilyInput = heroDemo?.querySelector('[data-demo-css-family-input]')
  const cssFamilyValue = heroDemo?.querySelector('[data-demo-css-family-value]')
  const cssFamilyCaret = heroDemo?.querySelector('[data-demo-css-family-caret]')
  const cssFamilyApply = heroDemo?.querySelector('[data-demo-css-family-apply]')
  const cssPreview = heroDemo?.querySelector('[data-demo-css-preview]')
  const subsetToggle = heroDemo?.querySelector('[data-demo-subset-toggle]')
  const subsetDetails = heroDemo?.querySelector('[data-demo-subset-details]')
  const subsetHint = heroDemo?.querySelector('[data-demo-subset-hint]')
  const vfToggle = heroDemo?.querySelector('[data-demo-vf-toggle]')
  const vfHintOn = heroDemo?.querySelector('[data-demo-vf-hint-on]')
  const vfHintOff = heroDemo?.querySelector('[data-demo-vf-hint-off]')
  const presetTrigger = heroDemo?.querySelector('[data-demo-preset-trigger]')
  const presetMenu = heroDemo?.querySelector('[data-demo-preset-menu]')
  const cssFaceDefault =
    heroDemo?.querySelector('[data-demo-css-face-default]')?.textContent?.trim() ?? ''
  const cssFaceCustom =
    heroDemo?.querySelector('[data-demo-css-face-custom]')?.textContent?.trim() ?? ''
  const glyphsUnicodeLabel = heroDemo.dataset.demoGlyphsUnicode ?? 'glyphs with Unicode'
  const preview = heroDemo?.querySelector('[data-demo-preview]')
  const previewBody = heroDemo?.querySelector('[data-demo-preview-body]')
  const previewPlaceholder = heroDemo?.querySelector('[data-demo-preview-placeholder]')
  const previewClear = heroDemo?.querySelector('[data-demo-preview-clear]')
  const previewName = heroDemo?.querySelector('[data-demo-preview-name]')
  const previewGlyphs = heroDemo?.querySelector('[data-demo-preview-glyphs]')
  const previewField = heroDemo?.querySelector('[data-demo-preview-field]')
  const previewSpecimen = heroDemo?.querySelector('[data-demo-preview-specimen]')
  const glyphBrowser = heroDemo?.querySelector('[data-demo-glyph-browser]')
  const glyphName = heroDemo?.querySelector('[data-demo-glyph-name]')
  const glyphTotal = heroDemo?.querySelector('[data-demo-glyph-total]')
  const glyphClose = heroDemo?.querySelector('[data-demo-glyph-close]')
  const glyphGrid = heroDemo?.querySelector('[data-demo-glyph-grid]')
  if (!demoRows.length || !heroDemo) return

  const convertingTemplate = heroDemo.dataset.demoConverting ?? 'Converting %s…'
  const specimenText = previewSpecimen?.textContent?.trim() ?? ''

  function convertingText(filename) {
    return convertingTemplate.replace('%s', filename)
  }

  function setDragzoneStatus(message) {
    if (!dragzoneStatus) return
    dragzoneStatus.textContent = message
    dragzoneStatus.hidden = !message
  }

  function setIntroMode(active) {
    heroDemo.classList.toggle('is-intro', active)
  }

  function setSettingsMode(active) {
    heroDemo.classList.toggle('is-settings', active)
    if (active) setSettingsPane('output')
  }

  function setSettingsPane(pane) {
    settingsNavItems.forEach((item) => {
      item.classList.toggle('is-active', item.dataset.demoSettingsNav === pane)
    })
    settingsPanes.forEach((el) => {
      const active = el.dataset.demoSettingsPane === pane
      el.classList.toggle('is-active', active)
      el.hidden = !active
      if (active) el.scrollTop = 0
    })
    const content = heroDemo.querySelector('.settings-content')
    if (content) content.scrollTop = 0
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  }

  function unicodeLabel(ch) {
    const cp = ch.codePointAt(0) ?? 0
    return `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`
  }

  function cssPreviewFor(name) {
    if (!name) return cssFaceCustom.replace(/"foo"/, '""')
    return cssFaceCustom.replace(/"foo"/, `"${name}"`)
  }

  function setCssCustomFamily(active, name = '', { focused = false } = {}) {
    cssFamilyToggle?.classList.toggle('is-on', active)
    if (cssFamilyFromFile) cssFamilyFromFile.hidden = active
    if (cssFamilyCustom) cssFamilyCustom.hidden = !active
    if (cssFamilyValue) cssFamilyValue.textContent = name
    cssFamilyInput?.classList.toggle('is-focused', focused)
    if (cssFamilyCaret) cssFamilyCaret.hidden = !focused
    if (cssPreview) {
      cssPreview.textContent = active ? cssPreviewFor(name) : cssFaceDefault
    }
  }

  function setSubsetting(active) {
    subsetToggle?.classList.toggle('is-on', active)
    if (subsetDetails) subsetDetails.hidden = !active
    if (subsetHint) subsetHint.hidden = !active
  }

  function setInstantiateVf(active) {
    if (vfToggle) {
      vfToggle.classList.toggle('is-on', Boolean(active))
    }
    if (vfHintOn) vfHintOn.hidden = !active
    if (vfHintOff) vfHintOff.hidden = Boolean(active)
  }

  function setPresetMenu(open) {
    if (presetMenu) presetMenu.hidden = !open
    presetTrigger?.classList.toggle('is-open', open)
  }

  async function typeCssFamily(text, runId) {
    if (!cssFamilyValue || !cssFamilyInput) return false
    cssFamilyValue.textContent = ''
    cssFamilyInput.classList.add('is-focused')
    if (cssFamilyCaret) cssFamilyCaret.hidden = false
    if (cssPreview) cssPreview.textContent = cssPreviewFor('')
    for (const ch of text) {
      cssFamilyValue.textContent += ch
      if (cssPreview) cssPreview.textContent = cssPreviewFor(cssFamilyValue.textContent)
      await sleep(TYPE_CHAR_MS)
      if (runId !== demoRunId) return false
    }
    return true
  }

  function setGlyphBrowserMode(active, row) {
    heroDemo.classList.toggle('is-glyph-browser', active)
    if (!glyphBrowser) return
    glyphBrowser.hidden = !active
    if (!active || !row) return

    const name = row.dataset.previewName ?? row.dataset.filename ?? ''
    const face = row.dataset.previewFace ?? 'cutive'
    const glyphChars = demoGlyphsByFace[face] ?? demoGlyphsByFace.cutive
    const countMatch = String(row.dataset.previewGlyphs ?? '').match(/\d[\d\s\u202f\u00a0]*/)
    const count = countMatch ? countMatch[0].replace(/[^\d]/g, '') : String([...glyphChars].length)

    if (glyphName) glyphName.textContent = name
    if (glyphTotal) glyphTotal.textContent = `${count} ${glyphsUnicodeLabel}`
    if (glyphGrid) {
      glyphGrid.dataset.face = face
      glyphGrid.innerHTML = [...glyphChars]
        .map(
          (ch) =>
            `<span class="app-glyph-cell" data-face="${face}"><span class="app-glyph-cell__glyph">${escapeHtml(ch)}</span><small class="app-glyph-cell__code">${unicodeLabel(ch)}</small></span>`,
        )
        .join('')
    }
  }

  function endProcessing() {
    dragzone?.classList.remove('is--processing')
    setDragzoneStatus('')
  }

  function hidePointer() {
    if (!pointer) return
    pointer.classList.remove('is-visible', 'is-clicking')
    pointer.hidden = true
    pointer.style.opacity = ''
  }

  function showPointer() {
    if (!pointer) return
    pointer.hidden = false
    pointer.style.opacity = ''
    void pointer.offsetWidth
    pointer.classList.add('is-visible')
  }

  function hideDragFiles() {
    if (!dragFiles) return
    dragFiles.classList.remove('is-visible')
    dragFiles.hidden = true
    dragFiles.style.opacity = ''
    dragzone?.classList.remove('is-dragover')
    heroDemo.classList.remove('is-drag-setup')
  }

  async function movePointerToPoint(x, y, runId) {
    if (!pointer) return false
    heroDemo.style.setProperty('--demo-pointer-x', `${x}px`)
    heroDemo.style.setProperty('--demo-pointer-y', `${y}px`)
    await sleep(POINTER_MOVE_MS)
    return runId === demoRunId
  }

  async function movePointerTo(el, runId) {
    if (!pointer || !el) return false
    const scroller = el.closest('.settings-content')
    if (scroller) {
      const scrollerRect = scroller.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      if (elRect.top < scrollerRect.top) {
        scroller.scrollTop -= scrollerRect.top - elRect.top + 12
      } else if (elRect.bottom > scrollerRect.bottom) {
        scroller.scrollTop += elRect.bottom - scrollerRect.bottom + 12
      }
    }
    const demoRect = heroDemo.getBoundingClientRect()
    const targetRect = el.getBoundingClientRect()
    const x = targetRect.left - demoRect.left + targetRect.width / 2 - 4
    const y = targetRect.top - demoRect.top + targetRect.height / 2 - 4
    return movePointerToPoint(x, y, runId)
  }

  async function pointerPress(runId) {
    if (!pointer) return false
    pointer.classList.add('is-clicking')
    await sleep(POINTER_CLICK_MS / 2)
    if (runId !== demoRunId) return false
    await sleep(POINTER_CLICK_MS / 2)
    pointer.classList.remove('is-clicking')
    return runId === demoRunId
  }

  function resetSettingsControls() {
    demoToggles.forEach((toggle) => {
      const key = toggle.dataset.demoToggle
      toggle.classList.toggle('is-on', !SETTINGS_TOGGLES_OFF.has(key))
    })
    setCssCustomFamily(false)
    setSubsetting(false)
    setInstantiateVf(false)
    setPresetMenu(false)
    setSettingsPane('output')
  }

  function defaultPreviewFace() {
    return demoRows[0]?.dataset.previewFace ?? 'cutive'
  }

  function clearPreview() {
    if (!preview) return
    preview.classList.add('is-empty')
    if (previewBody) previewBody.hidden = true
    if (previewPlaceholder) previewPlaceholder.hidden = false
    if (previewClear) previewClear.hidden = true
    if (previewName) previewName.textContent = ''
    if (previewGlyphs) previewGlyphs.textContent = ''
    if (previewSpecimen) {
      previewSpecimen.dataset.face = defaultPreviewFace()
      previewSpecimen.textContent = specimenText
    }
    if (previewField) previewField.textContent = specimenText
    demoRows.forEach((row) => row.classList.remove('is-selected'))
  }

  function showPreviewForRow(row) {
    if (!preview || !row) return
    const name = row.dataset.previewName ?? row.dataset.filename ?? ''
    const glyphs = row.dataset.previewGlyphs ?? ''
    const face = row.dataset.previewFace ?? 'cutive'
    preview.classList.remove('is-empty')
    if (previewPlaceholder) previewPlaceholder.hidden = true
    if (previewBody) previewBody.hidden = false
    if (previewClear) previewClear.hidden = false
    if (previewName) previewName.textContent = name
    if (previewGlyphs) previewGlyphs.textContent = glyphs
    if (previewSpecimen) {
      previewSpecimen.dataset.face = face
      previewSpecimen.textContent = specimenText
    }
    if (previewField) previewField.textContent = specimenText
    demoRows.forEach((item) => item.classList.toggle('is-selected', item === row))
  }

  function setJobsVisible(visible) {
    if (jobsEmpty) jobsEmpty.hidden = visible
    if (jobsList) jobsList.hidden = !visible
    if (clearJobsBtn) clearJobsBtn.hidden = !visible
  }

  function clearFinishedJobs() {
    const queuedLabel = heroDemo.dataset.queued ?? '…'
    demoRows.forEach((row) => {
      row.classList.remove('active', 'done', 'is-selected')
      row.classList.add('queued')
      const to = row.querySelector('.demo-to')
      if (to) to.textContent = queuedLabel
      const reveal = row.querySelector('.demo-row__reveal')
      if (reveal) reveal.hidden = true
    })
    setJobsVisible(false)
    clearPreview()
    setIntroMode(true)
  }

  function resetDemoRows({ keepPointer = false } = {}) {
    setIntroMode(true)
    setSettingsMode(false)
    setGlyphBrowserMode(false)
    endProcessing()
    if (!keepPointer) hidePointer()
    hideDragFiles()
    resetSettingsControls()
    clearPreview()
    setJobsVisible(false)
    const queuedLabel = heroDemo.dataset.queued ?? '…'
    demoRows.forEach((row) => {
      row.classList.remove('active', 'done', 'is-selected')
      row.classList.add('queued')
      const to = row.querySelector('.demo-to')
      if (to) to.textContent = queuedLabel
      const reveal = row.querySelector('.demo-row__reveal')
      if (reveal) reveal.hidden = true
    })
  }

  function getDragGeometry() {
    const stage = heroDemo.querySelector('[data-demo-drag-stage]') || heroDemo
    const stageRect = stage.getBoundingClientRect()
    const zoneRect = dragzone.getBoundingClientRect()
    return {
      stage,
      stageRect,
      startX: -Math.ceil(stageRect.width + 240),
      startY: Math.ceil(stageRect.height + 80),
      endX: zoneRect.left - stageRect.left + zoneRect.width * 0.55,
      endY: zoneRect.top - stageRect.top + zoneRect.height * 0.45,
    }
  }

  function pointerIsVisible() {
    return Boolean(pointer && !pointer.hidden && pointer.classList.contains('is-visible'))
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    setIntroMode(false)
    setJobsVisible(true)
    endProcessing()
    setSettingsMode(false)
    hidePointer()
    demoRows.forEach((row) => {
      row.classList.remove('queued', 'active')
      row.classList.add('done')
      const to = row.querySelector('.demo-to')
      if (to?.dataset.result) to.textContent = to.dataset.result
      const reveal = row.querySelector('.demo-row__reveal')
      if (reveal) reveal.hidden = false
    })
    showPreviewForRow(demoRows[0])
    return
  }

  let demoRunId = 0
  let demoNeedsRun = true
  let heroDemoVisible = false

  async function runConversion(runId) {
    setIntroMode(false)
    setJobsVisible(true)
    showPointer()

    // Like the app: only one job runs at a time; the rest stay queued.
    // Preview appears as soon as the first job finishes.
    for (let i = 0; i < demoRows.length; i += 1) {
      const row = demoRows[i]
      if (runId !== demoRunId) return false
      row.classList.remove('queued', 'done')
      row.classList.add('active')
      dragzone?.classList.add('is--processing')
      setDragzoneStatus(convertingText(row.dataset.filename ?? ''))
      await sleep(CONVERT_MS)
      if (runId !== demoRunId) return false
      row.classList.remove('active')
      row.classList.add('done')
      const to = row.querySelector('.demo-to')
      if (to?.dataset.result) to.textContent = to.dataset.result
      const reveal = row.querySelector('.demo-row__reveal')
      if (reveal) reveal.hidden = false
      if (i === 0) showPreviewForRow(row)
    }

    endProcessing()
    await sleep(SUMMARY_PAUSE_MS)
    return runId === demoRunId
  }

  async function runGlyphBrowser(runId) {
    const row = demoRows[0]
    if (!previewGlyphs || !glyphClose || !row) return runId === demoRunId
    showPointer()
    if (!(await movePointerTo(previewGlyphs, runId))) return false
    if (!(await pointerPress(runId))) return false
    setGlyphBrowserMode(true, row)
    showPointer()
    await sleep(GLYPH_BROWSER_PAUSE_MS)
    if (runId !== demoRunId) return false

    if (!(await movePointerTo(glyphClose, runId))) return false
    if (!(await pointerPress(runId))) return false
    setGlyphBrowserMode(false)
    showPointer()
    await sleep(CONTROL_PAUSE_MS)
    return runId === demoRunId
  }

  async function runSelectOtherJobs(runId) {
    showPointer()
    for (const row of demoRows.slice(1)) {
      if (runId !== demoRunId) return false
      if (!(await movePointerTo(row, runId))) return false
      if (!(await pointerPress(runId))) return false
      showPreviewForRow(row)
      await sleep(CONTROL_PAUSE_MS)
      if (runId !== demoRunId) return false
    }
    return runId === demoRunId
  }

  async function runDragDrop(runId) {
    if (!dragFiles || !dragzone || !pointer) return false

    const names = demoRows.map((row) => row.dataset.filename).filter(Boolean)
    dragFiles.innerHTML = names
      .map((name) => `<span class="demo-drag-file">${name}</span>`)
      .join('')

    const { stage, stageRect, startX, startY, endX, endY } = getDragGeometry()
    const continuing = pointerIsVisible()

    if (continuing) {
      // Loop restart: cursor already waits at the off-stage drag entry.
      heroDemo.style.setProperty('--demo-pointer-x', `${startX}px`)
      heroDemo.style.setProperty('--demo-pointer-y', `${startY}px`)
      dragFiles.hidden = false
      dragFiles.style.opacity = '0'
      dragFiles.classList.remove('is-visible')
      void stage.offsetWidth
      heroDemo.style.setProperty('--demo-pointer-x', `${endX}px`)
      heroDemo.style.setProperty('--demo-pointer-y', `${endY}px`)
    } else {
      // First run: snap fully off-stage, keep invisible.
      heroDemo.classList.add('is-drag-setup')
      heroDemo.style.setProperty('--demo-pointer-x', `${startX}px`)
      heroDemo.style.setProperty('--demo-pointer-y', `${startY}px`)
      dragFiles.hidden = false
      pointer.hidden = false
      dragFiles.classList.remove('is-visible')
      pointer.classList.remove('is-visible')
      dragFiles.style.opacity = '0'
      pointer.style.opacity = '0'
      void stage.offsetWidth

      heroDemo.classList.remove('is-drag-setup')
      void stage.offsetWidth
      heroDemo.style.setProperty('--demo-pointer-x', `${endX}px`)
      heroDemo.style.setProperty('--demo-pointer-y', `${endY}px`)
    }

    // Fade in once chips actually cross into the stage (no standing preview).
    const revealStarted = performance.now()
    let revealed = continuing
    if (continuing) {
      // Pointer already visible; only wait for the file chips.
      pointer.style.opacity = ''
      pointer.classList.add('is-visible')
    }
    while (performance.now() - revealStarted < POINTER_DRAG_MS) {
      if (runId !== demoRunId) return false
      if (!revealed || continuing) {
        const filesRect = dragFiles.getBoundingClientRect()
        if (filesRect.right > stageRect.left + 1) {
          dragFiles.style.opacity = ''
          pointer.style.opacity = ''
          dragFiles.classList.add('is-visible')
          pointer.classList.add('is-visible')
          revealed = true
          if (continuing) break
        }
      }
      await sleep(32)
    }
    if (runId !== demoRunId) return false

    if (!dragFiles.classList.contains('is-visible')) {
      dragFiles.style.opacity = ''
      pointer.style.opacity = ''
      dragFiles.classList.add('is-visible')
      pointer.classList.add('is-visible')
    }

    // Finish the drag move if we broke early on loop restart.
    if (continuing) {
      const remaining = POINTER_DRAG_MS - (performance.now() - revealStarted)
      if (remaining > 0) await sleep(remaining)
      if (runId !== demoRunId) return false
    }

    dragzone.classList.add('is-dragover')
    await sleep(DRAG_OVER_PAUSE_MS)
    if (runId !== demoRunId) return false
    hideDragFiles()
    // Keep the cursor visible even while idle after the drop.
    showPointer()
    await sleep(DROP_PAUSE_MS)
    return runId === demoRunId
  }

  async function runReturnToDragStart(runId) {
    if (!pointer || !dragzone) return runId === demoRunId
    const { startX, startY } = getDragGeometry()
    showPointer()
    if (!(await movePointerToPoint(startX, startY, runId))) return false
    await sleep(CONTROL_PAUSE_MS)
    return runId === demoRunId
  }

  async function runClearJobs(runId) {
    if (!clearJobsBtn || clearJobsBtn.hidden) return runId === demoRunId
    showPointer()
    if (!(await movePointerTo(clearJobsBtn, runId))) return false
    if (!(await pointerPress(runId))) return false
    clearFinishedJobs()
    showPointer()
    await sleep(CLEAR_PAUSE_MS)
    return runId === demoRunId
  }

  async function runSettingsTour(runId) {
    if (!settingsBtn || !settingsBack) return runId === demoRunId
    resetSettingsControls()
    showPointer()
    if (!(await movePointerTo(settingsBtn, runId))) return false
    if (!(await pointerPress(runId))) return false
    setSettingsMode(true)
    resetSettingsControls()
    setSettingsPane('output')
    await sleep(CONTROL_PAUSE_MS)
    if (runId !== demoRunId) return false

    // Toggle "OTF schreiben" on, then off again so the main app stays consistent.
    if (emitOtfToggle) {
      if (!(await movePointerTo(emitOtfToggle, runId))) return false
      if (!(await pointerPress(runId))) return false
      emitOtfToggle.classList.add('is-on')
      await sleep(CONTROL_PAUSE_MS)
      if (runId !== demoRunId) return false

      if (!(await pointerPress(runId))) return false
      emitOtfToggle.classList.remove('is-on')
      await sleep(CONTROL_PAUSE_MS)
      if (runId !== demoRunId) return false
    }

    for (const pane of SETTINGS_TOUR_PANES.slice(1)) {
      const navItem = settingsNavItems.find((item) => item.dataset.demoSettingsNav === pane)
      if (!navItem) continue
      if (!(await movePointerTo(navItem, runId))) return false
      if (!(await pointerPress(runId))) return false
      setSettingsPane(pane)
      if (pane === 'css') setCssCustomFamily(false)
      if (pane === 'subsetting') setSubsetting(false)
      if (pane === 'variable') setInstantiateVf(false)
      await sleep(CONTROL_PAUSE_MS)
      if (runId !== demoRunId) return false

      if (pane === 'css' && cssFamilyToggle) {
        // Toggle on → font-family row swaps static text for an input field.
        if (!(await movePointerTo(cssFamilyToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setCssCustomFamily(true, '', { focused: false })
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false

        if (cssFamilyInput) {
          if (!(await movePointerTo(cssFamilyInput, runId))) return false
          if (!(await pointerPress(runId))) return false
          if (!(await typeCssFamily('foo', runId))) return false
        }
        if (cssFamilyApply) {
          if (!(await movePointerTo(cssFamilyApply, runId))) return false
          if (!(await pointerPress(runId))) return false
        }
        setCssCustomFamily(true, 'foo')
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false

        if (!(await movePointerTo(cssFamilyToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setCssCustomFamily(false)
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false
      }

      if (pane === 'subsetting' && subsetToggle) {
        // Start off → enable (reveal fields as in screenshot) → disable before next nav.
        if (!(await movePointerTo(subsetToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setSubsetting(true)
        await sleep(CONTROL_PAUSE_MS * 1.6)
        if (runId !== demoRunId) return false

        if (!(await movePointerTo(subsetToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setSubsetting(false)
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false
      }

      if (pane === 'variable' && vfToggle) {
        setInstantiateVf(false)
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false

        if (!(await movePointerTo(vfToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setInstantiateVf(true)
        await sleep(CONTROL_PAUSE_MS * 1.6)
        if (runId !== demoRunId) return false

        if (!(await movePointerTo(vfToggle, runId))) return false
        if (!(await pointerPress(runId))) return false
        setInstantiateVf(false)
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false
      }

      if (pane === 'presets' && presetTrigger) {
        setPresetMenu(false)
        if (!(await movePointerTo(presetTrigger, runId))) return false
        if (!(await pointerPress(runId))) return false
        setPresetMenu(true)
        await sleep(CONTROL_PAUSE_MS * 1.5)
        if (runId !== demoRunId) return false

        if (!(await pointerPress(runId))) return false
        setPresetMenu(false)
        await sleep(CONTROL_PAUSE_MS)
        if (runId !== demoRunId) return false
      }
    }

    if (!(await movePointerTo(settingsBack, runId))) return false
    if (!(await pointerPress(runId))) return false
    setSettingsMode(false)
    resetSettingsControls()
    showPointer()
    await sleep(CONTROL_PAUSE_MS)
    return runId === demoRunId
  }

  async function runDemoLoop() {
    const runId = ++demoRunId
    const continuing = pointerIsVisible()
    resetDemoRows({ keepPointer: continuing })
    await sleep(continuing ? CONTROL_PAUSE_MS : START_DELAY)
    if (runId !== demoRunId) return
    if (!(await runDragDrop(runId))) return
    if (!(await runConversion(runId))) return
    if (!(await runGlyphBrowser(runId))) return
    if (!(await runSelectOtherJobs(runId))) return
    if (!(await runClearJobs(runId))) return
    if (!(await runSettingsTour(runId))) return
    if (!(await runReturnToDragStart(runId))) return
    await sleep(LOOP_PAUSE_MS)
    if (runId === demoRunId) {
      // Keep looping even if the hero scrolled out of view.
      void runDemoLoop()
    }
  }

  function maybeStartDemo() {
    if (!heroDemoVisible || !demoNeedsRun) return
    demoNeedsRun = false
    void runDemoLoop()
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      heroDemoVisible = entry.isIntersecting
      // Only used to start the first run; never cancel mid-loop on scroll.
      if (entry.isIntersecting) maybeStartDemo()
    },
    { threshold: 0.35 },
  )
  observer.observe(heroDemo)
}
