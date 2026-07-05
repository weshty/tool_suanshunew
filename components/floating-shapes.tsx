"use client"

import { useEffect, useState } from "react"

const shapes = [
  { size: 320, top: "-6%", left: "-4%", color: "var(--warm-coral)", delay: "0s", factor: 0.02 },
  { size: 240, top: "12%", right: "-6%", color: "var(--warm-gold)", delay: "-5s", factor: 0.03 },
  { size: 380, bottom: "-10%", left: "8%", color: "var(--warm-rose)", delay: "-9s", factor: 0.015 },
  { size: 200, top: "48%", right: "16%", color: "var(--warm-orange)", delay: "-13s", factor: 0.025 },
]

export function FloatingShapes() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = e.clientX - window.innerWidth / 2
      const y = e.clientY - window.innerHeight / 2
      setOffset({ x, y })
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {shapes.map((s, i) => (
        <div
          key={i}
          className="floating-shape absolute"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            left: s.left,
            right: s.right,
            bottom: s.bottom,
            background: s.color,
            animationDelay: s.delay,
            transform: `translate(${offset.x * s.factor}px, ${offset.y * s.factor}px)`,
          }}
        />
      ))}
    </div>
  )
}
