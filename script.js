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
if (video && start) {
  const statusMessage = document.getElementById('replay-status')
  const showControls = () => {
    video.controls = true
    start.hidden = true
  }
  const playbackFailed = () => {
    showControls()
    if (statusMessage) statusMessage.hidden = false
  }

  // Keep native controls available with scripts disabled or on a failed load.
  video.addEventListener('error', playbackFailed)
  video.addEventListener('playing', () => {
    showControls()
    if (statusMessage) statusMessage.hidden = true
  })
  if (!video.error && (video.canPlayType('video/mp4') || video.canPlayType('video/webm'))) {
    video.controls = false
    start.hidden = false
    start.addEventListener('click', () => {
      showControls()
      const playback = video.play()
      if (playback) playback.catch(playbackFailed)
      video.focus({ preventScroll: true })
    })
  }
}
