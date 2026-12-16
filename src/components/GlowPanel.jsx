import BorderGlow from './BorderGlow'

const PANEL_COLORS = ['#D8FF3E', '#8FD8FF', '#A7A0FF']

export default function GlowPanel({ children, className = '', ...rest }) {
  return (
    <BorderGlow
      className={`glow-panel${className ? ` ${className}` : ''}`}
      edgeSensitivity={30}
      glowColor="73 100 62"
      backgroundColor="#090A0D"
      borderRadius={26}
      glowRadius={38}
      glowIntensity={1.05}
      coneSpread={25}
      fillOpacity={0.26}
      colors={PANEL_COLORS}
      {...rest}
    >
      <div className="glow-panel__inner">{children}</div>
    </BorderGlow>
  )
}
