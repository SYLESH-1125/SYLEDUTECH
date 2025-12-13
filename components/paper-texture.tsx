"use client"

import type React from "react"

export function PaperTexture({
  className = "",
  intensity = 0.03,
  children,
}: {
  className?: string
  intensity?: number
  children?: React.ReactNode
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Paper grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: intensity,
          mixBlendMode: "multiply",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function PaperCard({
  className = "",
  children,
  color = "#FFFEF5",
  shadowColor = "rgba(0,0,0,1)",
  borderWidth = 3,
  shadowSize = 6,
}: {
  className?: string
  children?: React.ReactNode
  color?: string
  shadowColor?: string
  borderWidth?: number
  shadowSize?: number
}) {
  return (
    <div
      className={`relative rounded-[24px] overflow-hidden ${className}`}
      style={{
        backgroundColor: color,
        border: `${borderWidth}px solid black`,
        boxShadow: `${shadowSize}px ${shadowSize}px 0px 0px ${shadowColor}`,
      }}
    >
      {/* Subtle paper texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: 0.02,
          mixBlendMode: "multiply",
        }}
      />
      {/* Subtle edge highlight */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[21px]"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(0,0,0,0.03) 100%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
