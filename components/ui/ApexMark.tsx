export function ApexMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: 'block' }}>
      <path d="M32 8 L56 56 H43 L32 31 L21 56 H8 Z" fill="var(--color-primary)" />
    </svg>
  )
}
