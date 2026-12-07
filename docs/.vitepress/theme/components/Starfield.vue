<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

type Star = {
  x: number
  y: number
  r: number
  depth: number
  alpha: number
  twinkle: number
  phase: number
  drift: number
  color: string
}

type Meteor = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let stars: Star[] = []
let meteors: Meteor[] = []
let width = 0
let height = 0
let dpr = 1
let raf = 0
let lastTime = 0
let nextMeteorAt = 0
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let reducedMotion = false
let resizeObserver: ResizeObserver | null = null
let clickTarget: HTMLElement | null = null

const starColors = ['#ffffff', '#e6f0ff', '#cfe8ff', '#9ff0e4', '#c4b5fd']
const rand = (min: number, max: number) => min + Math.random() * (max - min)
const TAU = Math.PI * 2
const MAX_METEORS = 4
const METEOR_INTERVAL = 5000

function createStars(count: number) {
  stars = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() < 0.85 ? rand(0.5, 1.2) : rand(1.3, 2),
    depth: rand(0.25, 1),
    alpha: rand(0.35, 0.95),
    twinkle: rand(0.6, 2.2),
    phase: rand(0, TAU),
    drift: rand(0.002, 0.008),
    color: starColors[Math.floor(Math.random() * starColors.length)]
  }))
}

function resize() {
  const canvas = canvasRef.value
  const parent = canvas?.parentElement
  if (!canvas || !parent) return

  const rect = parent.getBoundingClientRect()
  width = Math.max(1, rect.width)
  height = Math.max(1, rect.height)
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)

  const count = Math.round(Math.min(240, Math.max(90, (width * height) / 8500)))
  if (!stars.length || Math.abs(stars.length - count) > count * 0.25) createStars(count)

  if (reducedMotion) drawFrame(performance.now())
}

function spawnMeteor(clicked = false) {
  if (meteors.length >= MAX_METEORS) return

  const angle = rand(Math.PI / 7, Math.PI / 4)
  const speed = rand(320, 520)
  meteors.push({
    x: (clicked ? rand(0.1, 0.9) : rand(0.85, 1.02)) * width,
    y: (clicked ? rand(0.08, 0.55) : rand(0.02, 0.25)) * height,
    vx: -Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    life: 0,
    max: rand(0.9, 1.5)
  })
}

function drawFrame(time: number, dt = 0.016) {
  if (!ctx) return

  currentX += (targetX - currentX) * 0.05
  currentY += (targetY - currentY) * 0.05
  const shift = 26

  ctx.clearRect(0, 0, width, height)

  for (const star of stars) {
    const px = star.x * width + currentX * star.depth * shift
    const py = star.y * height + currentY * star.depth * shift * 0.6
    const alpha = Math.max(
      0.05,
      star.alpha * (0.6 + 0.4 * Math.sin(time * 0.001 * star.twinkle + star.phase))
    )

    if (star.r > 1.25) {
      ctx.globalAlpha = alpha * 0.16
      ctx.fillStyle = star.color
      ctx.beginPath()
      ctx.arc(px, py, star.r * 3.2, 0, TAU)
      ctx.fill()
    }

    ctx.globalAlpha = alpha
    ctx.fillStyle = star.color
    ctx.beginPath()
    ctx.arc(px, py, star.r, 0, TAU)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  for (let i = meteors.length - 1; i >= 0; i--) {
    const meteor = meteors[i]
    meteor.x += meteor.vx * dt
    meteor.y += meteor.vy * dt
    meteor.life += dt

    const progress = meteor.life / meteor.max
    if (progress >= 1 || meteor.x < -0.3 * width || meteor.y > height * 1.3) {
      meteors.splice(i, 1)
      continue
    }

    const alpha = Math.sin(Math.PI * progress) * 0.9
    const tailX = meteor.x - meteor.vx * 0.11
    const tailY = meteor.y - meteor.vy * 0.11
    const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY)
    gradient.addColorStop(0, 'rgba(226, 244, 255, 0.9)')
    gradient.addColorStop(1, 'rgba(226, 244, 255, 0)')

    ctx.globalAlpha = alpha
    ctx.strokeStyle = gradient
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(meteor.x, meteor.y)
    ctx.lineTo(tailX, tailY)
    ctx.stroke()

    ctx.fillStyle = 'rgba(235, 248, 255, 0.95)'
    ctx.beginPath()
    ctx.arc(meteor.x, meteor.y, 1.5, 0, TAU)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function tick(time: number) {
  const elapsed = Math.min(0.05, (time - lastTime) / 1000 || 0.016)
  lastTime = time

  for (const star of stars) {
    star.x += star.drift * elapsed * 0.06
    if (star.x > 1.02) star.x -= 1.04
  }

  if (time > nextMeteorAt) {
    spawnMeteor()
    nextMeteorAt = time + METEOR_INTERVAL
  }
  drawFrame(time, elapsed)

  raf = requestAnimationFrame(tick)
}

function start() {
  if (raf || reducedMotion) return
  lastTime = performance.now()
  raf = requestAnimationFrame(tick)
}

function stop() {
  if (!raf) return
  cancelAnimationFrame(raf)
  raf = 0
}

function onPointerMove(event: PointerEvent) {
  targetX = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2))
  targetY = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2))
}

function onBannerClick() {
  if (reducedMotion || document.hidden) return
  spawnMeteor(true)
}

function onVisibilityChange() {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resize()

  resizeObserver = new ResizeObserver(() => resize())
  if (canvasRef.value?.parentElement) resizeObserver.observe(canvasRef.value.parentElement)

  clickTarget = canvasRef.value?.parentElement ?? null
  clickTarget?.addEventListener('click', onBannerClick)

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)

  if (reducedMotion) drawFrame(performance.now())
  else start()
})

onBeforeUnmount(() => {
  stop()
  resizeObserver?.disconnect()
  clickTarget?.removeEventListener('click', onBannerClick)
  clickTarget = null
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas ref="canvasRef" class="tk-starfield" aria-hidden="true" />
</template>

<style>
.tk-starfield {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.tk-banner__content > .tk-banner-content {
  position: relative;
  z-index: 1;
}
</style>
