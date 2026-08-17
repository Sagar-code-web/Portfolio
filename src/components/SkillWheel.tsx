import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { skillWheelItems, type SkillWheelItem } from '../data/skillWheel'

function wrapAngle(deg: number, period: number) {
  const half = period / 2
  let a = deg % period
  if (a < -half) a += period
  if (a >= half) a -= period
  return a
}

function cardTransform(theta: number, tilt: number, radius: number) {
  const rad = (theta * Math.PI) / 180
  const x = radius * Math.sin(rad)
  const y = -radius * Math.cos(rad)
  return `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotateZ(${theta}deg) rotateY(${tilt}deg)`
}

function cardOpacity(theta: number, fadeStart: number, fadeEnd: number) {
  const t = Math.abs(theta)
  if (t <= fadeStart) return 1
  if (t >= fadeEnd) return 0
  return 1 - (t - fadeStart) / (fadeEnd - fadeStart)
}

function useWheelDimensions() {
  const [dims, setDims] = useState({
    radius: 720,
    cardWidth: 150,
    cardHeight: 190,
    arcOffset: 160,
    containerHeight: 420,
  })

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth < 768
      setDims({
        radius: mobile ? 520 : 720,
        cardWidth: mobile ? 120 : 150,
        cardHeight: mobile ? 160 : 190,
        arcOffset: mobile ? 120 : 160,
        containerHeight: mobile ? 340 : 420,
      })
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return dims
}

interface SkillWheelProps {
  items?: SkillWheelItem[]
  autoPlaySpeed?: number
}

export default function SkillWheel({ items = skillWheelItems, autoPlaySpeed = 0.04 }: SkillWheelProps) {
  const { radius, cardWidth, cardHeight, arcOffset, containerHeight } = useWheelDimensions()

  const count = items.length
  const spacing = 18
  const period = count * spacing
  const half = period / 2
  const fadeEnd = Math.min(88, half - 3)
  const fadeStart = Math.max(10, fadeEnd - 16)

  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const rotProxy = useRef({ r: 0 })
  const tiltProxy = useRef({ t: 0 })
  const activeIndexRef = useRef(0)

  const dragging = useRef(false)
  const lastX = useRef(0)
  const lastT = useRef(0)
  const velocity = useRef(0)
  const dir = useRef(0)
  const target = useRef(0)
  const rotTween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null)
  const tiltTween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null)
  const raf = useRef<number | null>(null)

  const [activeSkill, setActiveSkill] = useState(items[0]?.title ?? '')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const render = () => {
      const rot = rotProxy.current.r
      const tlt = tiltProxy.current.t
      let closestIndex = 0
      let closestDist = Infinity

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        const theta = wrapAngle(i * spacing - rot, period)
        el.style.transform = cardTransform(theta, tlt, radius)
        el.style.opacity = String(cardOpacity(theta, fadeStart, fadeEnd))
        el.style.zIndex = String(Math.round(1000 - Math.abs(theta)))

        const dist = Math.abs(theta)
        if (dist < closestDist) {
          closestDist = dist
          closestIndex = i
        }
      }

      if (closestIndex !== activeIndexRef.current) {
        activeIndexRef.current = closestIndex
        setActiveSkill(items[closestIndex]?.title ?? '')
      }
    }

    const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3)

    const frame = (now: number) => {
      raf.current = null
      let active = false

      if (rotTween.current) {
        const tween = rotTween.current
        const p = Math.min(1, (now - tween.start) / tween.dur)
        rotProxy.current.r = tween.from + (tween.to - tween.from) * easeOutCubic(p)
        if (p >= 1) rotTween.current = null
        else active = true
      } else if (!dragging.current) {
        target.current += autoPlaySpeed
        rotProxy.current.r = target.current
        active = true
      }

      if (tiltTween.current) {
        const tween = tiltTween.current
        const p = Math.min(1, (now - tween.start) / tween.dur)
        tiltProxy.current.t = tween.from + (tween.to - tween.from) * easeOutCubic(p)
        if (p >= 1) tiltTween.current = null
        else active = true
      }

      render()
      if (active) raf.current = requestAnimationFrame(frame)
    }

    const ensureFrame = () => {
      if (raf.current == null) raf.current = requestAnimationFrame(frame)
    }

    const setTilt = (value: number) => {
      tiltTween.current = {
        from: tiltProxy.current.t,
        to: value,
        start: performance.now(),
        dur: 550,
      }
      ensureFrame()
    }

    const onDown = (e: PointerEvent) => {
      dragging.current = true
      lastX.current = e.clientX
      lastT.current = performance.now()
      velocity.current = 0
      dir.current = 0
      rotTween.current = null
      target.current = rotProxy.current.r
      container.style.cursor = 'grabbing'
    }

    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return

      const now = performance.now()
      const dx = e.clientX - lastX.current
      const dt = Math.max(now - lastT.current, 1)

      if (Math.abs(dx) > 1.5) {
        const newDir = dx > 0 ? 1 : -1
        if (newDir !== dir.current) {
          dir.current = newDir
          setTilt(dir.current * 18)
        }
      }

      const dDeg = -(dx / radius) * (180 / Math.PI) * 1.2
      target.current += dDeg
      const instV = dDeg / (dt / 1000)
      velocity.current = velocity.current * 0.6 + instV * 0.4
      rotProxy.current.r = target.current
      render()

      lastX.current = e.clientX
      lastT.current = now
      ensureFrame()
    }

    const onUp = () => {
      if (!dragging.current) return
      dragging.current = false
      dir.current = 0
      container.style.cursor = 'grab'
      setTilt(0)

      const bias = Math.max(-spacing, Math.min(spacing, velocity.current * 0.08))
      const snapped = Math.round((target.current + bias) / spacing) * spacing
      target.current = snapped
      rotTween.current = {
        from: rotProxy.current.r,
        to: snapped,
        start: performance.now(),
        dur: 600,
      }
      ensureFrame()
    }

    render()
    raf.current = requestAnimationFrame(frame)

    container.style.cursor = 'grab'
    container.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    return () => {
      container.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      if (raf.current != null) cancelAnimationFrame(raf.current)
    }
  }, [count, spacing, period, radius, fadeStart, fadeEnd, autoPlaySpeed, items])

  const centerTop = arcOffset + radius

  return (
    <div className="relative w-full">
      <div
        ref={containerRef}
        className="relative mx-auto w-full overflow-hidden select-none touch-pan-y"
        style={{ height: containerHeight, perspective: 1400 }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-cream dark:from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-cream dark:from-navy to-transparent" />

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: centerTop,
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
          }}
        >
          {items.map((item, i) => {
            const theta0 = wrapAngle(i * spacing, period)
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: cardWidth,
                  height: cardHeight,
                  transform: cardTransform(theta0, 0, radius),
                  opacity: cardOpacity(theta0, fadeStart, fadeEnd),
                  zIndex: Math.round(1000 - Math.abs(theta0)),
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
              >
                <div
                  className={`h-full overflow-hidden rounded-lg border border-white/20 bg-gradient-to-br ${item.gradient} p-3 shadow-xl dark:shadow-black/40`}
                >
                  <div className="flex h-[58%] items-center justify-center rounded-md bg-white/90 dark:bg-white/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="h-12 w-12 object-contain md:h-14 md:w-14"
                    />
                  </div>
                  <div className="mt-3 text-white">
                    <p className="text-xs font-semibold tracking-wide md:text-sm">{item.title}</p>
                    <p className="mt-1 text-[10px] opacity-80 md:text-[11px]">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-center"
        >
          <div className="relative mx-auto mb-3 h-20 w-20 md:h-24 md:w-24">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-accent-red/40"
            />
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="absolute inset-2 flex items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-red text-white shadow-lg"
            >
              <span className="font-serif text-xl font-semibold md:text-2xl">SB</span>
            </motion.div>
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] opacity-50">Now showing</p>
          <p className="font-serif text-lg md:text-xl">{activeSkill}</p>
        </motion.div>
      </div>

      <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] opacity-40">
        Drag to explore · Auto scrolling
      </p>
    </div>
  )
}
