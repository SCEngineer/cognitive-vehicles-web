const toggle = document.querySelector('.nav-toggle')
const menu = document.getElementById('site-nav')
if (toggle && menu) {
  const narrow = window.matchMedia('(max-width: 850px)')
  const setOpen = open => {
    menu.classList.toggle('open', open)
    toggle.setAttribute('aria-expanded', String(open))
  }
  const adjust = () => {
    toggle.hidden = !narrow.matches
    setOpen(false)
  }
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')))
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setOpen(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false)
      toggle.focus()
    }
  })
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) setOpen(false)
  })
  narrow.addEventListener('change', adjust)
  window.addEventListener('pageshow', adjust)
  adjust()
}
document.getElementById('year').textContent = Math.max(2026, new Date().getFullYear())

const video = document.getElementById('mission-replay')
const start = document.querySelector('.start-replay')
if (video && start && video.canPlayType('video/mp4')) {
  const showControls = () => {
    video.controls = true
    start.hidden = true
  }
  video.controls = false
  start.hidden = false
  video.addEventListener('play', showControls, { once: true })
  start.addEventListener('click', () => {
    showControls()
    video.focus({ preventScroll: true })
    video.play().catch(showControls)
  })
}
