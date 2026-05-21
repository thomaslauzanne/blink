import blinkyImg from '../assets/blinky.png'

interface BlinkyProps {
  size?: number
  variant?: 'default' | 'blue' | 'logo'
}

export default function Blinky({ size = 100, variant = 'default' }: BlinkyProps) {
  const filter = variant === 'blue' ? 'hue-rotate(200deg) saturate(0.8) brightness(1.1)' : undefined

  return (
    <img
      src={blinkyImg}
      alt="Blinky"
      width={size}
      height={size}
      style={{ objectFit: 'contain', filter }}
    />
  )
}
