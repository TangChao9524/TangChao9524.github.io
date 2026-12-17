import { useEffect } from 'react'

const BASE_TITLE = '郑俊潮 / Tang Chao — 资深视觉设计 · 品牌设计师 · AI 设计师'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — 郑俊潮 / Tang Chao` : BASE_TITLE
  }, [title])
}
