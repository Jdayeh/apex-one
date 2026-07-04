'use client'

import { useEffect, useRef, useState } from 'react'

type AnimatedNumberProps = {
  value: string | number
  duration?: number
}

function parseNum(v: string | number): { num: number; prefix: string; suffix: string; textOnly: boolean } {
  const str = String(v)
  const match = str.match(/^([^0-9-]*)(-?[\d.]+)([^0-9]*)$/)
  if (!match) return { num: 0, prefix: '', suffix: str, textOnly: true }
  return { num: parseFloat(match[2]), prefix: match[1], suffix: match[3], textOnly: false }
}

export function AnimatedNumber({ value, duration = 1200 }: AnimatedNumberProps) {
  const { num, prefix, suffix, textOnly } = parseNum(value)
  const isDecimal = String(num).includes('.')
  const decimals = isDecimal ? String(num).split('.')[1].length : 0

  const [display, setDisplay] = useState(0)
  const frameRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const startedRef = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || textOnly) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          observer.disconnect()

          const animate = (now: number) => {
            if (!startTimeRef.current) startTimeRef.current = now
            const elapsed = now - startTimeRef.current
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(num * eased)
            if (progress < 1) frameRef.current = requestAnimationFrame(animate)
            else setDisplay(num)
          }
          frameRef.current = requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [num, duration, textOnly])

  if (textOnly) return <span ref={ref}>{suffix}</span>

  const formatted = isDecimal ? display.toFixed(decimals) : Math.round(display).toString()

  return (
    <span ref={ref}>
      {prefix}{formatted}{suffix}
    </span>
  )
}
