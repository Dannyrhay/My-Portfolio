// Run before the React bundle so the opening also covers a cold load.
(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
  if (motion.matches || (location.hash && location.hash !== "#home")) return

  const replay = new URLSearchParams(location.search).get("intro") === "1"
  const sessionKey = "dob-portfolio-intro-seen"
  try {
    if (!replay && sessionStorage.getItem(sessionKey)) return
    sessionStorage.setItem(sessionKey, "1")
  } catch {
    // The introduction still works when browsing without storage.
  }

  const html = document.documentElement
  const intro = document.getElementById("portfolio-intro")
  const app = document.getElementById("root")
  const photo = intro.querySelector(".intro-photo")
  const skip = document.getElementById("skip-intro")
  const events = new AbortController()
  const { signal } = events
  const started = performance.now()
  let timer
  let flight

  intro.hidden = false
  app.inert = true
  html.dataset.intro = "opening"

  function finish() {
    if (signal.aborted) return
    const hadFocus = intro.contains(document.activeElement)
    events.abort()
    clearTimeout(timer)
    flight?.cancel()
    delete html.dataset.intro
    intro.hidden = true
    app.inert = false
    if (hadFocus) {
      const heading = document.getElementById("hero-heading")
      if (heading) {
        heading.tabIndex = -1
        heading.focus({ preventScroll: true })
      }
    }
  }

  function reveal() {
    const homePhoto = document.querySelector("#home .portrait-window img")
    if (!homePhoto || !photo.complete || !photo.naturalWidth || !photo.animate) {
      finish()
      return
    }
    const from = photo.getBoundingClientRect()
    const to = homePhoto.getBoundingClientRect()
    if (!to.width || !to.height) { finish(); return }

    // Fix the portrait on its final box and move it there from the O's aperture.
    Object.assign(photo.style, {
      position: "fixed", left: to.left + "px", top: to.top + "px",
      width: to.width + "px", height: to.height + "px", transformOrigin: "0 0",
      borderRadius: getComputedStyle(homePhoto).borderRadius, zIndex: "1",
    })
    html.dataset.intro = "leaving"
    flight = photo.animate([
      {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
        borderRadius: "50%",
      },
      { transform: "none", borderRadius: photo.style.borderRadius },
    ], { duration: 760, easing: "cubic-bezier(.65, 0, .18, 1)", fill: "both" })
    flight.finished.then(finish, finish)
  }

  skip.addEventListener("click", finish, { signal })
  window.addEventListener("keydown", event => {
    if (event.key === "Escape") finish()
  }, { signal })
  window.addEventListener("hashchange", finish, { signal })
  window.addEventListener("pagehide", finish, { signal })
  motion.addEventListener("change", finish, { signal })
  window.addEventListener("resize", () => {
    if (flight) finish()
  }, { signal })
  document.addEventListener("portfolio:ready", () => {
    timer = setTimeout(reveal, Math.max(0, 1050 - (performance.now() - started)))
  }, { once: true, signal })
})()
