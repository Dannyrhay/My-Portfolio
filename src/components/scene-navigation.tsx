import { useLayoutEffect, useState } from "react"
import { ArrowDown, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

type Position = { current: number; labels: string[]; ids: string[]; direction: number }

function sceneTarget(hash: string) {
  const target = document.getElementById(hash.slice(1))
  return target?.closest("[data-scene]") ? target : null
}

function hasRoom(panel: HTMLElement, direction: number) {
  return direction < 0
    ? panel.scrollTop > 2
    : panel.scrollHeight - panel.clientHeight - panel.scrollTop > 2
}

export function SceneNavigation() {
  const [position, setPosition] = useState<Position | null>(null)

  useLayoutEffect(() => {
    const panels = Array.from(document.querySelectorAll<HTMLElement>(".scene-stage [data-scene]"))
    const labels = panels.map(panel => panel.dataset.scene!)
    const ids = panels.map(panel => panel.id)
    const root = document.documentElement
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    let current = 0
    let moving = false
    let lastWheel = -Infinity
    let wheelConsumed = false
    let startTouch: { x: number; y: number; atTop: boolean; atBottom: boolean } | null = null
    let stopListening = () => {}

    function select(target: HTMLElement, animate: boolean, fromAbove = false, focus = false) {
      const incoming = target.closest<HTMLElement>("[data-scene]")
      if (!incoming) return
      const index = panels.indexOf(incoming)
      const outgoing = panels[current]
      const direction = index >= current ? 1 : -1
      const wasInside = outgoing.contains(document.activeElement)
      current = index
      panels.forEach(panel => {
        panel.inert = panel !== incoming
        delete panel.dataset.turn
        panel.toggleAttribute("data-current", panel === incoming)
      })
      moving = false
      if (animate && outgoing !== incoming) {
        outgoing.dataset.turn = direction > 0 ? "leave-up" : "leave-down"
        incoming.dataset.turn = direction > 0 ? "enter-up" : "enter-down"
        moving = true
      }

      if (target === incoming) {
        incoming.scrollTop = fromAbove && direction < 0 ? incoming.scrollHeight : 0
      } else {
        const offset = target.getBoundingClientRect().top - incoming.getBoundingClientRect().top
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        incoming.scrollTop += offset - incoming.clientTop - margin
      }
      if (focus || wasInside) {
        const destination = target === incoming ? incoming.querySelector<HTMLElement>("h1,h2,h3") : target
        if (destination) {
          if (destination.tabIndex < 0) destination.tabIndex = -1
          destination.focus({ preventScroll: true })
        }
      }
      setPosition({ current, labels, ids, direction })
    }

    function step(direction: number, focus = false) {
      const next = current + direction
      if (!panels[next] || moving) return
      history.replaceState(history.state, "", "#" + ids[next])
      select(panels[next], true, true, focus)
    }

    function syncHash(focus = false) {
      const target = sceneTarget(location.hash) ?? panels[0]
      if (target !== panels[current]) select(target, true, false, focus)
    }

    function configure() {
      stopListening()
      if (!motion.matches) {
        const target = sceneTarget(location.hash) ?? panels[current]
        setPosition(null)
        target?.scrollIntoView({ behavior: "instant" })
        return
      }

      const listeners = new AbortController()
      const { signal } = listeners
      root.dataset.paged = ""
      select(sceneTarget(location.hash) ?? panels[0], false)

      function modalOpen() {
        return root.hasAttribute("data-intro") || Boolean(document.querySelector('[role="dialog"][data-state="open"]'))
      }

      function onWheel(event: WheelEvent) {
        if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || modalOpen()) return
        const direction = Math.sign(event.deltaY)
        const panel = panels[current]
        const sameGesture = performance.now() - lastWheel < 170
        lastWheel = performance.now()
        if (!sameGesture) wheelConsumed = false
        if (!moving && hasRoom(panel, direction)) {
          wheelConsumed = true // Momentum at the end of a long section belongs to that section.
          if (!(event.target instanceof Node && panel.contains(event.target))) {
            event.preventDefault()
            panel.scrollBy(0, event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panel.clientHeight : 1))
          }
          return
        }
        event.preventDefault()
        if (moving) { wheelConsumed = true; return }
        if (wheelConsumed || Math.abs(event.deltaY) < 2) return
        wheelConsumed = true
        step(direction)
      }

      function onKey(event: KeyboardEvent) {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || modalOpen()) return
        const target = event.target instanceof Element ? event.target : null
        if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
        if (event.key === " " && target?.closest("button, a")) return
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault()
          const next = event.key === "Home" ? 0 : panels.length - 1
          if (next !== current) {
            history.replaceState(history.state, "", "#" + ids[next])
            select(panels[next], true, false, true)
          } else {
            panels[current].scrollTop = next === 0 ? 0 : panels[current].scrollHeight
          }
          return
        }
        const down = event.key === "PageDown" || event.key === "ArrowDown" || (event.key === " " && !event.shiftKey)
        const up = event.key === "PageUp" || event.key === "ArrowUp" || (event.key === " " && event.shiftKey)
        if (!down && !up) return
        event.preventDefault()
        if (moving) return
        const direction = down ? 1 : -1
        const panel = panels[current]
        if (hasRoom(panel, direction)) {
          panel.scrollBy(0, direction * (event.key.startsWith("Arrow") ? 46 : panel.clientHeight * .85))
        } else if (!event.repeat) {
          step(direction, true)
        }
      }

      function onTouchStart(event: TouchEvent) {
        startTouch = null
        if (event.touches.length !== 1 || modalOpen() || moving) return
        const touch = event.touches[0]
        const panel = panels[current]
        startTouch = { x: touch.clientX, y: touch.clientY, atTop: !hasRoom(panel, -1), atBottom: !hasRoom(panel, 1) }
      }

      function onTouchMove(event: TouchEvent) {
        if (!startTouch || event.touches.length !== 1) { startTouch = null; return }
        const dy = startTouch.y - event.touches[0].clientY
        const dx = startTouch.x - event.touches[0].clientX
        if (Math.abs(dy) <= Math.abs(dx) || !(dy > 0 ? startTouch.atBottom : startTouch.atTop)) return
        const direction = Math.sign(dy)
        if (hasRoom(panels[current], direction)) return
        if (event.cancelable) event.preventDefault()
        if (Math.abs(dy) < 36) return
        startTouch = null
        step(direction)
      }

      function onClick(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
        const target = link && sceneTarget(link.hash)
        if (!link || !target) return
        event.preventDefault()
        if (location.hash !== link.hash) history.pushState(history.state, "", link.hash)
        select(target, true, false, true)
      }

      function onAnimationEnd(event: AnimationEvent) {
        if (event.target !== panels[current] || !event.animationName.startsWith("scene-enter")) return
        for (const panel of panels) delete panel.dataset.turn
        moving = false
      }

      window.addEventListener("wheel", onWheel, { passive: false, signal })
      window.addEventListener("keydown", onKey, { signal })
      window.addEventListener("touchstart", onTouchStart, { passive: true, signal })
      window.addEventListener("touchmove", onTouchMove, { passive: false, signal })
      window.addEventListener("hashchange", () => syncHash(true), { signal })
      document.addEventListener("click", onClick, { signal })
      document.addEventListener("animationend", onAnimationEnd, { signal })
      stopListening = () => {
        listeners.abort()
        delete root.dataset.paged
        for (const panel of panels) {
          panel.inert = false
          delete panel.dataset.current
          delete panel.dataset.turn
        }
        moving = false
        wheelConsumed = false
        startTouch = null
      }
    }

    configure()
    motion.addEventListener("change", configure)
    return () => {
      stopListening()
      motion.removeEventListener("change", configure)
    }
  }, [])

  if (!position) return null
  const { current, labels, ids, direction } = position
  return (
    <nav className="scene-controls" aria-label="Portfolio sections">
      <div className="scene-meter" aria-hidden="true"><i style={{ transform: "scaleX(" + (current + 1) / ids.length + ")" }} /></div>
      <div className="page-wrap scene-controls-inner">
        <div className="scene-location" aria-live="polite" aria-atomic="true">
          <span className="scene-count">{String(current + 1).padStart(2, "0")} / {String(ids.length).padStart(2, "0")}</span>
          <span className="title-mask"><span key={current} className={direction > 0 ? "label-up" : "label-down"}>{labels[current]}</span></span>
        </div>
        <div className="scene-arrows">
          {current > 0 && <Button asChild variant="outline" size="icon"><a href={"#" + ids[current - 1]} aria-label={"Previous section: " + labels[current - 1]}><ArrowUp /></a></Button>}
          {current < ids.length - 1 && <Button asChild variant="outline" size="icon"><a href={"#" + ids[current + 1]} aria-label={"Next section: " + labels[current + 1]}><ArrowDown /></a></Button>}
        </div>
      </div>
    </nav>
  )
}
