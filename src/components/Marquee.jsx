const items = [
  'E-COMMERCE DESIGN',
  'PACKAGING DESIGN',
  'BRAND IDENTITY',
  'VISUAL IDENTITY SYSTEM',
  'AIGC WORKFLOW',
  'TEAM LEADERSHIP',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {items.map((item) => (
              <span key={`${group}-${item}`}>
                {item}
                <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
