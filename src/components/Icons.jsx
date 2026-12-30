const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export const ArrowUpRight = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const ArrowRight = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const ArrowLeft = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
)

export const ArrowDown = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
)

export const Plus = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const Close = ({ size = 18, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Copy = ({ size = 14, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <rect x="9" y="9" width="11" height="11" rx="1.5" />
    <path d="M15 5H5.5A1.5 1.5 0 0 0 4 6.5V16" />
  </svg>
)

export const Check = ({ size = 14, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="m4 12 5 5L20 6" />
  </svg>
)

export const Mail = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6.5 8.5 7 8.5-7" />
  </svg>
)

export const Phone = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M7.2 3.5h-2A2.2 2.2 0 0 0 3 6c.3 7.4 7.6 14.7 15 15a2.2 2.2 0 0 0 2.5-2.2v-2l-4.3-1.6-1.9 2.1a14.9 14.9 0 0 1-6.1-6.1l2.1-1.9L7.2 3.5Z" />
  </svg>
)

export const Wechat = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M10 4.5c-4.1 0-7.3 2.7-7.3 6 0 1.9 1 3.6 2.7 4.7L4.6 18l3.1-1.4c.7.2 1.5.3 2.3.3" />
    <path d="M21.3 14.2c0-2.8-2.7-5.1-5.9-5.1s-5.9 2.3-5.9 5.1 2.7 5.1 5.9 5.1c.7 0 1.3-.1 1.9-.3l2.4 1.1-.6-1.9c1.3-1 2.2-2.4 2.2-4Z" />
    <path d="M7.4 9.7h.01M12.5 9.7h.01" strokeWidth="2.4" />
  </svg>
)

export const Pin = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
)

export const Menu = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...baseProps} {...rest}>
    <path d="M3 7h18M3 12h18M3 17h18" />
  </svg>
)
