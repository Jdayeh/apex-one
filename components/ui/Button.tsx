'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import { Magnetic } from './Magnetic'

type ButtonProps = {
  variant?: 'primary' | 'outline' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: (e: React.MouseEvent) => void
  children: React.ReactNode
  className?: string
}

const SIZES = {
  sm: { height: '40px', padding: '0 20px', fontSize: '13px' },
  md: { height: '48px', padding: '0 28px', fontSize: '14px' },
  lg: { height: '56px', padding: '0 36px', fontSize: '14px' },
}

const ROLL_EASE = [0.16, 1, 0.3, 1] as const

export function Button({ variant = 'primary', size = 'md', href, onClick, children, className }: ButtonProps) {
  const [hovered, setHovered] = useState(false)
  const sizeStyles = SIZES[size]

  const sharedStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: sizeStyles.height,
    padding: sizeStyles.padding,
    fontSize: sizeStyles.fontSize,
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    letterSpacing: 'var(--type-button-ls)',
    textTransform: 'uppercase',
    textDecoration: 'none',
    cursor: 'pointer',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    borderRadius: 'var(--radius-none)',
    position: 'relative',
    overflow: 'hidden',
    ...(variant === 'primary' && {
      background: hovered ? 'var(--color-primary-hover)' : 'var(--color-primary)',
      color: '#fff',
      border: '1px solid transparent',
      boxShadow: hovered ? '0 0 30px rgba(218,41,28,0.5)' : 'none',
    }),
    ...(variant === 'outline' && {
      background: 'transparent',
      color: 'var(--text-ink)',
      border: `1px solid ${hovered ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)'}`,
      boxShadow: hovered ? 'inset 0 0 20px rgba(255,255,255,0.05)' : 'none',
    }),
    ...(variant === 'tertiary' && {
      background: 'transparent',
      color: hovered ? 'var(--text-ink)' : 'var(--text-body)',
      border: '1px solid transparent',
    }),
    transition: 'background 0.18s ease, color 0.18s ease, border-color 0.18s ease, box-shadow 0.25s ease',
  }

  const inner = (
    <>
      {/* Shine sweep on hover */}
      <motion.span
        initial={false}
        animate={{ x: hovered ? '300%' : '-100%' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          transform: 'skewX(-20deg)',
          pointerEvents: 'none',
        }}
      />
      {/* Label roll: the resting label slides up and out while a duplicate slides in from below */}
      <span style={{ position: 'relative', zIndex: 1, display: 'block', overflow: 'hidden' }}>
        <motion.span
          initial={false}
          animate={{ y: hovered ? '-105%' : '0%' }}
          transition={{ duration: 0.45, ease: ROLL_EASE }}
          style={{ display: 'block' }}
        >
          {children}
        </motion.span>
        <motion.span
          aria-hidden
          initial={false}
          animate={{ y: hovered ? '-100%' : '5%' }}
          transition={{ duration: 0.45, ease: ROLL_EASE }}
          style={{ display: 'block', position: 'absolute', top: '100%', left: 0, width: '100%' }}
        >
          {children}
        </motion.span>
      </span>
    </>
  )

  const element = href ? (
    <Link
      href={href}
      style={sharedStyle}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {inner}
    </Link>
  ) : (
    <button
      onClick={onClick}
      style={sharedStyle}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {inner}
    </button>
  )

  return <Magnetic strength={0.3}>{element}</Magnetic>
}
