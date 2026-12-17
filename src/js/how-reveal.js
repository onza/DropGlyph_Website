export function initHowReveal() {
  const rows = document.querySelectorAll('.how-row')
  if (!rows.length) return

  document.documentElement.classList.add('js')

  if (!('IntersectionObserver' in window)) {
    rows.forEach((row) => row.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )

  rows.forEach((row) => observer.observe(row))
}
