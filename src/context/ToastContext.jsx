import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Toast from '../components/Toast'

const ToastContext = createContext(() => {})

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef(null)

  const notify = useCallback((nextMessage) => {
    setMessage(nextMessage)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(''), 2800)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <Toast message={message} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}

export function useCopy() {
  const notify = useToast()
  return useCallback(
    async (text, label) => {
      const ok = await copyToClipboard(text)
      notify(ok ? `${label} ${text} 已复制` : '复制失败，请手动选择')
    },
    [notify],
  )
}
